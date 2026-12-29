#!/usr/bin/env node
/**
 * Extracts all verified pure-permissive icon sets staged in `vendor-sources/icons/`
 * and `vendor-sources/swarm-icons/` into `public/icons-data/` shards and merges them
 * into `public/icons-data/manifest.json`.
 *
 * Sets from vendor-sources/icons/:
 *   - Lucide          (ISC)      lucide-icons/lucide
 *   - Heroicons       (MIT)      tailwindlabs/heroicons
 *   - Tabler Icons    (MIT)      tabler/tabler-icons
 *   - Phosphor Icons  (MIT)      phosphor-icons/core
 *   - Hugeicons       (MIT)      hugeicons/hugeicons
 *   - SVGL Brands     (MIT)      pheralb/svgl
 *   - Simple Icons    (CC0-1.0)  simple-icons/simple-icons
 *
 * Sets from vendor-sources/swarm-icons/ (all verified pure MIT; css.gg excluded):
 *   - Feather         (MIT)      feathericons/feather
 *   - Bootstrap Icons (MIT)      twbs/icons
 *   - Octicons        (MIT)      primer/octicons
 *   - Iconoir         (MIT)      iconoir-icons/iconoir
 *   - Ionicons        (MIT)      ionic-team/ionicons
 *   - Eva Icons       (MIT)      akveo/eva-icons
 *   - Akar Icons      (MIT)      arturo-wibawa/akar-icons
 *   - Majesticons     (MIT)      halfmage/majesticons
 *   - Radix Icons     (MIT)      radix-ui/icons
 *   - Flag Icons      (MIT)      lipis/flag-icons
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const VENDOR = path.join(ROOT, 'vendor-sources', 'icons');
const SWARM_VENDOR = path.join(ROOT, 'vendor-sources', 'swarm-icons');
const OUT_DIR = path.join(ROOT, 'public', 'icons-data');
const MANIFEST_PATH = path.join(OUT_DIR, 'manifest.json');

const CORE_SET_IDS = new Set(['solar', 'pixelarticons', 'withicons-sticker', 'vadivam']);

function readSvgParts(raw) {
  const cleaned = raw.replace(/<!--[\s\S]*?-->/g, '').trim();
  const openMatch = cleaned.match(/<svg\b([^>]*)>([\s\S]*?)<\/svg>/i);
  if (!openMatch) return null;
  const attrs = openMatch[1];
  const inner = openMatch[2].replace(/<title[^>]*>[\s\S]*?<\/title>/gi, '').trim();
  const vbMatch = attrs.match(/viewBox=["']([^"']+)["']/i);
  const viewBox = vbMatch ? vbMatch[1].trim() : '0 0 24 24';
  return { attrs, inner, viewBox };
}

function replaceDarkColorsWithCurrent(svgBody) {
  return svgBody
    .replace(/\b(stroke|fill)=["']#(?!fff(?:fff)?\b|none\b)[0-9a-f]{3,6}["']/gi, '$1="currentColor"')
    .replace(/\b(stroke|fill)=["']black["']/gi, '$1="currentColor"');
}

function prefixIds(svgBody, prefix) {
  const ids = new Set();
  const idRe = /\bid=["']([^"']+)["']/g;
  let m;
  while ((m = idRe.exec(svgBody)) !== null) ids.add(m[1]);
  if (ids.size === 0) return svgBody;
  let out = svgBody;
  for (const id of ids) {
    const safe = `${prefix}-${id}`;
    const esc = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    out = out
      .replace(new RegExp(`\\bid=(["'])${esc}\\1`, 'g'), `id=$1${safe}$1`)
      .replace(new RegExp(`url\\(#${esc}\\)`, 'g'), `url(#${safe})`)
      .replace(new RegExp(`(xlink:)?href=(["'])#${esc}\\2`, 'g'), `$1href=$2#${safe}$2`);
  }
  return out;
}

function titleCase(str) {
  return String(str || 'General')
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();
}

function safeReadJson(p) {
  try {
    return JSON.parse(fs.readFileSync(p, 'utf8'));
  } catch {
    return null;
  }
}

function writeShard(file, items) {
  const json = JSON.stringify(items);
  fs.writeFileSync(path.join(OUT_DIR, file), json, 'utf8');
  return Buffer.byteLength(json, 'utf8');
}

function buildCategories(items) {
  const counts = new Map();
  for (const it of items) {
    const cat = it[2] || 'General';
    counts.set(cat, (counts.get(cat) || 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([name, count]) => ({ name, count }));
}

function extractLucide() {
  const dir = path.join(VENDOR, 'lucide-icons__lucide', 'icons');
  if (!fs.existsSync(dir)) return null;
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.svg')).sort();
  const rows = [];
  for (const f of files) {
    const base = f.slice(0, -4);
    const parts = readSvgParts(fs.readFileSync(path.join(dir, f), 'utf8'));
    if (!parts) continue;
    const meta = safeReadJson(path.join(dir, `${base}.json`));
    const cat = meta?.categories?.[0] ? titleCase(meta.categories[0]) : 'General';
    const aliases = Array.isArray(meta?.tags) ? meta.tags.slice(0, 12) : [];
    const body = `<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${parts.inner}</g>`;
    rows.push([base, base, cat, aliases, body]);
  }
  const file = 'lucide-outline.json';
  const bytes = writeShard(file, rows);
  return {
    bytes,
    entry: {
      id: 'lucide',
      label: 'Lucide',
      subpath: 'lucide',
      prefix: 'lucide',
      npmPackage: 'lucide-react',
      repoUrl: 'https://github.com/lucide-icons/lucide',
      version: 'latest',
      viewBox: '0 0 24 24',
      defaultStrokeWidth: 2,
      multicolor: false,
      modified: false,
      license: { title: 'ISC', url: 'https://github.com/lucide-icons/lucide/blob/main/LICENSE' },
      total: rows.length,
      animatedCount: 0,
      styles: [{ id: 'outline', label: 'Outline', suffix: '', stroked: true, viewBox: '0 0 24 24', count: rows.length, file }],
      categories: buildCategories(rows),
    },
  };
}

function extractHeroicons() {
  const root = path.join(VENDOR, 'tailwindlabs__heroicons', 'src');
  if (!fs.existsSync(root)) return null;
  const defs = [
    { id: 'outline', label: 'Outline (24)', dir: '24/outline', stroked: true, viewBox: '0 0 24 24' },
    { id: 'solid', label: 'Solid (24)', dir: '24/solid', stroked: false, viewBox: '0 0 24 24' },
    { id: 'mini', label: 'Mini (20)', dir: '20/solid', stroked: false, viewBox: '0 0 20 20' },
    { id: 'micro', label: 'Micro (16)', dir: '16/solid', stroked: false, viewBox: '0 0 16 16' },
  ];
  let totalBytes = 0;
  let totalIcons = 0;
  const styles = [];
  const catRows = [];
  for (const d of defs) {
    const dir = path.join(root, d.dir);
    if (!fs.existsSync(dir)) continue;
    const files = fs.readdirSync(dir).filter((f) => f.endsWith('.svg')).sort();
    const rows = [];
    for (const f of files) {
      const base = f.slice(0, -4);
      const parts = readSvgParts(fs.readFileSync(path.join(dir, f), 'utf8'));
      if (!parts) continue;
      const body = replaceDarkColorsWithCurrent(parts.inner);
      const row = d.viewBox === '0 0 24 24'
        ? [`${base}-${d.id}`, base, 'Interface', [], body]
        : [`${base}-${d.id}`, base, 'Interface', [], body, d.viewBox];
      rows.push(row);
    }
    const file = `heroicons-${d.id}.json`;
    totalBytes += writeShard(file, rows);
    totalIcons += rows.length;
    if (d.id === 'outline') catRows.push(...rows);
    styles.push({ id: d.id, label: d.label, suffix: d.id, stroked: d.stroked, viewBox: d.viewBox, count: rows.length, file });
  }
  return {
    bytes: totalBytes,
    entry: {
      id: 'heroicons',
      label: 'Heroicons',
      subpath: 'heroicons',
      prefix: 'heroicon',
      npmPackage: '@heroicons/react',
      repoUrl: 'https://github.com/tailwindlabs/heroicons',
      version: 'latest',
      viewBox: '0 0 24 24',
      defaultStrokeWidth: 1.5,
      multicolor: false,
      modified: false,
      license: { title: 'MIT', url: 'https://github.com/tailwindlabs/heroicons/blob/master/LICENSE' },
      total: totalIcons,
      animatedCount: 0,
      styles,
      categories: buildCategories(catRows),
    },
  };
}

function parseTablerMeta(raw) {
  const comment = raw.match(/<!--([\s\S]*?)-->/);
  if (!comment) return { category: 'General', tags: [] };
  const txt = comment[1];
  const catM = txt.match(/category:\s*([^\r\n]+)/i);
  const tagM = txt.match(/tags:\s*\[([^\]]*)\]/i);
  const category = catM ? catM[1].trim() : 'General';
  const tags = tagM
    ? tagM[1].split(',').map((t) => t.trim().replace(/^["']|["']$/g, '')).filter(Boolean).slice(0, 10)
    : [];
  return { category: category || 'General', tags };
}

function extractTabler() {
  const root = path.join(VENDOR, 'tabler__tabler-icons', 'icons');
  if (!fs.existsSync(root)) return null;
  const defs = [
    { id: 'outline', label: 'Outline', dir: 'outline', stroked: true },
    { id: 'filled', label: 'Filled', dir: 'filled', stroked: false },
  ];
  let totalBytes = 0;
  let totalIcons = 0;
  const styles = [];
  const allCats = [];
  for (const d of defs) {
    const dir = path.join(root, d.dir);
    if (!fs.existsSync(dir)) continue;
    const files = fs.readdirSync(dir).filter((f) => f.endsWith('.svg')).sort();
    const rows = [];
    for (const f of files) {
      const base = f.slice(0, -4);
      const raw = fs.readFileSync(path.join(dir, f), 'utf8');
      const parts = readSvgParts(raw);
      if (!parts) continue;
      const meta = parseTablerMeta(raw);
      const body = d.stroked
        ? `<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${parts.inner}</g>`
        : `<g fill="currentColor">${parts.inner}</g>`;
      rows.push([`${base}-${d.id}`, base, meta.category, meta.tags, body]);
    }
    const file = `tabler-${d.id}.json`;
    totalBytes += writeShard(file, rows);
    totalIcons += rows.length;
    allCats.push(...rows);
    styles.push({ id: d.id, label: d.label, suffix: d.id, stroked: d.stroked, viewBox: '0 0 24 24', count: rows.length, file });
  }
  return {
    bytes: totalBytes,
    entry: {
      id: 'tabler',
      label: 'Tabler Icons',
      subpath: 'tabler',
      prefix: 'tabler',
      npmPackage: '@tabler/icons-react',
      repoUrl: 'https://github.com/tabler/tabler-icons',
      version: 'latest',
      viewBox: '0 0 24 24',
      defaultStrokeWidth: 2,
      multicolor: false,
      modified: false,
      license: { title: 'MIT', url: 'https://github.com/tabler/tabler-icons/blob/main/LICENSE' },
      total: totalIcons,
      animatedCount: 0,
      styles,
      categories: buildCategories(allCats),
    },
  };
}

function extractPhosphor() {
  const root = path.join(VENDOR, 'phosphor-icons__core', 'assets');
  if (!fs.existsSync(root)) return null;
  const weights = ['regular', 'bold', 'duotone', 'fill', 'light', 'thin'];
  let totalBytes = 0;
  let totalIcons = 0;
  const styles = [];
  for (const w of weights) {
    const dir = path.join(root, w);
    if (!fs.existsSync(dir)) continue;
    const files = fs.readdirSync(dir).filter((f) => f.endsWith('.svg')).sort();
    const rows = [];
    for (const f of files) {
      const name = f.slice(0, -4);
      const base = w === 'regular' ? name : name.replace(new RegExp(`-${w}$`), '');
      const parts = readSvgParts(fs.readFileSync(path.join(dir, f), 'utf8'));
      if (!parts) continue;
      const body = `<g fill="currentColor">${parts.inner}</g>`;
      rows.push([name, base, 'General', [], body, '0 0 256 256']);
    }
    const file = `phosphor-${w}.json`;
    totalBytes += writeShard(file, rows);
    totalIcons += rows.length;
    styles.push({
      id: w,
      label: titleCase(w),
      suffix: w === 'regular' ? '' : w,
      stroked: false,
      viewBox: '0 0 256 256',
      count: rows.length,
      file,
    });
  }
  return {
    bytes: totalBytes,
    entry: {
      id: 'phosphor',
      label: 'Phosphor Icons',
      subpath: 'phosphor',
      prefix: 'ph',
      npmPackage: '@phosphor-icons/react',
      repoUrl: 'https://github.com/phosphor-icons/core',
      version: 'latest',
      viewBox: '0 0 256 256',
      defaultStrokeWidth: 0,
      multicolor: false,
      modified: false,
      license: { title: 'MIT', url: 'https://github.com/phosphor-icons/core/blob/main/LICENSE' },
      total: totalIcons,
      animatedCount: 0,
      styles,
      categories: [{ name: 'General', count: totalIcons }],
    },
  };
}

function extractHugeicons() {
  const dir = path.join(VENDOR, 'hugeicons__hugeicons', 'icons');
  if (!fs.existsSync(dir)) return null;
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.svg')).sort();
  const rows = [];
  for (const f of files) {
    const base = f.slice(0, -4);
    const parts = readSvgParts(fs.readFileSync(path.join(dir, f), 'utf8'));
    if (!parts) continue;
    const body = replaceDarkColorsWithCurrent(parts.inner);
    rows.push([base, base, 'General', [], body]);
  }
  const file = 'hugeicons-stroke-rounded.json';
  const bytes = writeShard(file, rows);
  return {
    bytes,
    entry: {
      id: 'hugeicons',
      label: 'Hugeicons',
      subpath: 'hugeicons',
      prefix: 'huge',
      npmPackage: '@hugeicons/core-free-icons',
      repoUrl: 'https://github.com/hugeicons/hugeicons',
      version: 'latest',
      viewBox: '0 0 24 24',
      defaultStrokeWidth: 1.5,
      multicolor: false,
      modified: false,
      license: { title: 'MIT', url: 'https://github.com/hugeicons/hugeicons/blob/main/LICENSE.md' },
      total: rows.length,
      animatedCount: 0,
      styles: [{ id: 'stroke-rounded', label: 'Stroke Rounded', suffix: '', stroked: true, viewBox: '0 0 24 24', count: rows.length, file }],
      categories: [{ name: 'General', count: rows.length }],
    },
  };
}

function extractSvgl() {
  const dir = path.join(VENDOR, 'pheralb__svgl', 'static', 'library');
  if (!fs.existsSync(dir)) return null;
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.svg')).sort();
  const rows = [];
  for (const f of files) {
    const base = f.slice(0, -4);
    const parts = readSvgParts(fs.readFileSync(path.join(dir, f), 'utf8'));
    if (!parts) continue;
    if (parts.inner.length > 40000) continue;
    const slug = base.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const body = prefixIds(parts.inner, `svgl-${slug}`);
    const row = parts.viewBox === '0 0 24 24'
      ? [base, base, 'Brands', [], body]
      : [base, base, 'Brands', [], body, parts.viewBox];
    rows.push(row);
  }
  const file = 'svgl-brands.json';
  const bytes = writeShard(file, rows);
  return {
    bytes,
    entry: {
      id: 'svgl',
      label: 'SVGL Brands',
      subpath: 'svgl',
      prefix: 'svgl',
      npmPackage: 'svgl',
      repoUrl: 'https://github.com/pheralb/svgl',
      version: 'latest',
      viewBox: '0 0 24 24',
      defaultStrokeWidth: 0,
      multicolor: true,
      modified: false,
      license: { title: 'MIT', url: 'https://github.com/pheralb/svgl/blob/main/LICENSE' },
      total: rows.length,
      animatedCount: 0,
      styles: [{ id: 'brands', label: 'Color', suffix: '', stroked: false, viewBox: '0 0 24 24', count: rows.length, file }],
      categories: [{ name: 'Brands', count: rows.length }],
    },
  };
}

function extractSimpleIcons() {
  const dir = path.join(VENDOR, 'simple-icons__simple-icons', 'icons');
  if (!fs.existsSync(dir)) return null;
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.svg')).sort();
  const rows = [];
  for (const f of files) {
    const base = f.slice(0, -4);
    const parts = readSvgParts(fs.readFileSync(path.join(dir, f), 'utf8'));
    if (!parts) continue;
    const body = `<g fill="currentColor">${parts.inner}</g>`;
    rows.push([base, base, 'Brands', [], body]);
  }
  const file = 'simple-icons-marks.json';
  const bytes = writeShard(file, rows);
  return {
    bytes,
    entry: {
      id: 'simple-icons',
      label: 'Simple Icons',
      subpath: 'simple-icons',
      prefix: 'si',
      npmPackage: 'simple-icons',
      repoUrl: 'https://github.com/simple-icons/simple-icons',
      version: 'latest',
      viewBox: '0 0 24 24',
      defaultStrokeWidth: 0,
      multicolor: false,
      modified: false,
      license: { title: 'CC0-1.0', url: 'https://github.com/simple-icons/simple-icons/blob/develop/LICENSE.md' },
      total: rows.length,
      animatedCount: 0,
      styles: [{ id: 'marks', label: 'Mono Marks', suffix: '', stroked: false, viewBox: '0 0 24 24', count: rows.length, file }],
      categories: [{ name: 'Brands', count: rows.length }],
    },
  };
}

/* ── Additional 10 verified pure-MIT sets from vendor-sources/swarm-icons/ ── */

