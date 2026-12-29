#!/usr/bin/env node
/**
 * Generates Flawik's `/styles` Design Styles & DESIGN.md library from
 * `vendor-sources/prompts/Josephbadigar__design-md` (CC BY 4.0, credit: Sitepeel / sitepeel.dev).
 *
 * Output:
 *   public/styles-data/manifest.json        — compact metadata for all 409 brands
 *   public/styles-data/brands/<host>.json   — lazy-loaded tokens, CSS vars & raw DESIGN.md
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'vendor-sources', 'prompts', 'Josephbadigar__design-md');
const OUT_DIR = path.join(ROOT, 'public', 'styles-data');
const BRANDS_DIR = path.join(OUT_DIR, 'brands');

function stripQuotes(s) {
  const t = String(s || '').trim();
  if ((t.startsWith('"') && t.endsWith('"')) || (t.startsWith("'") && t.endsWith("'"))) {
    return t.slice(1, -1);
  }
  return t;
}

/**
 * Minimal deterministic parser for the YAML frontmatter structure used in
 * Sitepeel's DESIGN.md files (top-level scalars, 1-level maps, 2-level maps).
 */
function parseFrontmatter(md) {
  const match = md.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) return { meta: {}, body: md.trim() };
  const rawYaml = match[1];
  const body = md.slice(match[0].length).trim();
  const lines = rawYaml.split(/\r?\n/);

  const meta = {};
  let section = null;
  let subSection = null;

  for (const line of lines) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    const indent = line.match(/^ */)[0].length;
    const kv = line.trim().match(/^([^:]+):(?:\s*(.*))?$/);
    if (!kv) continue;
    const key = kv[1].trim();
    const val = kv[2] !== undefined ? stripQuotes(kv[2]) : '';

    if (indent === 0) {
      if (val === '') {
        meta[key] = {};
        section = key;
        subSection = null;
      } else {
        meta[key] = val;
        section = null;
        subSection = null;
      }
    } else if (indent === 2 && section && typeof meta[section] === 'object') {
      if (val === '') {
        meta[section][key] = {};
        subSection = key;
      } else {
        meta[section][key] = val;
        subSection = null;
      }
    } else if (indent >= 4 && section && subSection && typeof meta[section][subSection] === 'object') {
      meta[section][subSection][key] = val;
    }
  }

  return { meta, body };
}

function resolveRef(val, colors) {
  if (!val || typeof val !== 'string') return '';
  const m = val.match(/^\{colors\.([^}]+)\}$/);
  if (m && colors[m[1]]) return colors[m[1]];
  return val;
}

function isValidCssColor(c) {
  return typeof c === 'string' && /^#[0-9a-fA-F]{3,8}$/.test(c.trim());
}

function buildCssVars(brand) {
  const lines = [':root {'];
  for (const [k, v] of Object.entries(brand.colors || {})) {
    if (v) lines.push(`  --color-${k}: ${v};`);
  }
  for (const [k, v] of Object.entries(brand.rounded || {})) {
    if (v) lines.push(`  --radius-${k}: ${v};`);
  }
  for (const [k, v] of Object.entries(brand.spacing || {})) {
    if (v) lines.push(`  --space-${k}: ${v};`);
  }
  const primaryFont = brand.fonts?.[0];
  if (primaryFont) {
    lines.push(`  --font-sans: "${primaryFont}", system-ui, -apple-system, sans-serif;`);
  }
  lines.push('}');
  return lines.join('\n');
}

