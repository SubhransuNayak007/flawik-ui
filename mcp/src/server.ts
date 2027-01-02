import {
  completable,
  McpServer,
  ProtocolError,
  ProtocolErrorCode,
  ResourceNotFoundError,
  ResourceTemplate,
} from '@modelcontextprotocol/server';
import * as z from 'zod/v4';
import {
  findComponent,
  findElement,
  getComponentsBundle,
  getElementsForCategory,
  getElementsManifest,
  getIconMeta,
  getIconsManifest,
  getMobileGuideDetail,
  getMobileManifest,
  getMobilePatternDetail,
  getStyleDetail,
  getStylesManifest,
  resolveIconSet,
  setLabelList,
} from './data.js';
import { buildCappedPage, errorResult, jsonResult, ResponseFormat, textResult } from './format.js';
import { findIconRecord, searchIconShapes } from './icon-search.js';
import { buildIconSnippet, creditLine, PLATFORMS, svgMarkup } from './icon-snippets.js';
import type { CommunityElement, FlawikComponent, StyleSummary } from './types.js';

export const SERVER_NAME = 'flawik-mcp-server';
export const SERVER_VERSION = '1.0.0';

const READ_ONLY_ANNOTATIONS = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false,
} as const;

const SOURCE_BUNDLE_LIMIT = 45_000;

const MIXING_RULE =
  'When mixing stroked icons from more than one set, pass the same strokeWidth to flawik_get_icon ' +
  'for every icon (usually 1.5 or 2). Do not mix Pixelarticons or Sticker with other sets unless asked.';

function scoreComponent(comp: FlawikComponent, queryWords: string[]): number {
  const title = comp.title.toLowerCase();
  const slug = comp.slug.toLowerCase();
  const cat = comp.category.toLowerCase();
  const desc = comp.description.toLowerCase();
  const interaction = comp.interaction.toLowerCase();
  const propsText = comp.props.map((p) => `${p.name} ${p.description}`).join(' ').toLowerCase();
  const pkgs = (comp.recipe?.packages ?? []).concat(comp.npmDependencies).join(' ').toLowerCase();
  const full = queryWords.join(' ');

  if (slug === full || title === full) return 100;
  if (slug.startsWith(full) || title.startsWith(full)) return 85;
  if (queryWords.every((w) => title.includes(w) || slug.includes(w))) return 70;
  if (queryWords.every((w) => cat.includes(w))) return 55;
  if (queryWords.every((w) => desc.includes(w) || interaction.includes(w) || propsText.includes(w) || pkgs.includes(w))) {
    return 40;
  }
  const partial = queryWords.filter(
    (w) =>
      title.includes(w) ||
      slug.includes(w) ||
      cat.includes(w) ||
      desc.includes(w) ||
      interaction.includes(w) ||
      propsText.includes(w) ||
      pkgs.includes(w),
  ).length;
  return partial > 0 ? Math.round((25 * partial) / queryWords.length) : 0;
}

function scoreElement(el: CommunityElement, queryWords: string[]): number {
  const title = el.title.toLowerCase();
  const slug = el.slug.toLowerCase();
  const cat = `${el.category} ${el.categoryLabel}`.toLowerCase();
  const tags = (el.tags ?? []).join(' ').toLowerCase();
  const author = (el.author ?? '').toLowerCase();
  const full = queryWords.join(' ');

  if (slug === full || title === full) return 100;
  if (title.startsWith(full)) return 85;
  if (queryWords.every((w) => title.includes(w) || slug.includes(w))) return 70;
  if (queryWords.every((w) => tags.includes(w))) return 55;
  if (queryWords.every((w) => cat.includes(w) || author.includes(w))) return 40;
  const partial = queryWords.filter(
    (w) => title.includes(w) || slug.includes(w) || tags.includes(w) || cat.includes(w) || author.includes(w),
  ).length;
  return partial > 0 ? Math.round((25 * partial) / queryWords.length) : 0;
}

function formatComponentSummary(c: FlawikComponent): string {
  const deps = c.npmDependencies.length ? ` | deps: ${c.npmDependencies.join(', ')}` : '';
  const summary = c.description ? `\n  ${c.description.slice(0, 180)}${c.description.length > 180 ? '…' : ''}` : '';
  return `- **${c.title}** (\`${c.slug}\`) — ${c.categoryName}${deps}${summary}`;
}

function formatElementSummary(e: CommunityElement): string {
  const tags = e.tags?.length ? ` | tags: ${e.tags.slice(0, 5).join(', ')}` : '';
  const author = e.author ? ` by ${e.author}` : '';
  return `- **${e.title}** (\`${e.slug}\`) — ${e.categoryLabel}${author}${tags}`;
}

function scoreStyle(s: StyleSummary, queryWords: string[]): number {
  const name = s.name.toLowerCase();
  const host = s.host.toLowerCase();
  const cat = s.category.toLowerCase();
  const desc = s.description.toLowerCase();
  const fonts = s.fonts.join(' ').toLowerCase();
  const full = queryWords.join(' ');

  if (host === full || name === full) return 100;
  if (host.startsWith(full) || name.startsWith(full)) return 85;
  if (queryWords.every((w) => name.includes(w) || host.includes(w))) return 70;
  if (queryWords.every((w) => cat.includes(w) || fonts.includes(w))) return 55;
  if (queryWords.every((w) => desc.includes(w))) return 40;
  const partial = queryWords.filter(
    (w) => name.includes(w) || host.includes(w) || cat.includes(w) || fonts.includes(w) || desc.includes(w),
  ).length;
  return partial > 0 ? Math.round((25 * partial) / queryWords.length) : 0;
}

function formatStyleSummary(s: StyleSummary): string {
  const fonts = s.fonts.length ? ` | fonts: ${s.fonts.slice(0, 3).join(', ')}` : '';
  const swatches = s.swatches.length ? ` | swatches: ${s.swatches.slice(0, 4).join(' ')}` : '';
  return `- **${s.name}** (\`${s.host}\`) — ${s.category} · ${s.theme}${fonts}${swatches}\n  ${s.description}`;
}