function extractFeather() {
  const dir = path.join(SWARM_VENDOR, 'feather', 'icons');
  if (!fs.existsSync(dir)) return null;
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.svg')).sort();
  const rows = [];
  for (const f of files) {
    const base = f.slice(0, -4);
    const parts = readSvgParts(fs.readFileSync(path.join(dir, f), 'utf8'));
    if (!parts) continue;
    const body = `<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${parts.inner}</g>`;
    rows.push([base, base, 'General', [], body]);
  }
  const file = 'feather-outline.json';
  const bytes = writeShard(file, rows);
  return {
    bytes,
    entry: {
      id: 'feather',
      label: 'Feather',
      subpath: 'feather',
      prefix: 'feather',
      npmPackage: 'feather-icons',
      repoUrl: 'https://github.com/feathericons/feather',
      version: 'latest',
      viewBox: '0 0 24 24',
      defaultStrokeWidth: 2,
      multicolor: false,
      modified: false,
      license: { title: 'MIT', url: 'https://github.com/feathericons/feather/blob/main/LICENSE' },
      total: rows.length,
      animatedCount: 0,
      styles: [{ id: 'outline', label: 'Outline', suffix: '', stroked: true, viewBox: '0 0 24 24', count: rows.length, file }],
      categories: [{ name: 'General', count: rows.length }],
    },
  };
}

