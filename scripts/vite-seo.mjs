// SEO, GEO, AEO and static pre-rendering at build time, for a client-rendered app.
//
// Most crawlers and nearly every answer engine (GPTBot, ClaudeBot, PerplexityBot)
// read the HTML the server sends and never run the app. So the build writes one
// real HTML file per indexable route - the home page, the UI gallery, documentation,
// every React component, the Icons workspace, animated icons, every icon set page,
// attributions and a 404 - each with:
//
//   - its own title, description, canonical address, og:type and sharing image;
//   - structured data: Organization, WebSite, BreadcrumbList, CollectionPage/ItemList,
//     SoftwareSourceCode, TechArticle, AboutPage, and FAQPage;
//   - its text as semantic plain HTML inside #root. The app replaces it on mount;
//   - modulepreload links for the scripts that route needs.
//
// Beside them: sitemap.xml (every canonical indexable route + unique preview images),
// robots.txt (explicit search & AI crawler access), llms.txt (index), llms-full.txt
// (full reference), and a Markdown copy of each component and icon-set page.
//
// Every count and entry is read from the exact files the app reads
// (docsRegistry.js, elements-data/manifest.json, icons-data/manifest.json),
// so nothing can drift stale.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

import { componentDocs } from '../src/components/componentDocs.js';
import { buildComponentPrompt } from '../src/components/componentPrompts.js';
import { componentUsage } from '../src/components/componentUsage.js';
import { buildFaq, faqJsonLd } from '../src/components/landing/faqData.js';
import {
  SITE_REPO_URL,
  SITE_URL,
  attributionsMeta,
  componentMeta,
  docsMeta,
  galleryMeta,
  homeMeta,
  iconsMeta,
  missingMeta,
  stylesMeta,
} from '../src/lib/pageMeta.js';

const LICENSE_URL = 'https://opensource.org/licenses/MIT';
const REPO_URL = SITE_REPO_URL && !SITE_REPO_URL.includes('your-org') ? SITE_REPO_URL : null;

const esc = (s = '') =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const abs = (p) => SITE_URL + p;

/* ── Source readers ────────────────────────────────────────────────────── */

function readRegistry(root) {
  const src = fs.readFileSync(path.join(root, 'src/components/docsRegistry.js'), 'utf8');
  const start = src.indexOf('export const categories = [');
  const end = src.indexOf('\n];', start);
  if (start < 0 || end < 0) throw new Error('vite-seo: could not find `categories` in docsRegistry.js');
  const block = src.slice(start, end);

  const categories = [];
  const catRe = /^ {8}id: '([^']+)',\s*\n {8}name: '([^']+)',[\s\S]*?(?=^ {8}id: '|$(?![\s\S]))/gm;
  for (const m of block.matchAll(catRe)) {
    const components = [...m[0].matchAll(/makeLazy\('([^']+)',\s*'([^']+)',[^\n]*?,\s*'([^']+)'\)/g)].map(
      ([, title, slug, file]) => {
        const manifest = path.join(root, 'registry', `${slug}.json`);
        const { npmDependencies = [] } = fs.existsSync(manifest) ? JSON.parse(fs.readFileSync(manifest, 'utf8')) : {};
        return { title, slug, file, category: m[2], categoryId: m[1], packages: npmDependencies, doc: componentDocs[slug] };
      },
    );
    categories.push({ id: m[1], name: m[2], components });
  }

  const all = categories.flatMap((c) => c.components);
  const raw = (block.match(/makeLazy\(/g) || []).length;
  if (!categories.length || all.length !== raw) {
    throw new Error(`vite-seo: registry parse mismatch (${all.length} parsed vs ${raw} makeLazy calls)`);
  }
  return { categories, all, count: all.length };
}

function readElementsManifest(root) {
  const file = path.join(root, 'public/elements-data/manifest.json');
  if (!fs.existsSync(file)) return { totalElements: 0, categories: [] };
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  return {
    totalElements: Number(data.totalElements || 0),
    categories: Array.isArray(data.categories) ? data.categories : [],
  };
}

function readStylesManifest(root) {
  const file = path.join(root, 'public/styles-data/manifest.json');
  if (!fs.existsSync(file)) return { totalBrands: 0 };
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  return { totalBrands: Number(data.totalBrands || 0) };
}

function readIconsManifest(root) {
  const file = path.join(root, 'public/icons-data/manifest.json');
  if (!fs.existsSync(file)) return { totalIcons: 0, totalStyles: 0, animatedNames: [], sets: [] };
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  return {
    totalIcons: Number(data.totalIcons || 0),
    totalStyles: Number(data.totalStyles || 0),
    animatedNames: Array.isArray(data.animatedNames) ? data.animatedNames : [],
    sets: Array.isArray(data.sets) ? data.sets : [],
  };
}

/** Last commit date of every file under src, or {} outside a full clone.
 *  Better no date than today's date on every page of every build. */
function commitDates(root) {
  try {
    const git = (...args) =>
      execFileSync('git', args, { cwd: root, encoding: 'utf8', maxBuffer: 1 << 26, stdio: ['ignore', 'pipe', 'ignore'] });
    if (git('rev-parse', '--is-shallow-repository').trim() === 'true') return {};
    const dates = {};
    let date = '';
    for (const line of git('log', '--format=@%cs', '--name-only', '--', 'src').split('\n')) {
      if (line[0] === '@') date = line.slice(1);
      else if (line && !dates[line]) dates[line] = date;
    }
    return dates;
  } catch {
    return {};
  }
}

function resolveShareImage(root, name, title) {
  const hasUnique = fs.existsSync(path.join(root, 'public/og', `${name}.jpg`));
  if (hasUnique) {
    return {
      url: abs(`/og/${name}.jpg`),
      hasUnique: true,
      alt: `${title} preview - Flawik`,
    };
  }
  return {
    url: abs('/og/flawik.jpg'),
    hasUnique: false,
    alt: 'Flawik - free animated React components, HTML & CSS elements, and multi-platform icons',
  };
}

/* ── Structured data ───────────────────────────────────────────────────── */

const AUTHOR = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#author`,
  name: 'Flawik',
  url: abs('/'),
  logo: {
    '@type': 'ImageObject',
    url: abs('/logos/icon-512.png'),
    width: 512,
    height: 512,
  },
};

const WEBSITE = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: 'Flawik',
  alternateName: 'Flawik UI',
  url: abs('/'),
  inLanguage: 'en',
  publisher: { '@id': AUTHOR['@id'] },
};

const crumbs = (...items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(p) })),
});