function main() {
  const started = performance.now();
  const idxPath = path.join(SRC, 'index.json');
  if (!fs.existsSync(idxPath)) {
    console.error(`Missing ${idxPath}`);
    process.exit(1);
  }
  const idx = JSON.parse(fs.readFileSync(idxPath, 'utf8'));
  fs.rmSync(OUT_DIR, { recursive: true, force: true });
  fs.mkdirSync(BRANDS_DIR, { recursive: true });

  const brands = [];
  let totalBytes = 0;

  for (const entry of idx.brands) {
    const mdPath = path.join(SRC, 'design-md', entry.host, 'DESIGN.md');
    if (!fs.existsSync(mdPath)) continue;
    const rawMd = fs.readFileSync(mdPath, 'utf8');
    const { meta, body } = parseFrontmatter(rawMd);

    const colors = meta.colors && typeof meta.colors === 'object' ? meta.colors : {};
    const rounded = meta.rounded && typeof meta.rounded === 'object' ? meta.rounded : {};
    const spacing = meta.spacing && typeof meta.spacing === 'object' ? meta.spacing : {};
    const typography = meta.typography && typeof meta.typography === 'object' ? meta.typography : {};
    const rawComponents = meta.components && typeof meta.components === 'object' ? meta.components : {};

    // Resolve `{colors.*}` references in component tokens
    const components = {};
    for (const [cName, cObj] of Object.entries(rawComponents)) {
      if (!cObj || typeof cObj !== 'object') continue;
      const resolved = {};
      for (const [ck, cv] of Object.entries(cObj)) {
        resolved[ck] = resolveRef(cv, colors);
      }
      components[cName] = resolved;
    }

    const theme = entry.theme === 'dark' ? 'dark' : 'light';
    const preview = {
      bg: isValidCssColor(colors.background) ? colors.background : entry.colors?.[0] || (theme === 'dark' ? '#111111' : '#FFFFFF'),
      surface: isValidCssColor(colors.surface) ? colors.surface : colors['surface-container-low'] || (theme === 'dark' ? '#1A1A1A' : '#F5F5F5'),
      text: isValidCssColor(colors['on-surface'] || colors['on-background']) ? (colors['on-surface'] || colors['on-background']) : (theme === 'dark' ? '#FAFAFA' : '#111111'),
      muted: isValidCssColor(colors['on-surface-variant'] || colors['on-surface-muted']) ? (colors['on-surface-variant'] || colors['on-surface-muted']) : (theme === 'dark' ? '#A3A3A3' : '#525252'),
      border: isValidCssColor(colors.outline) ? colors.outline : (theme === 'dark' ? '#2A2A2A' : '#E5E5E5'),
      accent: isValidCssColor(colors.primary) ? colors.primary : (entry.accent || (theme === 'dark' ? '#FFFFFF' : '#111111')),
      onAccent: isValidCssColor(colors['on-primary']) ? colors['on-primary'] : '#FFFFFF',
      radius: rounded.md || rounded.sm || '8px',
    };

    const fileSlug = entry.host.replace(/[^a-z0-9.-]/gi, '_');
    const summary = {
      name: entry.name,
      host: entry.host,
      file: `brands/${fileSlug}.json`,
      category: entry.category,
      theme,
      description: meta.description || `${entry.name} design system measured from ${entry.host}.`,
      fonts: Array.isArray(entry.fonts) ? entry.fonts : [],
      swatches: (Array.isArray(entry.colors) ? entry.colors : []).filter(isValidCssColor).slice(0, 6),
      screenshot: entry.screenshot || `https://sitepeel.dev/design-md/${entry.host}/screenshot.jpg`,
      preview,
      colorCount: Object.keys(colors).length,
      typeCount: Object.keys(typography).length,
      sitepeel: entry.sitepeel || `https://sitepeel.dev/design-md/${entry.host}/`,
      rawUrl: entry.raw || `https://raw.githubusercontent.com/Josephbadigar/design-md/main/design-md/${entry.host}/DESIGN.md`,
    };
    brands.push(summary);

    const detail = {
      ...summary,
      colors,
      typography,
      rounded,
      spacing,
      components,
      cssVars: buildCssVars({ colors, rounded, spacing, fonts: summary.fonts }),
      markdown: rawMd,
      rulesMarkdown: body,
      credit: 'Sitepeel (sitepeel.dev)',
      license: 'CC-BY-4.0',
      repoUrl: 'https://github.com/Josephbadigar/design-md',
    };

    const json = JSON.stringify(detail);
    fs.writeFileSync(path.join(BRANDS_DIR, `${fileSlug}.json`), json, 'utf8');
    totalBytes += Buffer.byteLength(json, 'utf8');
  }

  const FEATURED_ORDER = [
    'stripe.com', 'linear.app', 'vercel.com', 'apple.com', 'anthropic.com',
    'notion.com', 'figma.com', 'cursor.com', 'supabase.com', 'raycast.com',
    'openai.com', 'framer.com', 'claude.com', 'airbnb.com', 'perplexity.ai',
    'runwayml.com', 'replit.com', 'elevenlabs.io', 'v0.app', 'resend.com',
    'mintlify.com', 'clerk.com', 'posthog.com', 'ramp.com', 'mercury.com',
    'cal.com', 'dub.co', 'arc.net', 'loom.com', 'polar.sh', 'neon.tech',
    'mistral.ai', 'higgsfield.ai', 'spotify.com', 'shopify.com', 'slack.com',
  ];
  const featRank = new Map(FEATURED_ORDER.map((h, i) => [h, i]));
  brands.sort((a, b) => {
    const ra = featRank.has(a.host) ? featRank.get(a.host) : 9999;
    const rb = featRank.has(b.host) ? featRank.get(b.host) : 9999;
    if (ra !== rb) return ra - rb;
    return a.name.localeCompare(b.name);
  });

  const manifest = {
    generatedAt: new Date().toISOString(),
    name: 'Design Styles & DESIGN.md',
    credit: 'Sitepeel (sitepeel.dev)',
    creditUrl: 'https://sitepeel.dev',
    repoUrl: 'https://github.com/Josephbadigar/design-md',
    license: 'CC-BY-4.0',
    totalBrands: brands.length,
    categories: idx.categories || [],
    brands,
  };
  const mJson = JSON.stringify(manifest);
  fs.writeFileSync(path.join(OUT_DIR, 'manifest.json'), mJson, 'utf8');

  console.log(
    `Generated ${brands.length} style guides (manifest ${(Buffer.byteLength(mJson, 'utf8') / 1024).toFixed(0)} KB, details ${(totalBytes / 1048576).toFixed(2)} MB) in ${Math.round(performance.now() - started)}ms.`
  );
}

main();