function extractBootstrapIcons() {
  const dir = path.join(SWARM_VENDOR, 'bootstrap-icons', 'icons');
  if (!fs.existsSync(dir)) return null;
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.svg')).sort();
  const rows = [];
  for (const f of files) {
    const base = f.slice(0, -4);
    const parts = readSvgParts(fs.readFileSync(path.join(dir, f), 'utf8'));
    if (!parts) continue;
    const body = `<g fill="currentColor">${parts.inner}</g>`;
    rows.push([base, base, base.includes('-fill') ? 'Filled' : 'General', [], body, '0 0 16 16']);
  }
  const file = 'bootstrap-icons-default.json';
  const bytes = writeShard(file, rows);
  return {
    bytes,
    entry: {
      id: 'bootstrap-icons',
      label: 'Bootstrap Icons',
      subpath: 'bootstrap-icons',
      prefix: 'bi',
      npmPackage: 'bootstrap-icons',
      repoUrl: 'https://github.com/twbs/icons',
      version: 'latest',
      viewBox: '0 0 16 16',
      defaultStrokeWidth: 0,
      multicolor: false,
      modified: false,
      license: { title: 'MIT', url: 'https://github.com/twbs/icons/blob/main/LICENSE' },
      total: rows.length,
      animatedCount: 0,
      styles: [{ id: 'default', label: 'All (16)', suffix: '', stroked: false, viewBox: '0 0 16 16', count: rows.length, file }],
      categories: buildCategories(rows),
    },
  };
}