const graph = (...nodes) => [{ '@context': 'https://schema.org', '@graph': [WEBSITE, AUTHOR, ...nodes] }];

/* ── HTML fragments ────────────────────────────────────────────────────── */

const link = (c) => `<a href="/components/${c.slug}">${esc(c.title)}</a>`;
const iconSetPath = (s) => (s.id === 'solar' ? '/icons' : `/icons/${s.id}`);
const iconSetMdPath = (s) => (s.id === 'solar' ? '/icons.md' : `/icons/${s.id}.md`);
const paragraphs = (...texts) => texts.filter(Boolean).map((t) => `<p>${esc(t)}</p>`).join('');
const packagesText = (c) =>
  c.packages.length ? `It uses ${c.packages.join(', ')}.` : 'It needs nothing beyond React and Tailwind CSS.';
const addCommand = (c) => `npx flawik add ${c.slug}`;
const setLicenseLabel = (s) => s.license?.title || s.license?.spdx || 'MIT';

const siteFooterNav = `<nav aria-label="Footer"><a href="/">Home</a> · <a href="/components">UI Elements</a> · <a href="/icons">Icons</a> · <a href="/components/documentation">Documentation</a> · <a href="/attributions">Attributions</a></nav>`;

function categorySummary(reg) {
  return `<h2>React component categories (${reg.count})</h2><ul>${reg.categories
    .map(
      (cat) =>
        `<li><a href="/components">${esc(cat.name)}</a>: ${cat.components.length} animated components.</li>`,
    )
    .join('')}</ul>`;
}

function catalogue(reg) {
  return reg.categories
    .map(
      (cat) =>
        `<h2>${esc(cat.name)}</h2><ul>${cat.components
          .map((c) => `<li>${link(c)}: ${esc(componentMeta({ ...c, categoryLabel: c.category }).description)}</li>`)
          .join('')}</ul>`,
    )
    .join('');
}

function elementsDirectory(elements) {
  if (!elements.categories.length) return '';
  return `<h2>Pure HTML &amp; CSS elements (${elements.totalElements.toLocaleString()})</h2><ul>${elements.categories
    .map(
      (cat) =>
        `<li><a href="/components?set=${esc(cat.id)}">${esc(cat.label)}</a>: ${Number(cat.count).toLocaleString()} MIT-licensed interactive elements with zero-JS live previews.</li>`,
    )
    .join('')}</ul>`;
}

function iconSetsDirectory(icons) {
  if (!icons.sets.length) return '';
  return `<h2>Icon sets (${icons.totalIcons.toLocaleString()} icons across ${icons.sets.length} sets)</h2><ul>${icons.sets
    .map(
      (s) =>
        `<li><a href="${iconSetPath(s)}">${esc(s.label)}</a>: ${Number(s.total).toLocaleString()} icons across ${s.styles.length} ${s.styles.length === 1 ? 'style' : 'styles'} (${esc(setLicenseLabel(s))}).</li>`,
    )
    .join('')}<li><a href="/icons/animated">Animated Solar Icons</a>: ${icons.animatedNames.length} interactive Web Animations API motions.</li></ul>`;
}

/* ── Pages ─────────────────────────────────────────────────────────────── */