export function createServer(): McpServer {
  const server = new McpServer(
    { name: SERVER_NAME, version: SERVER_VERSION },
    {
      instructions:
        'Flawik unified MCP server covering four catalogs: (1) React UI components (use flawik_list_components / ' +
        'flawik_search_components / flawik_get_component for build-from-scratch prompts, props, usage, and full source), ' +
        '(2) Community HTML/CSS elements (use flawik_list_element_categories / flawik_search_elements / flawik_get_element ' +
        'for copy-paste HTML+CSS widgets), (3) Design Styles & DESIGN.md (use flawik_list_style_categories / ' +
        'flawik_search_styles / flawik_get_style for 409 brand design systems, CSS variables, tokens, and raw DESIGN.md guides; ' +
        'CC BY 4.0 credit: Sitepeel / sitepeel.dev), and (4) Icons across 24 sets / 55,417+ icons plus 1,979 animated icons ' +
        '(use flawik_list_icon_sets / flawik_search_icons / flawik_get_icon / flawik_list_icon_animations). ' +
        'Check each icon set license (Solar icons are CC BY 4.0: always preserve the credit line returned by flawik_get_icon). ' +
        MIXING_RULE,
    },
  );

  // ── 1. Overview ────────────────────────────────────────────────────────────
  server.registerTool(
    'flawik_overview',
    {
      title: 'Flawik catalog overview',
      description:
        'Returns exact counts and category/set summaries across all Flawik catalogs: React UI components, ' +
        'community HTML/CSS elements, brand design styles & DESIGN.md guides, icon sets, and WAAPI icon animations. ' +
        'Call this first when exploring what Flawik offers.',
      inputSchema: z.strictObject({}),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async () => {
      const comps = getComponentsBundle();
      const elems = getElementsManifest();
      const styles = getStylesManifest();
      const mobile = getMobileManifest();
      const icons = getIconsManifest();
      const meta = getIconMeta();
      return jsonResult({
        components: {
          total: comps.totalComponents,
          categories: comps.categories.map((c) => ({ id: c.id, name: c.name, count: c.count })),
        },
        elements: {
          total: elems.totalElements,
          categories: elems.categories.map((c) => ({ id: c.id, label: c.label, count: c.count })),
        },
        styles: {
          total: styles.totalBrands,
          categories: styles.categories.map((c) => ({ name: c.name, count: c.count })),
          license: styles.license,
          credit: styles.credit,
        },
        mobile: {
          patterns: mobile.counts.patterns,
          snippets: mobile.counts.snippets,
          tokenSets: mobile.counts.tokenSets,
          guides: mobile.counts.guides,
          guideFiles: mobile.counts.guideFiles,
          guideCategories: mobile.guideCategories,
        },
        icons: {
          total: icons.totalIcons,
          totalStyles: icons.totalStyles,
          sets: icons.sets.map((s) => ({
            id: s.id,
            label: s.label,
            icons: s.total,
            animatedCount: s.animatedCount,
            styles: s.styles.map((st) => st.id),
            license: s.license.title || s.license.name || s.license.spdx || 'Open Source',
            multicolor: s.multicolor,
          })),
        },
        iconAnimations: {
          total: icons.sets.reduce((n, s) => n + (s.animatedCount || 0), 0),
          solarWaapiMotions: meta.motions.length,
          animatedSets: icons.sets.filter((s) => s.animatedCount > 0).map((s) => ({ id: s.id, count: s.animatedCount })),
          icons: meta.motions.map((m) => m.name),
        },
      });
    },
  );

  // ── 2. React UI Components: List ───────────────────────────────────────────
  server.registerTool(
    'flawik_list_components',
    {
      title: 'List Flawik React UI components',
      description:
        'Lists Flawik React UI components with optional category filter and pagination. ' +
        'Use flawik_search_components for keyword search, or flawik_get_component for full docs, prompt, usage, and source code.',
      inputSchema: z.strictObject({
        category: z
          .string()
          .optional()
          .describe('Optional category ID from flawik_overview, e.g. "liquid-glass", "ai-ui", "bgs", "buttons", "toggles", "charts", "loaders", "navbars", "search-bars", "cards", "text-effects", "app-widgets".'),
        limit: z.number().int().min(1).max(100).default(30).describe('Maximum components to return per page.'),
        offset: z.number().int().min(0).default(0).describe('Number of components to skip for pagination.'),
        response_format: z
          .enum(ResponseFormat)
          .default(ResponseFormat.MARKDOWN)
          .describe("'markdown' for readable list, 'json' for structured data with structuredContent."),
      }),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async ({ category, limit, offset, response_format }) => {
      const bundle = getComponentsBundle();
      let list = bundle.components;
      if (category) {
        const catNorm = category.trim().toLowerCase();
        const valid = bundle.categories.find(
          (c) => c.id.toLowerCase() === catNorm || c.name.toLowerCase() === catNorm,
        );
        if (!valid) {
          return errorResult(
            `Unknown component category "${category}". Known categories: ${bundle.categories.map((c) => c.id).join(', ')}.`,
          );
        }
        list = list.filter((c) => c.category === valid.id);
      }

      const jsonItems = list.map((c) => ({
        slug: c.slug,
        title: c.title,
        category: c.category,
        categoryName: c.categoryName,
        description: c.description,
        npmDependencies: c.npmDependencies,
        hasRecipe: Boolean(c.recipe),
        fileCount: c.files.length,
      }));

      if (response_format === ResponseFormat.JSON) {
        return buildCappedPage(jsonItems, offset, limit, ResponseFormat.JSON, () => '');
      }

      return buildCappedPage(list, offset, limit, ResponseFormat.MARKDOWN, (page) => {
        const rows = page.items.map(formatComponentSummary);
        const lines = [
          `# Flawik React UI Components${category ? ` (${category})` : ''}`,
          `Showing ${page.count} of ${page.total} (offset ${page.offset}).`,
          '',
          ...rows,
        ];
        if (page.has_more) {
          lines.push('', `More results: call flawik_list_components again with offset=${page.next_offset}.`);
        }
        return lines.join('\n');
      });
    },
  );

  // ── 3. React UI Components: Search ─────────────────────────────────────────
  server.registerTool(
    'flawik_search_components',
    {
      title: 'Search Flawik React UI components',
      description:
        'Ranked search across Flawik React UI components by title, slug, category, description, interaction, props, and dependencies. ' +
        'Example queries: "glass toggle", "dither", "chart", "webgl", "command search".',
      inputSchema: z.strictObject({
        query: z.string().min(1).max(200).describe('Keywords to search across component metadata.'),
        category: z.string().optional().describe('Optional category ID filter.'),
        limit: z.number().int().min(1).max(50).default(20).describe('Maximum results to return.'),
        offset: z.number().int().min(0).default(0).describe('Offset for pagination.'),
        response_format: z
          .enum(ResponseFormat)
          .default(ResponseFormat.MARKDOWN)
          .describe("'markdown' or 'json'."),
      }),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async ({ query, category, limit, offset, response_format }) => {
      const bundle = getComponentsBundle();
      const qWords = query.trim().toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
      if (!qWords.length) {
        return errorResult('Provide at least one alphanumeric keyword in query.');
      }

      let pool = bundle.components;
      if (category) {
        const catNorm = category.trim().toLowerCase();
        const valid = bundle.categories.find(
          (c) => c.id.toLowerCase() === catNorm || c.name.toLowerCase() === catNorm,
        );
        if (!valid) {
          return errorResult(
            `Unknown component category "${category}". Known categories: ${bundle.categories.map((c) => c.id).join(', ')}.`,
          );
        }
        pool = pool.filter((c) => c.category === valid.id);
      }

      const ranked = pool
        .map((component) => ({ component, score: scoreComponent(component, qWords) }))
        .filter((item) => item.score > 0)
        .sort((a, b) => b.score - a.score || a.component.title.localeCompare(b.component.title));

      if (!ranked.length) {
        return textResult(
          `No React UI components matched "${query}". Try broader terms or call flawik_list_components to browse all ${bundle.totalComponents}.`,
        );
      }

      if (response_format === ResponseFormat.JSON) {
        const jsonItems = ranked.map(({ component: c, score }) => ({
          slug: c.slug,
          title: c.title,
          category: c.category,
          categoryName: c.categoryName,
          score,
          description: c.description,
          npmDependencies: c.npmDependencies,
          fileCount: c.files.length,
        }));
        return buildCappedPage(jsonItems, offset, limit, ResponseFormat.JSON, () => '', { query });
      }

      return buildCappedPage(
        ranked.map((r) => r.component),
        offset,
        limit,
        ResponseFormat.MARKDOWN,
        (page) => {
          const lines = [
            `# Component search: "${query}"`,
            `Showing ${page.count} of ${page.total} matches.`,
            '',
            ...page.items.map(formatComponentSummary),
          ];
          if (page.has_more) lines.push('', `More results: call again with offset=${page.next_offset}.`);
          return lines.join('\n');
        },
        { query },
      );
    },
  );

  // ── 4. React UI Components: Get ────────────────────────────────────────────
  server.registerTool(
    'flawik_get_component',
    {
      title: 'Get Flawik React UI component',
      description:
        'Returns full details for one Flawik React UI component: description, interaction, props, build-from-scratch AI prompt, ' +
        'usage snippet, dependencies, and optional full source code files. Pass source_file to fetch a single large file verbatim.',
      inputSchema: z.strictObject({
        slug: z.string().min(1).describe('Component slug from flawik_list_components or flawik_search_components, e.g. "dither-toggle".'),
        include_source: z.boolean().default(true).describe('Include component source file contents. Default true.'),
        source_file: z.string().optional().describe('Optional target filename (e.g. "GraphKit.tsx") to return just that file in full.'),
        response_format: z
          .enum(ResponseFormat)
          .default(ResponseFormat.MARKDOWN)
          .describe("'markdown' or 'json'."),
      }),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async ({ slug, include_source, source_file, response_format }) => {
      const comp = findComponent(slug);
      if (!comp) {
        const qWords = slug.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
        const suggestions = getComponentsBundle()
          .components.map((c) => ({ slug: c.slug, score: scoreComponent(c, qWords) }))
          .filter((x) => x.score > 0)
          .sort((a, b) => b.score - a.score)
          .slice(0, 5)
          .map((x) => x.slug);
        return errorResult(
          `No component found with slug "${slug}".${suggestions.length ? ` Closest: ${suggestions.join(', ')}.` : ''} Call flawik_search_components or flawik_list_components.`,
        );
      }

      if (source_file) {
        const wanted = source_file.trim().toLowerCase();
        const file = comp.files.find(
          (f) => f.target.toLowerCase() === wanted || f.source.toLowerCase() === wanted,
        );
        if (!file) {
          return errorResult(
            `Component "${comp.slug}" does not contain "${source_file}". Available files: ${comp.files.map((f) => f.target).join(', ')}.`,
          );
        }
        if (response_format === ResponseFormat.JSON) {
          return jsonResult({ slug: comp.slug, file });
        }
        const ext = file.target.split('.').pop() || 'tsx';
        return textResult(`# ${comp.title} — ${file.target}\n\n\`\`\`${ext}\n${file.content}\n\`\`\``);
      }

      const includedFiles: Array<{ source: string; target: string; content: string }> = [];
      const omittedFiles: Array<{ target: string; chars: number }> = [];
      if (include_source) {
        let usedChars = 0;
        for (const f of comp.files) {
          if (includedFiles.length > 0 && usedChars + f.content.length > SOURCE_BUNDLE_LIMIT) {
            omittedFiles.push({ target: f.target, chars: f.content.length });
          } else {
            includedFiles.push(f);
            usedChars += f.content.length;
          }
        }
      }

      if (response_format === ResponseFormat.JSON) {
        return jsonResult({
          slug: comp.slug,
          title: comp.title,
          category: comp.category,
          categoryName: comp.categoryName,
          hint: comp.hint,
          description: comp.description,
          interaction: comp.interaction,
          props: comp.props,
          npmDependencies: comp.npmDependencies,
          registryDependencies: comp.registryDependencies,
          usage: comp.usage,
          prompt: comp.prompt,
          recipe: comp.recipe,
          files: include_source
            ? includedFiles
            : comp.files.map((f) => ({ target: f.target, chars: f.content.length })),
          ...(omittedFiles.length ? { omittedFiles } : {}),
        });
      }

      const lines = [
        `# ${comp.title} (\`${comp.slug}\`)`,
        `- Category: ${comp.categoryName} (\`${comp.category}\`)`,
        `- npm dependencies: ${comp.npmDependencies.length ? comp.npmDependencies.join(', ') : 'none (React + Tailwind)'}`,
      ];
      if (comp.registryDependencies.length) {
        lines.push(`- Registry dependencies: ${comp.registryDependencies.join(', ')}`);
      }
      if (comp.hint) lines.push(`- Hint: ${comp.hint}`);
      if (comp.description) lines.push('', '## Description', comp.description);
      if (comp.interaction) lines.push('', '## Interaction', comp.interaction);
      if (comp.props.length) {
        lines.push(
          '',
          '## Props',
          ...comp.props.map((p) => `- \`${p.name}\` (\`${p.type}\`): ${p.description}`),
        );
      }
      if (comp.usage) {
        lines.push('', '## Usage', '```tsx', comp.usage, '```');
      }
      if (comp.prompt) {
        lines.push('', '## Build-from-scratch prompt', comp.prompt);
      }
      if (include_source && includedFiles.length) {
        lines.push('', '## Source files');
        for (const f of includedFiles) {
          const ext = f.target.split('.').pop() || 'tsx';
          lines.push('', `### ${f.target}`, `\`\`\`${ext}`, f.content, '```');
        }
        if (omittedFiles.length) {
          lines.push(
            '',
            `Omitted large files (${omittedFiles.map((f) => `\`${f.target}\` (${f.chars} chars)`).join(', ')}). Call flawik_get_component with \`source_file\` to retrieve any file in full.`,
          );
        }
      } else if (!include_source && comp.files.length) {
        lines.push(
          '',
          `Available source files (pass \`include_source: true\` or \`source_file\`): ${comp.files.map((f) => `\`${f.target}\``).join(', ')}.`,
        );
      }
      return textResult(lines.join('\n'));
    },
  );

  // ── 5. Community HTML/CSS Elements: List categories ────────────────────────
  server.registerTool(
    'flawik_list_element_categories',
    {
      title: 'List community HTML/CSS element categories',
      description:
        'Lists the 11 Flawik community HTML/CSS element categories (buttons, loaders, cards, toggles, inputs, checkboxes, forms, patterns, radios, tooltips, notifications) with exact counts.',
      inputSchema: z.strictObject({
        response_format: z.enum(ResponseFormat).default(ResponseFormat.MARKDOWN),
      }),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async ({ response_format }) => {
      const manifest = getElementsManifest();
      if (response_format === ResponseFormat.JSON) {
        return jsonResult({
          totalElements: manifest.totalElements,
          categories: manifest.categories.map(({ id, label, count }) => ({ id, label, count })),
        });
      }
      const lines = [
        `# Flawik Community HTML/CSS Elements (${manifest.totalElements} total)`,
        '',
        ...manifest.categories.map((c) => `- **${c.label}** (\`${c.id}\`): ${c.count}`),
        '',
        'Use `flawik_search_elements` to find elements by keyword and category.',
      ];
      return textResult(lines.join('\n'));
    },
  );

  // ── 6. Community HTML/CSS Elements: Search ─────────────────────────────────
  server.registerTool(
    'flawik_search_elements',
    {
      title: 'Search community HTML/CSS elements',
      description:
        'Searches 3,144+ standalone HTML/CSS UI elements (buttons, loaders, cards, toggles, inputs, checkboxes, forms, patterns, radios, tooltips, notifications) by title, tags, category, or author.',
      inputSchema: z.strictObject({
        query: z.string().min(1).max(200).describe('Keywords to match, e.g. "neon button", "spinner", "glass card", "checkbox".'),
        category: z.string().optional().describe('Optional category ID from flawik_list_element_categories, e.g. "u-buttons", "u-loaders".'),
        limit: z.number().int().min(1).max(100).default(20).describe('Maximum results per page.'),
        offset: z.number().int().min(0).default(0).describe('Offset for pagination.'),
        response_format: z.enum(ResponseFormat).default(ResponseFormat.MARKDOWN),
      }),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async ({ query, category, limit, offset, response_format }) => {
      const manifest = getElementsManifest();
      let targetCats = manifest.categories;
      if (category) {
        const norm = category.trim().toLowerCase();
        const match = manifest.categories.find(
          (c) => c.id.toLowerCase() === norm || c.label.toLowerCase() === norm,
        );
        if (!match) {
          return errorResult(
            `Unknown element category "${category}". Known categories: ${manifest.categories.map((c) => c.id).join(', ')}.`,
          );
        }
        targetCats = [match];
      }

      const qWords = query.trim().toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
      if (!qWords.length) {
        return errorResult('Provide at least one alphanumeric keyword in query.');
      }

      const matches: Array<{ element: CommunityElement; score: number }> = [];
      for (const cat of targetCats) {
        for (const element of getElementsForCategory(cat.id)) {
          const score = scoreElement(element, qWords);
          if (score > 0) matches.push({ element, score });
        }
      }

      matches.sort((a, b) => b.score - a.score || a.element.title.localeCompare(b.element.title));
      if (!matches.length) {
        return textResult(
          `No HTML/CSS elements matched "${query}". Try a broader term or drop the category filter.`,
        );
      }

      if (response_format === ResponseFormat.JSON) {
        const jsonItems = matches.map(({ element: e, score }) => ({
          slug: e.slug,
          title: e.title,
          category: e.category,
          categoryLabel: e.categoryLabel,
          author: e.author,
          license: e.license,
          tags: e.tags,
          score,
        }));
        return buildCappedPage(jsonItems, offset, limit, ResponseFormat.JSON, () => '', { query });
      }

      return buildCappedPage(
        matches.map((m) => m.element),
        offset,
        limit,
        ResponseFormat.MARKDOWN,
        (page) => {
          const lines = [
            `# HTML/CSS Element search: "${query}"`,
            `Showing ${page.count} of ${page.total} matches.`,
            '',
            ...page.items.map(formatElementSummary),
          ];
          if (page.has_more) lines.push('', `More results: call again with offset=${page.next_offset}.`);
          return lines.join('\n');
        },
        { query },
      );
    },
  );

  // ── 7. Community HTML/CSS Elements: Get ────────────────────────────────────
  server.registerTool(
    'flawik_get_element',
    {
      title: 'Get community HTML/CSS element',
      description:
        'Returns full standalone HTML and CSS source plus license/author metadata for one community UI element by slug.',
      inputSchema: z.strictObject({
        slug: z.string().min(1).describe('Element slug from flawik_search_elements, e.g. "u-buttons-animated-contact-button".'),
        response_format: z.enum(ResponseFormat).default(ResponseFormat.MARKDOWN),
      }),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async ({ slug, response_format }) => {
      const el = findElement(slug);
      if (!el) {
        return errorResult(
          `No HTML/CSS element found with slug "${slug}". Use flawik_search_elements to discover valid slugs.`,
        );
      }

      if (response_format === ResponseFormat.JSON) {
        return jsonResult({ ...el });
      }

      const lines = [
        `# ${el.title} (\`${el.slug}\`)`,
        `- Category: ${el.categoryLabel} (\`${el.category}\`)`,
      ];
      if (el.author) lines.push(`- Author: ${el.author}`);
      if (el.source) lines.push(`- Source: ${el.source}${el.repoUrl ? ` (${el.repoUrl})` : ''}`);
      if (el.license) lines.push(`- License: ${el.license}`);
      if (el.hint) lines.push(`- Hint: ${el.hint}`);
      if (el.tags?.length) lines.push(`- Tags: ${el.tags.join(', ')}`);
      lines.push('', '## HTML', '```html', el.html, '```', '', '## CSS', '```css', el.css, '```');
      return textResult(lines.join('\n'));
    },
  );

  // ── 7b. Design Styles & DESIGN.md: List categories ─────────────────────────
  server.registerTool(
    'flawik_list_style_categories',
    {
      title: 'List design style & DESIGN.md categories',
      description:
        'Lists the 14 brand design style categories (AI, Developer tools, UI and animation libraries, SaaS, Fintech, etc.) ' +
        'with exact brand counts and CC BY 4.0 credit info.',
      inputSchema: z.strictObject({
        response_format: z.enum(ResponseFormat).default(ResponseFormat.MARKDOWN),
      }),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async ({ response_format }) => {
      const manifest = getStylesManifest();
      if (response_format === ResponseFormat.JSON) {
        return jsonResult({
          totalBrands: manifest.totalBrands,
          license: manifest.license,
          credit: manifest.credit,
          repoUrl: manifest.repoUrl,
          categories: manifest.categories,
        });
      }
      const lines = [
        `# Flawik Design Styles & DESIGN.md (${manifest.totalBrands} brands)`,
        `License: ${manifest.license} — Credit: ${manifest.credit}`,
        '',
        ...manifest.categories.map((c) => `- **${c.name}**: ${c.count}`),
        '',
        'Use `flawik_search_styles` to search by brand, font, theme, or category, and `flawik_get_style` to fetch tokens, CSS variables, and raw `DESIGN.md`.',
      ];
      return textResult(lines.join('\n'));
    },
  );

  // ── 7c. Design Styles & DESIGN.md: Search ──────────────────────────────────
  server.registerTool(
    'flawik_search_styles',
    {
      title: 'Search brand design styles & DESIGN.md',
      description:
        'Searches 409 measured brand design systems (Stripe, Linear, Vercel, Apple, Anthropic, Notion, Figma, etc.) ' +
        'by name, host, category, font, or description. Filter by `category` and `theme` ("light" or "dark"). ' +
        'Pass an empty query to browse featured styles first.',
      inputSchema: z.strictObject({
        query: z.string().max(200).default('').describe('Brand, domain, font, or style keywords (e.g. "linear", "dark monochrome", "stripe", "sohne").'),
        category: z.string().optional().describe('Optional category name from flawik_list_style_categories (case-insensitive substring match supported).'),
        theme: z.enum(['light', 'dark']).optional().describe('Optional theme filter: "light" or "dark".'),
        limit: z.number().int().min(1).max(100).default(20).describe('Maximum brands per page.'),
        offset: z.number().int().min(0).default(0).describe('Offset for pagination.'),
        response_format: z.enum(ResponseFormat).default(ResponseFormat.MARKDOWN),
      }),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async ({ query, category, theme, limit, offset, response_format }) => {
      const manifest = getStylesManifest();
      let pool = manifest.brands;

      if (category) {
        const catNorm = category.trim().toLowerCase();
        pool = pool.filter((b) => b.category.toLowerCase() === catNorm || b.category.toLowerCase().includes(catNorm));
        if (!pool.length) {
          return errorResult(
            `Unknown style category "${category}". Known categories: ${manifest.categories.map((c) => c.name).join(', ')}.`,
          );
        }
      }
      if (theme) {
        pool = pool.filter((b) => b.theme === theme);
      }

      const qWords = query.trim().toLowerCase().split(/[^a-z0-9.]+/).filter(Boolean);
      const ranked = qWords.length
        ? pool
            .map((style) => ({ style, score: scoreStyle(style, qWords) }))
            .filter((item) => item.score > 0)
            .sort((a, b) => b.score - a.score || a.style.name.localeCompare(b.style.name))
        : pool.map((style) => ({ style, score: 1 }));

      if (!ranked.length) {
        return textResult(
          `No design styles matched "${query}". Try a broader term, drop the category/theme filter, or call flawik_list_style_categories.`,
        );
      }

      if (response_format === ResponseFormat.JSON) {
        const jsonItems = ranked.map(({ style: s, score }) => ({
          name: s.name,
          host: s.host,
          category: s.category,
          theme: s.theme,
          description: s.description,
          fonts: s.fonts,
          swatches: s.swatches,
          preview: s.preview,
          colorCount: s.colorCount,
          typeCount: s.typeCount,
          score,
        }));
        return buildCappedPage(jsonItems, offset, limit, ResponseFormat.JSON, () => '', {
          query,
          credit: manifest.credit,
          license: manifest.license,
        });
      }

      return buildCappedPage(
        ranked.map((r) => r.style),
        offset,
        limit,
        ResponseFormat.MARKDOWN,
        (page) => {
          const lines = [
            `# Design Styles${query ? `: "${query}"` : ' (Featured first)'}`,
            `Showing ${page.count} of ${page.total} brands.`,
            '',
            ...page.items.map(formatStyleSummary),
          ];
          if (page.has_more) lines.push('', `More results: call flawik_search_styles again with offset=${page.next_offset}.`);
          return lines.join('\n');
        },
        { query },
      );
    },
  );

  // ── 7d. Design Styles & DESIGN.md: Get ─────────────────────────────────────
  server.registerTool(
    'flawik_get_style',
    {
      title: 'Get brand design style tokens & DESIGN.md',
      description:
        'Returns measured design tokens (colors, typography, radius, spacing, component tokens), ready-to-paste `:root` CSS variables, ' +
        'and the full `DESIGN.md` guide for one brand by host or name (e.g. "stripe.com" or "Linear"). ' +
        'Use `section` to fetch only "design_md", "css_vars", "tokens", or "all".',
      inputSchema: z.strictObject({
        style: z.string().min(1).describe('Brand host or name from flawik_search_styles, e.g. "stripe.com", "linear.app", or "vercel".'),
        section: z
          .enum(['all', 'design_md', 'css_vars', 'tokens'])
          .default('all')
          .describe('Which slice to return. Default "all".'),
        response_format: z.enum(ResponseFormat).default(ResponseFormat.MARKDOWN),
      }),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async ({ style, section, response_format }) => {
      const detail = getStyleDetail(style);
      if (!detail) {
        const qWords = style.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
        const suggestions = getStylesManifest()
          .brands.map((b) => ({ host: b.host, name: b.name, score: scoreStyle(b, qWords) }))
          .filter((x) => x.score > 0)
          .sort((a, b) => b.score - a.score)
          .slice(0, 5)
          .map((x) => `${x.name} (${x.host})`);
        return errorResult(
          `No design style found for "${style}".${suggestions.length ? ` Closest: ${suggestions.join(', ')}.` : ''} Call flawik_search_styles to browse all 409 brands.`,
        );
      }

      if (section === 'design_md') {
        if (response_format === ResponseFormat.JSON) {
          return jsonResult({
            name: detail.name,
            host: detail.host,
            credit: detail.credit,
            license: detail.license,
            markdown: detail.markdown,
          });
        }
        return textResult(detail.markdown);
      }

      if (section === 'css_vars') {
        if (response_format === ResponseFormat.JSON) {
          return jsonResult({
            name: detail.name,
            host: detail.host,
            cssVars: detail.cssVars,
            credit: detail.credit,
            license: detail.license,
          });
        }
        return textResult(`# ${detail.name} (${detail.host}) — CSS Variables\n\n\`\`\`css\n${detail.cssVars}\n\`\`\`\n\nCredit: ${detail.credit} (${detail.license})`);
      }

      if (section === 'tokens') {
        if (response_format === ResponseFormat.JSON) {
          return jsonResult({
            name: detail.name,
            host: detail.host,
            category: detail.category,
            theme: detail.theme,
            fonts: detail.fonts,
            swatches: detail.swatches,
            preview: detail.preview,
            colors: detail.colors,
            typography: detail.typography,
            rounded: detail.rounded,
            spacing: detail.spacing,
            components: detail.components,
            credit: detail.credit,
            license: detail.license,
          });
        }
        const lines = [
          `# ${detail.name} (\`${detail.host}\`) — Design Tokens`,
          `- Category: ${detail.category} | Theme: ${detail.theme}`,
          `- Fonts: ${detail.fonts.join(', ') || 'system'}`,
          `- Credit: ${detail.credit} (${detail.license})`,
          '',
          '## CSS Variables',
          '```css',
          detail.cssVars,
          '```',
          '',
          '## Component Tokens',
          '```json',
          JSON.stringify(detail.components, null, 2),
          '```',
        ];
        return textResult(lines.join('\n'));
      }

      // section === 'all'
      if (response_format === ResponseFormat.JSON) {
        return jsonResult({ ...detail });
      }

      const lines = [
        `# ${detail.name} (\`${detail.host}\`)`,
        `- Category: ${detail.category} | Theme: ${detail.theme}`,
        `- Fonts: ${detail.fonts.join(', ') || 'system'}`,
        `- Swatches: ${detail.swatches.join(' ')}`,
        `- Credit: ${detail.credit} (${detail.license}) — ${detail.repoUrl}`,
        '',
        detail.description,
        '',
        '## CSS Variables',
        '```css',
        detail.cssVars,
        '```',
        '',
        '## DESIGN.md',
        detail.markdown,
      ];
      return textResult(lines.join('\n'));
    },
  );

  // ── 8. Icons: List sets ────────────────────────────────────────────────────
  server.registerTool(
    'flawik_list_icon_sets',
    {
      title: 'List Flawik icon sets',
      description:
        'Lists all 24 icon sets (55,417+ icons, 48 styles, including 1,979 animated icons) with style IDs, stroke defaults, multicolor flags, upstream packages, and licenses.',
      inputSchema: z.strictObject({
        include_categories: z.boolean().default(false).describe('Include per-set category counts (increases payload size).'),
        response_format: z.enum(ResponseFormat).default(ResponseFormat.JSON),
      }),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async ({ include_categories, response_format }) => {
      const manifest = getIconsManifest();
      const sets = manifest.sets.map((s) => ({
        id: s.id,
        label: s.label,
        icons: s.total,
        animatedCount: s.animatedCount,
        defaultStrokeWidth: s.defaultStrokeWidth,
        multicolor: s.multicolor,
        npmPackage: s.npmPackage ?? (s.subpath ? `@icons-d2/react/${s.subpath}` : '@icons-d2/react'),
        styles: s.styles.map((st) => ({ id: st.id, label: st.label, stroked: st.stroked, count: st.count })),
        license: { ...s.license, credit: creditLine(s) },
        ...(include_categories
          ? {
              categories: s.categories
                .filter((c) => !c.name.startsWith('$Extends:'))
                .slice(0, 60),
            }
          : {}),
      }));

      if (response_format === ResponseFormat.JSON) {
        return jsonResult({
          totalIcons: manifest.totalIcons,
          totalStyles: manifest.totalStyles,
          animatedCount: manifest.animatedNames.length,
          sets,
        });
      }

      const lines = [
        `# Flawik Icon Sets (${manifest.totalIcons} icons across ${sets.length} sets / ${manifest.totalStyles} styles)`,
        '',
        ...sets.map(
          (s) =>
            `- **${s.label}** (\`${s.id}\`): ${s.icons} icons | styles: ${s.styles.map((st) => st.id).join(', ')} | ${s.license.credit}`,
        ),
      ];
      return textResult(lines.join('\n'));
    },
  );

  // ── 9. Icons: Search ───────────────────────────────────────────────────────
  server.registerTool(
    'flawik_search_icons',
    {
      title: 'Search Flawik icons',
      description:
        'Ranked search across all 55,417+ Flawik icons by name, alias, category, and concept synonyms ("email" also finds letter and inbox). ' +
        'Groups results by shape so Solar’s 7 styles return as one row. Narrow with `set`, `style`, or `animated_only` for faster, cleaner results.',
      inputSchema: z.strictObject({
        query: z.string().max(200).describe('Plain search words, e.g. "bell", "shopping cart", "email", "arrow left". Empty string browses when filtering.'),
        set: z.string().optional().describe('Optional icon set ID (e.g. "solar", "lucide", "tabler", "phosphor", "heroicons", "pqoqubbw", "animateicons-lucide", "animateicons-huge", "pixelarticons", "vadivam", "withicons-sticker", "svgl", "simple-icons", "flag-icons").'),
        style: z.string().optional().describe('Optional style ID or label, e.g. "linear", "bold-duotone", "outline", "filled", "regular", "animated".'),
        category: z.string().optional().describe('Optional category name.'),
        animated_only: z.boolean().default(false).describe('Return only animated icons (10 Solar Linear WAAPI + 469 Lucide Animated + 999 AnimateIcons Lucide + 501 AnimateIcons Huge).'),
        limit: z.number().int().min(1).max(100).default(25).describe('Maximum shapes to return per page.'),
        offset: z.number().int().min(0).default(0).describe('Offset for pagination.'),
        response_format: z.enum(ResponseFormat).default(ResponseFormat.JSON),
      }),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async ({ query, set, style, category, animated_only, limit, offset, response_format }) => {
      const { results, error } = searchIconShapes(query, {
        set,
        style,
        category,
        animatedOnly: animated_only,
      });
      if (error) return errorResult(error);
      if (!results.length) {
        return textResult(
          `No icons matched "${query}". Try a broader term, drop the set/style/category filter, or call flawik_list_icon_sets.`,
        );
      }

      return buildCappedPage(
        results,
        offset,
        limit,
        response_format,
        (page) => {
          const lines = [
            `# Icon search: "${query || '(all)'}"`,
            `Showing ${page.count} of ${page.total} shapes.`,
            '',
            ...page.items.map(
              (r) =>
                `- **${r.shape}** (\`${r.set}\`${r.animated ? ', animated' : ''}) — ${r.category}: ${r.icons.slice(0, 7).map((n) => `\`${n}\``).join(', ')}`,
            ),
          ];
          if (page.has_more) lines.push('', `More results: call again with offset=${page.next_offset}.`);
          return lines.join('\n');
        },
        { query },
      );
    },
  );

  // ── 10. Icons: Get ─────────────────────────────────────────────────────────
  server.registerTool(
    'flawik_get_icon',
    {
      title: 'Get Flawik icon code and SVG',
      description:
        `Returns one icon as SVG plus ready-to-paste code for a target platform (${PLATFORMS.join(', ')}), ` +
        `other styles of the same shape, animation hint if available, and the required license credit. ${MIXING_RULE}`,
      inputSchema: z.strictObject({
        name: z.string().min(1).describe('Icon name from flawik_search_icons, e.g. "bell-linear" or "cat".'),
        set: z.string().optional().describe('Icon set ID to disambiguate names shared across sets (default searches Solar first).'),
        style: z.string().optional().describe('Optional style ID when searching by base name.'),
        platform: z.enum(PLATFORMS).default('svg').describe('Target platform snippet. Default "svg".'),
        size: z.number().positive().max(1024).optional().describe('Size in px/pt/dp. Default 24.'),
        color: z.string().max(64).optional().describe('CSS color or #rrggbb for Swift/Flutter/Android. Default currentColor.'),
        strokeWidth: z.number().positive().max(8).optional().describe('Stroked styles only. Use one value when mixing sets.'),
        label: z.string().max(200).optional().describe('Accessible label. Leave out for decorative icons.'),
      }),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async ({ name, set, style, platform, size, color, strokeWidth, label }) => {
      const { icon, otherStyles, error } = findIconRecord(name, set, style);
      if (error) return errorResult(error);
      if (!icon) {
        const close = searchIconShapes(name.replace(/\.svg$/, ''), { set, style }).results
          .slice(0, 6)
          .flatMap((r) => r.icons.slice(0, 1));
        return errorResult(
          `No icon named "${name}"${set ? ` in ${set}` : ''}.${close.length ? ` Closest: ${close.join(', ')}.` : ''} Use flawik_search_icons to find exact names.`,
        );
      }

      const opts = { size, color, strokeWidth, label };
      const code = buildIconSnippet(icon, platform, opts);
      const motion =
        icon.set.id === 'solar' ? getIconMeta().motions.find((m) => m.name === icon.name) : undefined;

      return jsonResult({
        icon: {
          name: icon.name,
          set: icon.set.id,
          setLabel: icon.set.label,
          base: icon.base,
          style: icon.style.id,
          styleLabel: icon.style.label,
          category: icon.category.replace(/^\$Extends:/i, ''),
          viewBox: icon.viewBox,
        },
        platform,
        install: code.install,
        code: code.code,
        language: code.language,
        ...(platform === 'svg' ? {} : { svg: svgMarkup(icon, opts) }),
        ...(code.notes.length ? { notes: code.notes } : {}),
        ...(otherStyles.length ? { otherStyles } : {}),
        ...(motion
          ? {
              animated: `@icons-d2/animated has a "${motion.label}" (${motion.trigger}) motion for ${icon.name}. Call flawik_list_icon_animations.`,
            }
          : {}),
        license: {
          title: icon.set.license.title || icon.set.license.name || icon.set.license.spdx || 'Open Source',
          attributionRequired: Boolean(icon.set.license.attributionRequired),
          credit: creditLine(icon.set),
        },
      });
    },
  );

  // ── 11. Icons: Animations ──────────────────────────────────────────────────
  server.registerTool(
    'flawik_list_icon_animations',
    {
      title: 'List animated icons',
      description:
        'Lists the 10 Solar Linear WAAPI micro-animations plus summary counts for the 3 dedicated animated icon sets ' +
        '(pqoqubbw Lucide Animated, AnimateIcons Lucide, AnimateIcons Huge). Use flawik_search_icons with animated_only=true to browse all animated icons.',
      inputSchema: z.strictObject({}),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async () => {
      const { motions } = getIconMeta();
      const animatedSets = getIconsManifest()
        .sets.filter((s) => s.animatedCount > 0)
        .map((s) => ({
          id: s.id,
          label: s.label,
          count: s.animatedCount,
          license: creditLine(s),
        }));
      return jsonResult({
        install: 'npm i @icons-d2/animated',
        total: motions.length,
        totalAnimatedIcons: animatedSets.reduce((n, s) => n + s.count, 0),
        animatedSets,
        motions: motions.map((m) => ({ icon: m.name, motion: m.label, trigger: m.trigger })),
        play: "import { playMotion } from '@icons-d2/animated'\nplayMotion(svg, 'bell-linear') // hover\nplayMotion(svg, 'hamburger-menu-linear', { on: open }) // toggle",
        bake: "import { bakeMotion } from '@icons-d2/animated'\nbakeMotion('bell-linear', svgMarkup)?.svg",
        notes: [
          'Hover motions play once per trigger; toggle motions animate between two states.',
          'Reduced motion is respected: hover motions dip opacity briefly, toggles switch instantly.',
        ],
      });
    },
  );

  // ── Resources ──────────────────────────────────────────────────────────────
  server.registerResource(
    'flawik-catalog-overview',
    'flawik://overview',
    {
      title: 'Flawik catalog overview',
      description: 'Counts and index metadata across React UI components, HTML/CSS elements, design styles, and icons.',
      mimeType: 'application/json',
    },
    async (uri) => {
      const comps = getComponentsBundle();
      const elems = getElementsManifest();
      const styles = getStylesManifest();
      const icons = getIconsManifest();
      return {
        contents: [
          {
            uri: uri.href,
            mimeType: 'application/json',
            text: JSON.stringify(
              {
                components: comps.totalComponents,
                componentCategories: comps.categories,
                elements: elems.totalElements,
                elementCategories: elems.categories.map(({ id, label, count }) => ({ id, label, count })),
                styles: styles.totalBrands,
                styleCategories: styles.categories,
                icons: icons.totalIcons,
                iconSets: icons.sets.map((s) => ({ id: s.id, label: s.label, total: s.total })),
              },
              null,
              2,
            ),
          },
        ],
      };
    },
  );

  server.registerResource(
    'flawik-component',
    new ResourceTemplate('flawik://components/{slug}', { list: undefined }),
    {
      title: 'Flawik React UI component',
      description: 'Docs, build-from-scratch prompt, usage snippet, and metadata for one React component.',
      mimeType: 'application/json',
    },
    async (uri, { slug }) => {
      const comp = findComponent(String(slug));
      if (!comp) throw new ResourceNotFoundError(uri.href);
      return {
        contents: [{ uri: uri.href, mimeType: 'application/json', text: JSON.stringify(comp, null, 2) }],
      };
    },
  );

  server.registerResource(
    'flawik-element',
    new ResourceTemplate('flawik://elements/{slug}', { list: undefined }),
    {
      title: 'Flawik community HTML/CSS element',
      description: 'Standalone HTML, CSS, author, and license metadata for one community UI element.',
      mimeType: 'application/json',
    },
    async (uri, { slug }) => {
      const el = findElement(String(slug));
      if (!el) throw new ResourceNotFoundError(uri.href);
      return {
        contents: [{ uri: uri.href, mimeType: 'application/json', text: JSON.stringify(el, null, 2) }],
      };
    },
  );

  server.registerResource(
    'flawik-style',
    new ResourceTemplate('flawik://styles/{host}', { list: undefined }),
    {
      title: 'Flawik brand design style JSON',
      description: 'Design tokens, CSS variables, and raw DESIGN.md for one brand style.',
      mimeType: 'application/json',
    },
    async (uri, { host }) => {
      const detail = getStyleDetail(String(host));
      if (!detail) throw new ResourceNotFoundError(uri.href);
      return {
        contents: [{ uri: uri.href, mimeType: 'application/json', text: JSON.stringify(detail, null, 2) }],
      };
    },
  );

  server.registerResource(
    'flawik-style-design-md',
    new ResourceTemplate('flawik://styles/{host}/DESIGN.md', { list: undefined }),
    {
      title: 'Flawik brand DESIGN.md',
      description: 'Raw DESIGN.md markdown specification for one brand style.',
      mimeType: 'text/markdown',
    },
    async (uri, { host }) => {
      const detail = getStyleDetail(String(host));
      if (!detail) throw new ResourceNotFoundError(uri.href);
      return {
        contents: [{ uri: uri.href, mimeType: 'text/markdown', text: detail.markdown }],
      };
    },
  );

  server.registerResource(
    'flawik-icon',
    new ResourceTemplate('flawik://icons/{set}/{name}', { list: undefined }),
    {
      title: 'Flawik icon',
      description: 'SVG markup and license credit for one Flawik icon.',
      mimeType: 'application/json',
    },
    async (uri, { set, name }) => {
      const setId = String(set);
      if (!resolveIconSet(setId)) {
        throw new ProtocolError(
          ProtocolErrorCode.InvalidParams,
          `Unknown icon set "${setId}". Known: ${setLabelList(getIconsManifest().sets)}.`,
        );
      }
      const { icon } = findIconRecord(String(name), setId);
      if (!icon) throw new ResourceNotFoundError(uri.href);
      return {
        contents: [
          {
            uri: uri.href,
            mimeType: 'application/json',
            text: JSON.stringify(
              {
                name: icon.name,
                set: icon.set.id,
                style: icon.style.id,
                category: icon.category,
                svg: svgMarkup(icon),
                credit: creditLine(icon.set),
              },
              null,
              2,
            ),
          },
        ],
      };
    },
  );

  // ── Prompts ────────────────────────────────────────────────────────────────
  server.registerPrompt(
    'flawik_build_component',
    {
      title: 'Build a Flawik UI component',
      description: 'Guides an AI agent to fetch and build a Flawik React UI component cleanly from scratch.',
      argsSchema: z.object({
        slug: completable(z.string().describe('Flawik component slug'), (value) =>
          getComponentsBundle()
            .components.map((c) => c.slug)
            .filter((s) => s.startsWith(value.toLowerCase()))
            .slice(0, 20),
        ),
      }),
    },
    async ({ slug }) => ({
      messages: [
        {
          role: 'user',
          content: {
            type: 'text',
            text:
              `Call flawik_get_component with slug="${slug}" to inspect its description, interaction notes, props, ` +
              `build-from-scratch prompt, usage snippet, and source files. Then implement it cleanly in this project ` +
              `matching its behavior, accessibility, and prefers-reduced-motion support.`,
          },
        },
      ],
    }),
  );

  server.registerPrompt(
    'flawik_apply_style',
    {
      title: 'Apply a Flawik brand design style',
      description: 'Guides an AI agent to fetch a brand DESIGN.md and CSS variables and apply them cleanly.',
      argsSchema: z.object({
        style: completable(z.string().describe('Brand host or name (e.g. "stripe.com", "linear.app")'), (value) =>
          getStylesManifest()
            .brands.map((b) => b.host)
            .filter((h) => h.startsWith(value.toLowerCase()))
            .slice(0, 20),
        ),
      }),
    },
    async ({ style }) => ({
      messages: [
        {
          role: 'user',
          content: {
            type: 'text',
            text:
              `Call flawik_get_style with style="${style}" and section="all" to retrieve its measured color, ` +
              `typography, spacing, radius, component tokens, CSS variables, and DESIGN.md rules. Apply them via CSS ` +
              `custom properties while keeping CC BY 4.0 attribution for Sitepeel (sitepeel.dev).`,
          },
        },
      ],
    }),
  );

  server.registerPrompt(
    'flawik_pick_icon',
    {
      title: 'Pick consistent Flawik icons',
      description: 'Guides an AI agent to pick matching icons with consistent stroke width and attribution.',
      argsSchema: z.object({
        need: z.string().describe('What icons you need, e.g. "bell, settings, and search for a navbar"'),
        platform: z.enum(PLATFORMS).default('react').describe('Target platform'),
      }),
    },
    async ({ need, platform }) => ({
      messages: [
        {
          role: 'user',
          content: {
            type: 'text',
            text:
              `Find icons for: ${need}. Use flawik_search_icons (prefer Solar Linear as the default set), then call ` +
              `flawik_get_icon with platform="${platform}" and a consistent strokeWidth across all stroked icons. ` +
              `Include any required license credit line (Solar is CC BY 4.0).`,
          },
        },
      ],
    }),
  );

  // ── Mobile Design Systems ──────────────────────────────────────────────────
  server.registerTool(
    'flawik_list_mobile_patterns',
    {
      title: 'List mobile design system patterns',
      description:
        'Lists interactive iOS Liquid Glass and Android Material 3 Expressive mobile patterns paired with native SwiftUI, Jetpack Compose, React Native, and Flutter source excerpts.',
      inputSchema: z.strictObject({
        category: z.string().optional().describe('Optional pattern category filter.'),
        response_format: z.enum(ResponseFormat).default(ResponseFormat.MARKDOWN),
      }),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async ({ category, response_format }) => {
      const mobile = getMobileManifest();
      let list = mobile.patterns;
      if (category) {
        const c = category.trim().toLowerCase();
        list = list.filter((p) => p.category.toLowerCase().includes(c));
      }
      if (response_format === ResponseFormat.JSON) {
        return jsonResult({ total: list.length, patterns: list });
      }
      const lines = [
        `# Flawik Mobile Patterns (${list.length})`,
        '',
        ...list.map(
          (p) =>
            `- **${p.title}** (\`${p.slug}\`) — ${p.category} | ${p.snippetCount} excerpts (${p.platforms.join(', ')})\n  ${p.summary}`,
        ),
      ];
      return textResult(lines.join('\n'));
    },
  );

  server.registerTool(
    'flawik_get_mobile_pattern',
    {
      title: 'Get mobile pattern & native code excerpts',
      description:
        'Returns full verified upstream SwiftUI, Jetpack Compose, React Native, and Flutter source excerpts with repo, file path, URL, and SPDX license for one mobile pattern.',
      inputSchema: z.strictObject({
        slug: z.string().min(1).describe('Pattern slug from flawik_list_mobile_patterns, e.g. "liquid-glass-sheet".'),
        response_format: z.enum(ResponseFormat).default(ResponseFormat.MARKDOWN),
      }),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async ({ slug, response_format }) => {
      const pattern = getMobilePatternDetail(slug);
      if (!pattern) {
        return errorResult(`No mobile pattern found for "${slug}". Call flawik_list_mobile_patterns to browse available slugs.`);
      }
      if (response_format === ResponseFormat.JSON) {
        return jsonResult({ ...pattern });
      }
      const lines = [
        `# ${pattern.title} (\`${pattern.slug}\`)`,
        `- Category: ${pattern.category}`,
        `- Default platform: ${pattern.defaultPlatform}`,
        '',
        pattern.summary,
        '',
      ];
      for (const s of pattern.snippets) {
        lines.push(`## ${s.platform} — ${s.repo} (${s.license})`, `File: \`${s.filePath}\``, s.url, '', '```', s.code, '```', '');
      }
      return textResult(lines.join('\n'));
    },
  );

  server.registerTool(
    'flawik_get_mobile_tokens',
    {
      title: 'Get mobile W3C DTCG token sets',
      description:
        'Returns mobile W3C DTCG design token sets (iOS 27 Liquid Glass, Material 3 Expressive, Cross-Platform Core, Radix Colors Gray) including light/dark colors, typography, radii, spacing, and spring physics.',
      inputSchema: z.strictObject({
        id: z.string().optional().describe('Optional token set ID (e.g. "ios-liquid-glass", "material-3-expressive"). Omit to list all sets.'),
      }),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async ({ id }) => {
      const mobile = getMobileManifest();
      if (!id) {
        return jsonResult({ tokenSets: mobile.tokens });
      }
      const match = mobile.tokens.find((t) => t.id === id.trim().toLowerCase());
      if (!match) {
        return errorResult(`Unknown token set "${id}". Available: ${mobile.tokens.map((t) => t.id).join(', ')}.`);
      }
      return jsonResult({ ...match });
    },
  );

  server.registerTool(
    'flawik_search_mobile_guides',
    {
      title: 'Search 200 mobile app DESIGN.md guides',
      description:
        'Searches 200 mobile app DESIGN.md guides (Overview, SwiftUI, Android, Expo) with extracted theme, primary typeface, palette swatches, bottom tabs, and preview image path.',
      inputSchema: z.strictObject({
        query: z.string().max(200).default('').describe('App name, category, or font keyword (e.g. "revolut", "finance", "aeonik").'),
        category: z.string().optional().describe('Optional category filter.'),
        theme: z.enum(['light', 'dark']).optional().describe('Optional canvas theme filter.'),
        limit: z.number().int().min(1).max(100).default(20),
        offset: z.number().int().min(0).default(0),
        response_format: z.enum(ResponseFormat).default(ResponseFormat.MARKDOWN),
      }),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async ({ query, category, theme, limit, offset, response_format }) => {
      const mobile = getMobileManifest();
      const q = query.trim().toLowerCase();
      let list = mobile.guides;
      if (category) {
        const c = category.trim().toLowerCase();
        list = list.filter((g) => g.category.toLowerCase().includes(c));
      }
      if (theme) {
        list = list.filter((g) => (g.theme || 'light') === theme);
      }
      if (q) {
        list = list.filter((g) =>
          `${g.name} ${g.slug} ${g.category} ${g.font || ''} ${g.summary || ''}`.toLowerCase().includes(q),
        );
      }
      if (response_format === ResponseFormat.JSON) {
        return buildCappedPage(list, offset, limit, ResponseFormat.JSON, () => '', { query });
      }
      return buildCappedPage(
        list,
        offset,
        limit,
        ResponseFormat.MARKDOWN,
        (page) => [
          `# Mobile DESIGN.md Guides${query ? `: "${query}"` : ''}`,
          `Showing ${page.count} of ${page.total} apps.`,
          '',
          ...page.items.map(
            (g) =>
              `- **${g.name}** (\`${g.slug}\`) — ${g.category} | ${g.theme || 'light'} | font: ${g.font || 'SF Pro'} | variants: ${g.variants.join(', ')}${g.summary ? `\n  ${g.summary}` : ''}`,
          ),
        ].join('\n'),
        { query },
      );
    },
  );

  server.registerTool(
    'flawik_get_mobile_guide',
    {
      title: 'Get mobile app DESIGN.md guide',
      description:
        'Returns extracted tokens, palette swatches, preview image path, and full DESIGN.md markdown for one mobile app guide and variant (overview, swiftui, android, expo).',
      inputSchema: z.strictObject({
        slug: z.string().min(1).describe('Guide slug from flawik_search_mobile_guides, e.g. "finance-revolut".'),
        variant: z.enum(['overview', 'swiftui', 'android', 'expo']).default('overview'),
        response_format: z.enum(ResponseFormat).default(ResponseFormat.MARKDOWN),
      }),
      annotations: READ_ONLY_ANNOTATIONS,
    },
    async ({ slug, variant, response_format }) => {
      const guide = getMobileGuideDetail(slug);
      if (!guide) {
        return errorResult(`No mobile guide found for "${slug}". Call flawik_search_mobile_guides to discover slugs.`);
      }
      const md = guide.contents[variant] ?? guide.contents[guide.variants[0]] ?? '';
      if (response_format === ResponseFormat.JSON) {
        return jsonResult({
          slug: guide.slug,
          name: guide.name,
          category: guide.category,
          theme: guide.theme,
          font: guide.font,
          tabs: guide.tabs,
          palette: guide.palette,
          swatches: guide.swatches,
          image: guide.image,
          repo: guide.repo,
          license: guide.license,
          sourceUrl: guide.sourceUrl,
          variant,
          markdown: md,
        });
      }
      return textResult(
        `# ${guide.name} (${variant})\nSource: ${guide.sourceUrl} (${guide.license})\nPreview image: ${guide.image ?? 'none'}\n\n${md}`,
      );
    },
  );

  return server;
}