function extractOcticons() {
  const dir = path.join(SWARM_VENDOR, 'octicons', 'icons');
  if (!fs.existsSync(dir)) return null;
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.svg')).sort();
  const rows24 = [];
  const rows16 = [];
  for (const f of files) {
    const name = f.slice(0, -4);
    const parts = readSvgParts(fs.readFileSync(path.join(dir, f), 'utf8'));
    if (!parts) continue;
    const base = name.replace(/-(12|16|24)$/, '');
    const body = `<g fill="currentColor">${parts.inner}</g>`;
    if (name.endsWith('-24')) {
      rows24.push([name, base, 'Interface', [], body, parts.viewBox]);
    } else {
      rows16.push([name, base, 'Interface', [], body, parts.viewBox]);
    }
  }
  const f24 = 'octicons-24.json';
  const f16 = 'octicons-16.json';
  const b24 = writeShard(f24, rows24);
  const b16 = writeShard(f16, rows16);
  const total = rows24.length + rows16.length;
  return {
    bytes: b24 + b16,
    entry: {
      id: 'octicons',
      label: 'GitHub Octicons',
      subpath: 'octicons',
      prefix: 'octicon',
      npmPackage: '@primer/octicons-react',
      repoUrl: 'https://github.com/primer/octicons',
      version: 'latest',
      viewBox: '0 0 24 24',
      defaultStrokeWidth: 0,
      multicolor: false,
      modified: false,
      license: { title: 'MIT', url: 'https://github.com/primer/octicons/blob/main/LICENSE' },
      total,
      animatedCount: 0,
      styles: [
        { id: '24', label: '24px', suffix: '', stroked: false, viewBox: '0 0 24 24', count: rows24.length, file: f24 },
        { id: '16', label: '16px / 12px', suffix: '', stroked: false, viewBox: '0 0 16 16', count: rows16.length, file: f16 },
      ],
      categories: [{ name: 'Interface', count: total }],
    },
  };
}