function buildPages(root, reg, elements, icons, faq, dates) {
  const homeImg = {
    url: abs('/og/flawik.jpg'),
    hasUnique: fs.existsSync(path.join(root, 'public/og/flawik.jpg')),
    alt: 'Flawik - animated React components, HTML & CSS elements, and multi-platform icons',
  };

  const library = {
    '@type': 'SoftwareSourceCode',
    '@id': `${SITE_URL}/#library`,
    name: 'Flawik',
    description: `A free, MIT-licensed library of ${reg.count} animated React components, ${elements.totalElements.toLocaleString()} curated pure HTML & CSS elements, and ${icons.totalIcons.toLocaleString()} multi-platform icons across ${icons.sets.length} open-source sets.`,
    url: abs('/'),
    ...(REPO_URL ? { codeRepository: REPO_URL } : {}),
    programmingLanguage: ['TypeScript', 'JavaScript', 'HTML', 'CSS'],
    runtimePlatform: 'React',
    license: LICENSE_URL,
    isAccessibleForFree: true,
    author: { '@id': AUTHOR['@id'] },
  };
  const faqNode = faqJsonLd(faq);
  delete faqNode['@context'];

  const repoLinkHtml = REPO_URL ? ` The source is on <a href="${REPO_URL}">GitHub</a>.` : '';

  const home = {
    ...homeMeta(reg.count, icons.totalIcons, elements.totalElements, icons.sets.length),
    file: 'index.html',
    entry: 'src/pages/LandingPage.jsx',
    demo: 'src/pages/LandingPage.jsx',
    image: homeImg.url,
    imageUnique: homeImg.hasUnique,
    imageAlt: homeImg.alt,
    ld: graph(library, faqNode),
    markdown: '/llms.txt',
    content: [
      `<header><nav aria-label="Primary"><a href="/">Flawik</a> | <a href="/components">UI Elements</a> | <a href="/icons">Icons</a> | <a href="/components/documentation">Docs</a> | <a href="/attributions">Attributions</a></nav></header>`,
      `<main>`,
      `<h1>Flawik: free animated React components, HTML &amp; CSS elements, and multi-platform icons</h1>`,
      paragraphs(
        `Flawik is a free, open-source UI library built for developers and designers who want production-ready source code without wrapper packages. It ships ${reg.count} animated React components across ${reg.categories.length} categories, ${elements.totalElements.toLocaleString()} curated MIT-licensed HTML & CSS elements with sandboxed zero-JS previews, and ${icons.totalIcons.toLocaleString()} icons across ${icons.sets.length} sets and ${icons.totalStyles} styles (including ${icons.animatedNames.length} animated Web Animations API motions).`,
        'Copy any React component directly, add it with npx flawik add <slug>, or paste its AI build prompt into Claude, Cursor, or v0. Icons export cleanly to SVG, React, Vue, Svelte, Angular, React Native, Astro, SwiftUI, Flutter, Android Compose, and HTML sprites.',
      ),
      `<p><a href="/components">Browse all ${reg.count} React components and ${elements.totalElements.toLocaleString()} HTML &amp; CSS elements</a>, explore <a href="/icons">${icons.totalIcons.toLocaleString()} icons</a>, read <a href="/components/documentation">the documentation</a>, or view <a href="/attributions">open-source attributions</a>.${repoLinkHtml}</p>`,
      categorySummary(reg),
      elementsDirectory(elements),
      iconSetsDirectory(icons),
      `<h2>Questions</h2>${faq.map(({ q, a }) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}`,
      `</main>`,
      `<footer>${siteFooterNav}</footer>`,
    ].join(''),
  };

  const gallery = {
    ...galleryMeta(reg.count + elements.totalElements),
    file: 'components.html',
    entry: 'src/pages/ComponentsPage.jsx',
    demo: 'src/components/dashboard/ComponentGallery.jsx',
    image: homeImg.url,
    imageUnique: false,
    imageAlt: homeImg.alt,
    ld: graph(crumbs(['Flawik', '/'], ['Components', '/components']), {
      '@type': 'CollectionPage',
      name: 'Flawik UI Elements',
      description: galleryMeta(reg.count + elements.totalElements).description,
      url: abs('/components'),
      isPartOf: { '@id': WEBSITE['@id'] },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: reg.count,
        itemListElement: reg.all.map((c, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: c.title,
          url: abs(`/components/${c.slug}`),
        })),
      },
    }),
    markdown: '/llms.txt',
    content: [
      `<nav aria-label="Breadcrumb"><a href="/">Flawik</a> / Components</nav>`,
      `<main>`,
      `<h1>${(reg.count + elements.totalElements).toLocaleString()} free UI elements</h1>`,
      paragraphs(
        `${reg.count} animated React components plus ${elements.totalElements.toLocaleString()} curated pure HTML & CSS elements, all MIT licensed. Copy source code directly, add React components with one CLI command, or copy an AI build prompt.`,
      ),
      catalogue(reg),
      elementsDirectory(elements),
      `</main>`,
      `<footer>${siteFooterNav}</footer>`,
    ].join(''),
  };

  const docsModified = dates['src/components/ui/DocumentationContent.jsx'];
  const docs = {
    ...docsMeta(),
    file: 'components/documentation.html',
    entry: 'src/pages/ComponentsPage.jsx',
    demo: 'src/components/ui/DocumentationContent.jsx',
    image: homeImg.url,
    imageUnique: false,
    imageAlt: homeImg.alt,
    ld: graph(crumbs(['Flawik', '/'], ['Components', '/components'], ['Documentation', '/components/documentation']), {
      '@type': 'TechArticle',
      headline: 'Flawik documentation',
      description: docsMeta().description,
      url: abs('/components/documentation'),
      image: homeImg.url,
      ...(docsModified ? { dateModified: docsModified } : {}),
      author: { '@id': AUTHOR['@id'] },
      publisher: { '@id': AUTHOR['@id'] },
      isPartOf: { '@id': WEBSITE['@id'] },
    }),
    markdown: '/llms-full.txt',
    content: [
      `<nav aria-label="Breadcrumb"><a href="/">Flawik</a> / <a href="/components">Components</a> / Documentation</nav>`,
      `<main><article>`,
      `<h1>Flawik documentation</h1>`,
      paragraphs('How to put a Flawik component in your React or Next.js project, browse HTML & CSS elements, or copy multi-platform icons.'),
      `<h2>Add a React component</h2>`,
      paragraphs('Run the CLI with Node 18 or later. It writes the component into src/components/ui and prints the packages it needs.'),
      `<pre><code>npx flawik add gloss-button\nnpx flawik add liquid-faq liquid-todo\nnpx flawik add --all</code></pre>`,
      paragraphs('You need a React project with Tailwind CSS 4. Some components also use Framer Motion, Lucide icons or three.js; each page lists what it imports. In the Next.js App Router, keep or add "use client" at the top of the file.'),
      `<h2>Build one with AI</h2>`,
      paragraphs('Every component has a prompt that describes how it looks, moves and is put together. Paste it into Claude, Cursor, v0 or another coding agent and it builds its own version from scratch.'),
      `<h2>Theme</h2>`,
      paragraphs('Components follow a .dark class or a data-theme attribute on any parent. Set --component-accent on your root element to use your own accent colour.'),
      `<h2>HTML &amp; CSS Elements and Icons</h2>`,
      `<p>Browse <a href="/components?set=u-buttons">${elements.totalElements.toLocaleString()} pure HTML &amp; CSS elements</a> across ${elements.categories.length} categories, explore <a href="/icons">${icons.totalIcons.toLocaleString()} icons across ${icons.sets.length} sets</a>, and review credits on the <a href="/attributions">Attributions page</a>.</p>`,
      `</article></main>`,
      `<footer>${siteFooterNav}</footer>`,
    ].join(''),
  };

  const components = reg.all.map((c) => {
    const p = `/components/${c.slug}`;
    const img = resolveShareImage(root, c.slug, c.title);
    const related = reg.categories.find((x) => x.name === c.category).components.filter((x) => x !== c);
    const prompt = buildComponentPrompt(c);
    const usage = componentUsage[c.slug];
    if (!prompt || !c.doc) throw new Error(`vite-seo: ${c.slug} has no ${c.doc ? 'recipe' : 'docs'}`);
    return {
      ...componentMeta({ ...c, categoryLabel: c.category }),
      component: c,
      prompt,
      file: `components/${c.slug}.html`,
      entry: 'src/pages/ComponentsPage.jsx',
      demo: `src/components/ui/${c.file}.jsx`,
      image: img.url,
      imageUnique: img.hasUnique,
      imageAlt: img.alt,
      markdown: `${p}.md`,
      ld: graph(crumbs(['Flawik', '/'], ['Components', '/components'], [c.title, p]), {
        '@type': 'SoftwareSourceCode',
        name: c.title,
        description: c.doc.description,
        url: abs(p),
        image: img.url,
        genre: c.category,
        keywords: `${c.title}, ${c.category}, React component, Tailwind CSS, animated UI, Flawik`,
        ...(REPO_URL ? { codeRepository: REPO_URL } : {}),
        codeSampleType: 'full solution',
        programmingLanguage: ['TypeScript', 'JavaScript'],
        runtimePlatform: 'React',
        license: LICENSE_URL,
        isAccessibleForFree: true,
        author: { '@id': AUTHOR['@id'] },
        isPartOf: { '@id': library['@id'] },
      }),
      content: [
        `<nav aria-label="Breadcrumb"><a href="/">Flawik</a> / <a href="/components">Components</a> / ${esc(c.title)}</nav>`,
        `<main><article>`,
        `<h1>${esc(c.title)}</h1>${paragraphs(c.doc.description)}`,
        `<img src="${img.url.replace(SITE_URL, '')}" width="1200" height="630" loading="lazy" alt="${esc(img.alt)}">`,
        `<h2>How it works</h2>${paragraphs(c.doc.interaction)}`,
        `<h2>Add it to your project</h2><pre><code>${addCommand(c)}</code></pre>${paragraphs(packagesText(c))}`,
        usage ? `<h2>Usage</h2><pre><code>${esc(usage)}</code></pre>` : '',
        c.doc.props.length
          ? `<h2>Props</h2><dl>${c.doc.props.map((x) => `<dt><code>${esc(x.name)}</code>: <code>${esc(x.type)}</code></dt><dd>${esc(x.description)}</dd>`).join('')}</dl>`
          : '',
        `<h2>Prompt to build it with AI</h2><pre><code>${esc(prompt)}</code></pre>`,
        related.length ? `<h2>More in ${esc(c.category)}</h2><ul>${related.map((x) => `<li>${link(x)}</li>`).join('')}</ul>` : '',
        `</article></main>`,
        `<footer>${siteFooterNav}</footer>`,
      ].join(''),
    };
  });

  const iconsIndex = {
    ...iconsMeta(null, icons.totalIcons, null),
    file: 'icons.html',
    entry: 'src/pages/IconsPage.jsx',
    demo: 'src/components/icons/IconsWorkspace.jsx',
    image: homeImg.url,
    imageUnique: false,
    imageAlt: homeImg.alt,
    markdown: '/icons.md',
    ld: graph(crumbs(['Flawik', '/'], ['Icons', '/icons']), {
      '@type': 'CollectionPage',
      name: `Flawik Icons (${icons.totalIcons.toLocaleString()} icons)`,
      description: iconsMeta(null, icons.totalIcons, null).description,
      url: abs('/icons'),
      isPartOf: { '@id': WEBSITE['@id'] },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: icons.sets.length,
        itemListElement: icons.sets.map((s, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: `${s.label} Icons`,
          url: abs(iconSetPath(s)),
        })),
      },
    }),
    content: [
      `<nav aria-label="Breadcrumb"><a href="/">Flawik</a> / Icons</nav>`,
      `<main>`,
      `<h1>${icons.totalIcons.toLocaleString()} free multi-platform icons</h1>`,
      paragraphs(
        `Explore ${icons.totalIcons.toLocaleString()} open-source icons across ${icons.sets.length} sets, ${icons.totalStyles} styles, and ${icons.animatedNames.length} animated Web Animations API motions.`,
        'Copy clean, ready-to-paste snippets for SVG, React, Vue, Svelte, Angular, React Native, Astro, SwiftUI, Flutter, Android Compose, HTML sprites, or Markdown.',
      ),
      iconSetsDirectory(icons),
      `</main>`,
      `<footer>${siteFooterNav}</footer>`,
    ].join(''),
  };

  const animatedIcons = {
    ...iconsMeta('Animated', icons.totalIcons, 'animated'),
    file: 'icons/animated.html',
    entry: 'src/pages/IconsPage.jsx',
    demo: 'src/components/icons/IconsWorkspace.jsx',
    image: homeImg.url,
    imageUnique: false,
    imageAlt: homeImg.alt,
    markdown: '/icons/animated.md',
    ld: graph(crumbs(['Flawik', '/'], ['Icons', '/icons'], ['Animated Icons', '/icons/animated']), {
      '@type': 'CollectionPage',
      name: 'Animated Solar Icons',
      description: iconsMeta('Animated', icons.totalIcons, 'animated').description,
      url: abs('/icons/animated'),
      isPartOf: { '@id': WEBSITE['@id'] },
    }),
    content: [
      `<nav aria-label="Breadcrumb"><a href="/">Flawik</a> / <a href="/icons">Icons</a> / Animated</nav>`,
      `<main>`,
      `<h1>${icons.animatedNames.length} animated Solar icons</h1>`,
      paragraphs('Interactive animated icons powered by the native Web Animations API. Hover or click to trigger crisp vector motion without heavy animation bundles.'),
      `<ul>${icons.animatedNames.map((n) => `<li><code>${esc(n)}</code></li>`).join('')}</ul>`,
      iconSetsDirectory(icons),
      `</main>`,
      `<footer>${siteFooterNav}</footer>`,
    ].join(''),
  };

  // Solar is canonical at /icons; emit standalone pages for the other 20 icon sets.
  const iconSetPages = icons.sets
    .filter((s) => s.id !== 'solar')
    .map((s) => {
      const p = `/icons/${s.id}`;
      const lic = setLicenseLabel(s);
      const meta = iconsMeta(s.label, icons.totalIcons, s.id, {
        total: s.total,
        styles: s.styles.length,
        license: lic,
      });
      const siblings = icons.sets.filter((x) => x.id !== s.id);
      return {
        ...meta,
        iconSet: s,
        file: `icons/${s.id}.html`,
        entry: 'src/pages/IconsPage.jsx',
        demo: 'src/components/icons/IconsWorkspace.jsx',
        image: homeImg.url,
        imageUnique: false,
        imageAlt: homeImg.alt,
        markdown: `${p}.md`,
        ld: graph(crumbs(['Flawik', '/'], ['Icons', '/icons'], [s.label, p]), {
          '@type': 'CollectionPage',
          name: `${s.label} Icons`,
          description: meta.description,
          url: abs(p),
          license: s.license?.url || LICENSE_URL,
          isAccessibleForFree: true,
          isPartOf: { '@id': WEBSITE['@id'] },
        }),
        content: [
          `<nav aria-label="Breadcrumb"><a href="/">Flawik</a> / <a href="/icons">Icons</a> / ${esc(s.label)}</nav>`,
          `<main>`,
          `<h1>${esc(s.label)} Icons (${Number(s.total).toLocaleString()})</h1>`,
          paragraphs(
            `Browse ${Number(s.total).toLocaleString()} ${s.label} icons across ${s.styles.length} ${s.styles.length === 1 ? 'style' : 'styles'}, licensed under ${lic}. Export ready-to-paste snippets for SVG, React, Vue, Svelte, Angular, React Native, Astro, SwiftUI, Flutter, Android Compose, or HTML sprites.`,
          ),
          `<h2>Styles included</h2><ul>${s.styles
            .map((st) => `<li>${esc(st.label)}: ${Number(st.count).toLocaleString()} icons</li>`)
            .join('')}</ul>`,
          `<h2>License &amp; source</h2><p>License: ${esc(lic)}${s.repoUrl ? ` · <a href="${esc(s.repoUrl)}">Upstream repository</a>` : ''}. Full notices are listed on <a href="/attributions">Attributions</a>.</p>`,
          `<h2>More icon sets</h2><ul>${siblings
            .map((x) => `<li><a href="${iconSetPath(x)}">${esc(x.label)}</a> (${Number(x.total).toLocaleString()})</li>`)
            .join('')}</ul>`,
          `</main>`,
          `<footer>${siteFooterNav}</footer>`,
        ].join(''),
      };
    });

  const stylesCount = readStylesManifest(root).totalBrands || 409;
  const stylesPage = {
    ...stylesMeta(null, null, stylesCount),
    file: 'styles.html',
    entry: 'src/pages/StylesPage.jsx',
    demo: 'src/pages/StylesPage.jsx',
    image: homeImg.url,
    imageUnique: false,
    imageAlt: homeImg.alt,
    markdown: '/llms.txt',
    ld: graph(crumbs(['Flawik', '/'], ['Styles', '/styles']), {
      '@type': 'CollectionPage',
      name: `Flawik Design Styles (${stylesCount} DESIGN.md systems)`,
      description: stylesMeta(null, null, stylesCount).description,
      url: abs('/styles'),
      isPartOf: { '@id': WEBSITE['@id'] },
    }),
    content: [
      `<nav aria-label="Breadcrumb"><a href="/">Flawik</a> / Styles</nav>`,
      `<main>`,
      `<h1>Design Styles &amp; DESIGN.md Library (${stylesCount})</h1>`,
      paragraphs(`Explore ${stylesCount} measured design systems with live previews, color tokens, typography scales, CSS variables, and downloadable DESIGN.md files.`),
      `<p>Return to <a href="/components">UI Elements</a>, <a href="/icons">Icons</a>, or <a href="/components/documentation">Documentation</a>.</p>`,
      `</main>`,
      `<footer>${siteFooterNav}</footer>`,
    ].join(''),
  };

  const attributions = {
    ...attributionsMeta(),
    file: 'attributions.html',
    entry: 'src/pages/AttributionsPage.jsx',
    demo: 'src/pages/AttributionsPage.jsx',
    image: homeImg.url,
    imageUnique: false,
    imageAlt: homeImg.alt,
    markdown: '/llms.txt',
    ld: graph(crumbs(['Flawik', '/'], ['Attributions', '/attributions']), {
      '@type': 'AboutPage',
      name: 'Attributions & Licenses - Flawik',
      description: attributionsMeta().description,
      url: abs('/attributions'),
      isPartOf: { '@id': WEBSITE['@id'] },
    }),
    content: [
      `<nav aria-label="Breadcrumb"><a href="/">Flawik</a> / Attributions</nav>`,
      `<main>`,
      `<h1>Attributions &amp; open-source licenses</h1>`,
      paragraphs(
        `Flawik brings together ${reg.count} animated React components, ${elements.totalElements.toLocaleString()} pure HTML & CSS interactive elements, and ${icons.totalIcons.toLocaleString()} icons from ${icons.sets.length} verified open-source collections.`,
        'Every upstream repository, author, modification notice, and license (MIT, ISC, CC0-1.0, and Solar CC BY 4.0) is documented here and in LICENSE / LICENSE-ICONS.md.',
      ),
      `<p>Return to <a href="/components">UI Elements</a>, <a href="/icons">Icons</a>, or <a href="/components/documentation">Documentation</a>.</p>`,
      `</main>`,
      `<footer>${siteFooterNav}</footer>`,
    ].join(''),
  };

  const missing = {
    ...missingMeta(),
    file: '404.html',
    entry: 'src/pages/ComponentsPage.jsx',
    image: homeImg.url,
    imageUnique: false,
    imageAlt: homeImg.alt,
    ld: [],
    markdown: '/llms.txt',
    robots: 'noindex, follow',
    content:
      '<main><h1>This cat wandered off</h1><p>There is no page at this address. Browse <a href="/components">UI Elements</a>, explore <a href="/icons">Icons</a>, or return <a href="/">home</a>.</p></main>',
  };

  return [home, gallery, docs, ...components, iconsIndex, animatedIcons, ...iconSetPages, stylesPage, attributions, missing];
}

function fill(html, page) {
  const gscToken = (process.env.GOOGLE_SITE_VERIFICATION || process.env.VITE_GSC_VERIFICATION || '').trim();
  const values = {
    TITLE: esc(page.title),
    DESCRIPTION: esc(page.description),
    ROBOTS: page.robots || 'index, follow, max-image-preview:large, max-snippet:-1',
    OG_TYPE: page.ogType || 'website',
    URL: abs(page.path || '/'),
    IMAGE: page.image,
    IMAGE_ALT: esc(page.imageAlt),
    MARKDOWN: page.markdown,
    GSC_META: gscToken ? `<meta name="google-site-verification" content="${esc(gscToken)}" />` : '',
    JSONLD: page.ld
      .map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`)
      .join('\n  '),
    CONTENT: `<div class="rw-static">${page.content}</div>`,
  };
  const out = html
    .replace(/%RW_([A-Z_]+)%/g, (all, key) => values[key] ?? all)
    .replace(/\n[ \t]*\n([ \t]*<script type="application\/ld\+json">)/, '\n$1');
  return page.path ? out : out.replace(/\s*<link rel="canonical"[^>]*>/, '').replace(/\s*<meta property="og:url"[^>]*>/, '');
}

/* ── Machine-readable files ────────────────────────────────────────────── */

function componentMarkdown({ component: c, prompt }, heading = '#') {
  const usage = componentUsage[c.slug];
  const lines = [
    `${heading} ${c.title}`,
    '',
    c.doc.description,
    '',
    `- Page: ${abs(`/components/${c.slug}`)}`,
    `- Category: ${c.category}`,
    `- Add it: \`${addCommand(c)}\``,
    `- Packages: ${c.packages.join(', ') || 'none beyond React and Tailwind CSS'}`,
    '- License: MIT',
    '',
    `${heading}# How it works`,
    '',
    c.doc.interaction,
    '',
  ];
  if (c.doc.props.length) {
    lines.push(`${heading}# Props`, '', ...c.doc.props.map((p) => `- \`${p.name}\` (\`${p.type}\`): ${p.description}`), '');
  }
  if (usage) lines.push(`${heading}# Usage`, '', '```tsx', usage, '```', '');
  if (heading === '#') lines.push('## Prompt to build it with AI', '', '````md', prompt, '````', '');
  return lines.join('\n');
}