function extractIconoir() {
  const root = path.join(SWARM_VENDOR, 'iconoir', 'icons');
  if (!fs.existsSync(root)) return null;
  const defs = [
    { id: 'regular', label: 'Regular', dir: 'regular', stroked: true },
    { id: 'solid', label: 'Solid', dir: 'solid', stroked: false },
  ];
  let totalBytes = 0;
  let total = 0;
  const styles = [];
  for (const d of defs) {
    const dir = path.join(root, d.dir);
    if (!fs.existsSync(dir)) continue;
    const files = fs.readdirSync(dir).filter((f) => f.endsWith('.svg')).sort();
    const rows = [];
    for (const f of files) {
      const base = f.slice(0, -4);
      const parts = readSvgParts(fs.readFileSync(path.join(dir, f), 'utf8'));
      if (!parts) continue;
      const inner = replaceDarkColorsWithCurrent(parts.inner);
      const body = d.stroked
        ? `<g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${inner}</g>`
        : `<g fill="currentColor">${inner}</g>`;
      rows.push([d.id === 'regular' ? base : `${base}-solid`, base, 'General', [], body]);
    }
    const file = `iconoir-${d.id}.json`;
    totalBytes += writeShard(file, rows);
    total += rows.length;
    styles.push({ id: d.id, label: d.label, suffix: d.id === 'solid' ? 'solid' : '', stroked: d.stroked, viewBox: '0 0 24 24', count: rows.length, file });
  }
  return {
    bytes: totalBytes,
    entry: {
      id: 'iconoir',
      label: 'Iconoir',
      subpath: 'iconoir',
      prefix: 'iconoir',
      npmPackage: 'iconoir-react',
      repoUrl: 'https://github.com/iconoir-icons/iconoir',
      version: 'latest',
      viewBox: '0 0 24 24',
      defaultStrokeWidth: 1.5,
      multicolor: false,
      modified: false,
      license: { title: 'MIT', url: 'https://github.com/iconoir-icons/iconoir/blob/main/LICENSE' },
      total,
      animatedCount: 0,
      styles,
      categories: [{ name: 'General', count: total }],
    },
  };
}