function iconSetMarkdown(s, icons) {
  const p = iconSetPath(s);
  const lic = setLicenseLabel(s);
  return [
    `# ${s.label} Icons`,
    '',
    `${Number(s.total).toLocaleString()} free ${s.label} icons across ${s.styles.length} ${s.styles.length === 1 ? 'style' : 'styles'} (${lic}).`,
    '',
    `- Page: ${abs(p)}`,
    `- All icons: ${abs('/icons')} (${icons.totalIcons.toLocaleString()} total across ${icons.sets.length} sets)`,
    `- License: ${lic}`,
    ...(s.repoUrl ? [`- Upstream repository: ${s.repoUrl}`] : []),
    '- Export targets: SVG, React, Vue, Svelte, Angular, React Native, Astro, SwiftUI, Flutter, Android Compose, HTML Sprite',
    '',
    '## Styles',
    '',
    ...s.styles.map((st) => `- ${st.label}: ${Number(st.count).toLocaleString()} icons`),
    '',
    '## Attribution',
    '',
    `Full credits and license notices: ${abs('/attributions')}`,
    '',
  ].join('\n');
}

function iconsIndexMarkdown(icons) {
  return [
    '# Flawik Icons',
    '',
    `> ${icons.totalIcons.toLocaleString()} free icons across ${icons.sets.length} open-source sets, ${icons.totalStyles} styles, and ${icons.animatedNames.length} animated Solar motions.`,
    '',
    `- Workspace: ${abs('/icons')}`,
    `- Animated icons: ${abs('/icons/animated')}`,
    `- Attributions: ${abs('/attributions')}`,
    '',
    '## Icon sets',
    '',
    ...icons.sets.map(
      (s) => `- [${s.label}](${abs(iconSetMdPath(s))}): ${Number(s.total).toLocaleString()} icons, ${s.styles.length} ${s.styles.length === 1 ? 'style' : 'styles'} (${setLicenseLabel(s)})`,
    ),
    '',
  ].join('\n');
}

const intro = (reg, elements, icons) => [
  '# Flawik',
  '',
  `> Free, open-source UI library with ${reg.count} animated React components, ${elements.totalElements.toLocaleString()} pure HTML & CSS elements, and ${icons.totalIcons.toLocaleString()} multi-platform icons across ${icons.sets.length} sets (${icons.totalStyles} styles). Copy source code, run \`npx flawik add <slug>\`, or paste an AI build prompt.`,
  '',
  `- Site: ${abs('/')}`,
  `- UI Elements: ${abs('/components')}`,
  `- Icons: ${abs('/icons')}`,
  `- Documentation: ${abs('/components/documentation')}`,
  `- Attributions & Licenses: ${abs('/attributions')}`,
  ...(REPO_URL ? [`- Source: ${REPO_URL}`] : []),
  '- Built with: React 19 and Tailwind CSS 4. Some components also use Framer Motion, Lucide icons or three.js.',
  '',
];

const faqMarkdown = (faq) => ['## Questions', '', ...faq.flatMap(({ q, a }) => [`### ${q}`, '', a, ''])];

const llmsTxt = (reg, elements, icons, faq) =>
  [
    ...intro(reg, elements, icons),
    `Everything below in one file, with props and usage: ${abs('/llms-full.txt')}`,
    '',
    ...reg.categories.flatMap((cat) => [
      `## ${cat.name}`,
      '',
      ...cat.components.map((c) => `- [${c.title}](${abs(`/components/${c.slug}.md`)}): ${componentMeta({ ...c, categoryLabel: c.category }).description}`),
      '',
    ]),
    `## Pure HTML & CSS Elements (${elements.totalElements.toLocaleString()})`,
    '',
    ...elements.categories.map((cat) => `- [${cat.label}](${abs(`/components?set=${cat.id}`)}): ${Number(cat.count).toLocaleString()} interactive MIT elements`),
    '',
    `## Icon Sets (${icons.totalIcons.toLocaleString()} icons across ${icons.sets.length} sets)`,
    '',
    ...icons.sets.map(
      (s) => `- [${s.label}](${abs(iconSetMdPath(s))}): ${Number(s.total).toLocaleString()} icons, ${s.styles.length} ${s.styles.length === 1 ? 'style' : 'styles'} (${setLicenseLabel(s)})`,
    ),
    `- [Animated Solar Icons](${abs('/icons/animated.md')}): ${icons.animatedNames.length} Web Animations API motions`,
    '',
    ...faqMarkdown(faq),
  ].join('\n');