function extractIonicons() {
  const dir = path.join(SWARM_VENDOR, 'ionicons', 'src', 'svg');
  if (!fs.existsSync(dir)) return null;
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.svg')).sort();
  const filled = [];
  const outline = [];
  const sharp = [];
  for (const f of files) {
    const name = f.slice(0, -4);
    const parts = readSvgParts(fs.readFileSync(path.join(dir, f), 'utf8'));
    if (!parts) continue;
    // Ionicons uses class="ionicon-fill-none" and stroke attrs on outline paths
    const isOutline = name.endsWith('-outline');
    const inner = parts.inner
      .replace(/class=["'][^"']*ionicon-fill-none[^"']*["']/g, 'fill="none" stroke="currentColor" stroke-width="32" stroke-linecap="round" stroke-linejoin="round"')
      .replace(/class=["'][^"']*ionicon-stroke-width[^"']*["']/g, 'stroke-width="32"');
    const body = replaceDarkColorsWithCurrent(
      isOutline
        ? `<g fill="currentColor" stroke="currentColor">${inner}</g>`
        : `<g fill="currentColor">${inner}</g>`
    );
    const base = name.replace(/-(outline|sharp)$/, '');
    if (name.endsWith('-outline')) outline.push([name, base, 'Outline', [], body, '0 0 512 512']);
    else if (name.endsWith('-sharp')) sharp.push([name, base, 'Sharp', [], body, '0 0 512 512']);
    else filled.push([name, base, 'Filled', [], body, '0 0 512 512']);
  }
  const styles = [];
  let bytes = 0;
  for (const [id, label, list, stroked] of [
    ['filled', 'Filled', filled, false],
    ['outline', 'Outline', outline, true],
    ['sharp', 'Sharp', sharp, false],
  ]) {
    if (!list.length) continue;
    const file = `ionicons-${id}.json`;
    bytes += writeShard(file, list);
    styles.push({ id, label, suffix: id === 'filled' ? '' : id, stroked, viewBox: '0 0 512 512', count: list.length, file });
  }
  const total = filled.length + outline.length + sharp.length;
  return {
    bytes,
    entry: {
      id: 'ionicons',
      label: 'Ionicons',
      subpath: 'ionicons',
      prefix: 'ion',
      npmPackage: 'ionicons',
      repoUrl: 'https://github.com/ionic-team/ionicons',
      version: 'latest',
      viewBox: '0 0 512 512',
      defaultStrokeWidth: 32,
      multicolor: false,
      modified: false,
      license: { title: 'MIT', url: 'https://github.com/ionic-team/ionicons/blob/main/LICENSE' },
      total,
      animatedCount: 0,
      styles,
      categories: [{ name: 'General', count: total }],
    },
  };
}

function cleanEvaInner(rawInner) {
  // Strip <defs><style>...</style></defs> and invisible background rect, replace fill classes with currentColor
  return rawInner
    .replace(/<defs>[\s\S]*?<\/defs>/gi, '')
    .replace(/<rect[^>]*class=["']cls-1["'][^>]*\/?>(?:<\/rect>)?/gi, '')
    .replace(/class=["']cls-2["']/gi, 'fill="currentColor"')
    .replace(/fill=["']#231f20["']/gi, 'fill="currentColor"')
    .replace(/opacity=["']0["']/gi, 'opacity="0"');
}

function extractEvaIcons() {
  const root = path.join(SWARM_VENDOR, 'eva-icons', 'package', 'icons');
  if (!fs.existsSync(root)) return null;
  const defs = [
    { id: 'outline', label: 'Outline', dir: 'outline/svg' },
    { id: 'fill', label: 'Fill', dir: 'fill/svg' },
  ];
  let totalBytes = 0;
  let total = 0;
  const styles = [];
  for (const d of defs) {
    const dir = path.join(root, d.dir);
    if (!fs.existsSync(dir)) continue;
    const files = fs.readdirSync(dir).filter((f) => f.endsWith('.svg')).sort();
    const rows = [];
    for (const f of files) {
      const name = f.slice(0, -4);
      const base = name.replace(/-outline$/, '');
      const parts = readSvgParts(fs.readFileSync(path.join(dir, f), 'utf8'));
      if (!parts) continue;
      const body = `<g fill="currentColor">${cleanEvaInner(parts.inner)}</g>`;
      rows.push([name, base, 'Interface', [], body]);
    }
    const file = `eva-icons-${d.id}.json`;
    totalBytes += writeShard(file, rows);
    total += rows.length;
    styles.push({ id: d.id, label: d.label, suffix: d.id === 'outline' ? 'outline' : '', stroked: false, viewBox: '0 0 24 24', count: rows.length, file });
  }
  return {
    bytes: totalBytes,
    entry: {
      id: 'eva-icons',
      label: 'Eva Icons',
      subpath: 'eva-icons',
      prefix: 'eva',
      npmPackage: 'eva-icons',
      repoUrl: 'https://github.com/akveo/eva-icons',
      version: 'latest',
      viewBox: '0 0 24 24',
      defaultStrokeWidth: 0,
      multicolor: false,
      modified: false,
      license: { title: 'MIT', url: 'https://github.com/akveo/eva-icons/blob/master/LICENSE.txt' },
      total,
      animatedCount: 0,
      styles,
      categories: [{ name: 'Interface', count: total }],
    },
  };
}

function extractAkarIcons() {
  const dir = path.join(SWARM_VENDOR, 'akar-icons', 'src', 'svg');
  if (!fs.existsSync(dir)) return null;
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.svg')).sort();
  const rows = [];
  for (const f of files) {
    const base = f.slice(0, -4);
    const parts = readSvgParts(fs.readFileSync(path.join(dir, f), 'utf8'));
    if (!parts) continue;
    const inner = replaceDarkColorsWithCurrent(parts.inner);
    const body = `<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${inner}</g>`;
    rows.push([base, base, 'General', [], body]);
  }
  const file = 'akar-icons-outline.json';
  const bytes = writeShard(file, rows);
  return {
    bytes,
    entry: {
      id: 'akar-icons',
      label: 'Akar Icons',
      subpath: 'akar-icons',
      prefix: 'akar',
      npmPackage: 'akar-icons',
      repoUrl: 'https://github.com/arturo-wibawa/akar-icons',
      version: 'latest',
      viewBox: '0 0 24 24',
      defaultStrokeWidth: 2,
      multicolor: false,
      modified: false,
      license: { title: 'MIT', url: 'https://github.com/arturo-wibawa/akar-icons/blob/main/LICENSE' },
      total: rows.length,
      animatedCount: 0,
      styles: [{ id: 'outline', label: 'Outline', suffix: '', stroked: true, viewBox: '0 0 24 24', count: rows.length, file }],
      categories: [{ name: 'General', count: rows.length }],
    },
  };
}

function extractMajesticons() {
  const root = path.join(SWARM_VENDOR, 'majesticons');
  if (!fs.existsSync(root)) return null;
  const defs = [
    { id: 'line', label: 'Line', dir: 'line', stroked: true },
    { id: 'solid', label: 'Solid', dir: 'solid', stroked: false },
  ];
  let totalBytes = 0;
  let total = 0;
  const styles = [];
  for (const d of defs) {
    const dir = path.join(root, d.dir);
    if (!fs.existsSync(dir)) continue;
    const files = fs.readdirSync(dir).filter((f) => f.endsWith('.svg')).sort();
    const rows = [];
    for (const f of files) {
      const name = f.slice(0, -4);
      const base = name.replace(/-line$/, '');
      const parts = readSvgParts(fs.readFileSync(path.join(dir, f), 'utf8'));
      if (!parts) continue;
      rows.push([name, base, 'General', [], parts.inner]);
    }
    const file = `majesticons-${d.id}.json`;
    totalBytes += writeShard(file, rows);
    total += rows.length;
    styles.push({ id: d.id, label: d.label, suffix: d.id === 'line' ? 'line' : '', stroked: d.stroked, viewBox: '0 0 24 24', count: rows.length, file });
  }
  return {
    bytes: totalBytes,
    entry: {
      id: 'majesticons',
      label: 'Majesticons',
      subpath: 'majesticons',
      prefix: 'majestic',
      npmPackage: 'majesticons',
      repoUrl: 'https://github.com/halfmage/majesticons',
      version: 'latest',
      viewBox: '0 0 24 24',
      defaultStrokeWidth: 2,
      multicolor: false,
      modified: false,
      license: { title: 'MIT', url: 'https://github.com/halfmage/majesticons/blob/main/LICENSE' },
      total,
      animatedCount: 0,
      styles,
      categories: [{ name: 'General', count: total }],
    },
  };
}

function extractRadixIcons() {
  const dir = path.join(SWARM_VENDOR, 'radix-icons', 'packages', 'radix-icons', 'icons');
  if (!fs.existsSync(dir)) return null;
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.svg')).sort();
  const rows = [];
  for (const f of files) {
    const base = f.slice(0, -4);
    const parts = readSvgParts(fs.readFileSync(path.join(dir, f), 'utf8'));
    if (!parts) continue;
    const body = `<g fill="none">${replaceDarkColorsWithCurrent(parts.inner)}</g>`;
    rows.push([base, base, 'Interface', [], body, '0 0 15 15']);
  }
  const file = 'radix-icons-default.json';
  const bytes = writeShard(file, rows);
  return {
    bytes,
    entry: {
      id: 'radix-icons',
      label: 'Radix Icons',
      subpath: 'radix-icons',
      prefix: 'radix',
      npmPackage: '@radix-ui/react-icons',
      repoUrl: 'https://github.com/radix-ui/icons',
      version: 'latest',
      viewBox: '0 0 15 15',
      defaultStrokeWidth: 0,
      multicolor: false,
      modified: false,
      license: { title: 'MIT', url: 'https://github.com/radix-ui/icons/blob/master/LICENSE' },
      total: rows.length,
      animatedCount: 0,
      styles: [{ id: 'default', label: '15px', suffix: '', stroked: false, viewBox: '0 0 15 15', count: rows.length, file }],
      categories: [{ name: 'Interface', count: rows.length }],
    },
  };
}

function extractFlagIcons() {
  const root = path.join(SWARM_VENDOR, 'flag-icons', 'flags');
  if (!fs.existsSync(root)) return null;
  const defs = [
    { id: '4x3', label: '4:3 Flags', dir: '4x3', viewBox: '0 0 640 480' },
    { id: '1x1', label: 'Square 1:1', dir: '1x1', viewBox: '0 0 512 512' },
  ];
  let totalBytes = 0;
  let total = 0;
  const styles = [];
  for (const d of defs) {
    const dir = path.join(root, d.dir);
    if (!fs.existsSync(dir)) continue;
    const files = fs.readdirSync(dir).filter((f) => f.endsWith('.svg')).sort();
    const rows = [];
    for (const f of files) {
      const code = f.slice(0, -4);
      const parts = readSvgParts(fs.readFileSync(path.join(dir, f), 'utf8'));
      if (!parts) continue;
      if (parts.inner.length > 40000) continue;
      const body = prefixIds(parts.inner, `flag-${d.id}-${code}`);
      rows.push([`${code}-${d.id}`, code, 'Flags', [code.toUpperCase()], body, parts.viewBox || d.viewBox]);
    }
    const file = `flag-icons-${d.id}.json`;
    totalBytes += writeShard(file, rows);
    total += rows.length;
    styles.push({ id: d.id, label: d.label, suffix: d.id, stroked: false, viewBox: d.viewBox, count: rows.length, file });
  }
  return {
    bytes: totalBytes,
    entry: {
      id: 'flag-icons',
      label: 'Flag Icons',
      subpath: 'flag-icons',
      prefix: 'flag',
      npmPackage: 'flag-icons',
      repoUrl: 'https://github.com/lipis/flag-icons',
      version: 'latest',
      viewBox: '0 0 640 480',
      defaultStrokeWidth: 0,
      multicolor: true,
      modified: false,
      license: { title: 'MIT', url: 'https://github.com/lipis/flag-icons/blob/main/LICENSE' },
      total,
      animatedCount: 0,
      styles,
      categories: [{ name: 'Flags', count: total }],
    },
  };
}

function main() {
  if (!fs.existsSync(MANIFEST_PATH)) {
    console.error('Missing public/icons-data/manifest.json — run npm run icons first.');
    process.exit(1);
  }
  const started = performance.now();
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  const coreSets = manifest.sets.filter((s) => CORE_SET_IDS.has(s.id));

  const extractors = [
    extractLucide,
    extractHeroicons,
    extractTabler,
    extractPhosphor,
    extractHugeicons,
    extractFeather,
    extractBootstrapIcons,
    extractIconoir,
    extractIonicons,
    extractOcticons,
    extractMajesticons,
    extractEvaIcons,
    extractAkarIcons,
    extractRadixIcons,
    extractSvgl,
    extractSimpleIcons,
    extractFlagIcons,
  ];

  let addedBytes = 0;
  const addedSets = [];
  for (const fn of extractors) {
    const res = fn();
    if (!res) continue;
    addedBytes += res.bytes;
    addedSets.push(res.entry);
    console.log(`  + ${res.entry.label}: ${res.entry.total.toLocaleString()} icons (${res.entry.styles.length} styles, ${(res.bytes / (1024 * 1024)).toFixed(2)} MB)`);
  }

  const allSets = [...coreSets, ...addedSets];
  const nextManifest = {
    ...manifest,
    totalIcons: allSets.reduce((n, s) => n + s.total, 0),
    totalStyles: allSets.reduce((n, s) => n + s.styles.length, 0),
    sets: allSets,
  };
  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(nextManifest), 'utf8');

  const elapsed = Math.round(performance.now() - started);
  console.log(
    `\nMerged ${addedSets.length} upstream icon sets (+${(addedBytes / (1024 * 1024)).toFixed(2)} MB) in ${elapsed}ms.`
  );
  console.log(`Total Flawik Icons: ${nextManifest.totalIcons.toLocaleString()} across ${allSets.length} sets (${nextManifest.totalStyles} style shards).`);
}

main();