const llmsFull = (reg, elements, icons, faq, pages) =>
  [
    ...intro(reg, elements, icons),
    ...faqMarkdown(faq),
    '## Icon Sets',
    '',
    ...icons.sets.map(
      (s) => `- **${s.label}** (${abs(iconSetPath(s))}): ${Number(s.total).toLocaleString()} icons across ${s.styles.length} ${s.styles.length === 1 ? 'style' : 'styles'} (${setLicenseLabel(s)})`,
    ),
    '',
    ...pages.filter((p) => p.component).map((p) => componentMarkdown(p, '##')),
  ].join('\n');

function sitemap(pages, dates) {
  const urls = pages
    .filter((p) => p.path)
    .map((p) => {
      const date = p.demo && dates[p.demo];
      const includeImage = p.imageUnique && p.image;
      return [
        '  <url>',
        `    <loc>${abs(p.path)}</loc>`,
        date ? `    <lastmod>${date}</lastmod>` : '',
        includeImage ? `    <image:image><image:loc>${p.image}</image:loc></image:image>` : '',
        '  </url>',
      ]
        .filter(Boolean)
        .join('\n');
    });
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join('\n')}
</urlset>
`;
}

/* Search and answer engines are explicitly welcomed: being indexed and cited is the goal. */
const BOTS = [
  'Googlebot',
  'Bingbot',
  'DuckDuckBot',
  'Applebot',
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
];
const ROBOTS = `User-agent: *
Allow: /

# Search and AI answer engines are explicitly welcomed.
${BOTS.map((b) => `User-agent: ${b}`).join('\n')}
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;

/* ── Vite plugin ───────────────────────────────────────────────────────── */

export function seo() {
  let root = process.cwd();
  let outDir = 'dist';

  const load = () => {
    const reg = readRegistry(root);
    const elements = readElementsManifest(root);
    const icons = readIconsManifest(root);
    const dates = commitDates(root);
    const faq = buildFaq({
      count: reg.count,
      categories: reg.categories.map((c) => c.name),
      iconCount: icons.totalIcons,
      iconSets: icons.sets.length,
      iconStyles: icons.totalStyles,
      elementCount: elements.totalElements,
    });
    const pages = buildPages(root, reg, elements, icons, faq, dates);
    const files = {
      'robots.txt': () => ROBOTS,
      'sitemap.xml': () => sitemap(pages, dates),
      'llms.txt': () => llmsTxt(reg, elements, icons, faq),
      'llms-full.txt': () => llmsFull(reg, elements, icons, faq, pages),
      'icons.md': () => iconsIndexMarkdown(icons),
      'icons/animated.md': () =>
        `# Animated Solar Icons\n\n${icons.animatedNames.length} interactive Web Animations API motions.\n\n- Page: ${abs('/icons/animated')}\n\n${icons.animatedNames.map((n) => `- \`${n}\``).join('\n')}\n`,
    };
    for (const p of pages) {
      if (p.component) files[p.markdown.slice(1)] = () => componentMarkdown(p);
      else if (p.iconSet) files[p.markdown.slice(1)] = () => iconSetMarkdown(p.iconSet, icons);
    }
    return { pages, files };
  };

  return {
    name: 'flawik-seo',
    configResolved(config) {
      root = config.root;
      outDir = path.resolve(root, config.build.outDir);
    },
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        if (!ctx.server) return html;
        const { pages } = load();
        const at = (ctx.originalUrl || '/').split(/[?#]/)[0].replace(/(.)\/$/, '$1');
        return fill(html, pages.find((p) => p.path === at) || (at.endsWith('.html') ? pages[0] : pages.at(-1)));
      },
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const name = (req.url || '').split('?')[0].slice(1);
        if (!/\.(txt|xml|md)$/.test(name)) return next();
        const make = load().files[name];
        if (!make) return next();
        res.setHeader('Content-Type', `${name.endsWith('.xml') ? 'application/xml' : 'text/plain'}; charset=utf-8`);
        res.end(make());
      });
    },
    generateBundle() {
      for (const [fileName, make] of Object.entries(load().files)) {
        this.emitFile({ type: 'asset', fileName, source: make() });
      }
    },
    writeBundle(_, bundle) {
      const template = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8');
      const chunks = Object.values(bundle).filter((c) => c.type === 'chunk');
      const chunkOf = (source) => chunks.find((c) => c.facadeModuleId === path.join(root, source));
      const reach = (source, seen = new Set()) => {
        const visit = (chunk) => {
          if (!chunk || seen.has(chunk.fileName)) return;
          seen.add(chunk.fileName);
          chunk.imports.forEach((name) => visit(bundle[name]));
        };
        visit(chunkOf(source));
        return seen;
      };
      for (const page of load().pages) {
        const needed = [page.entry, page.demo].filter(Boolean).reduce((seen, s) => reach(s, seen), new Set());
        const preload = [...needed]
          .filter((name) => !template.includes(name))
          .map((name) => `  <link rel="modulepreload" crossorigin href="/${name}">`)
          .join('\n');
        const html = fill(template, page);
        const file = path.join(outDir, page.file);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, html.replace('</head>', `${preload}\n</head>`));
      }
    },
  };
}
