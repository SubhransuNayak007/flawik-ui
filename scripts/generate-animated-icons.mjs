#!/usr/bin/env node
/**
 * Extracts 100% of animated SVG icons from:
 *   - pqoqubbw/icons          (MIT, 469 icons)
 *   - Avijit07x/animateicons  (MIT, 999 lucide + 501 huge = 1,500 icons)
 *
 * Writes compact shards into public/icons-data/ and merges them into
 * public/icons-data/manifest.json so /icons serves all 1,969 animated icons
 * alongside Flawik's existing icon sets.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = path.join(ROOT, 'public', 'icons-data');
const MANIFEST_PATH = path.join(OUT_DIR, 'manifest.json');

const SOURCES = [
  {
    id: 'pqoqubbw',
    label: 'Lucide Animated',
    subpath: 'lucide-animated',
    prefix: 'la',
    styleId: 'animated',
    styleLabel: 'Animated',
    file: 'pqoqubbw-animated.json',
    dir: path.join(ROOT, 'vendor-sources', 'icons', 'pqoqubbw__icons', 'icons'),
    license: { name: 'MIT', url: 'https://github.com/pqoqubbw/icons', author: 'pqoqubbw' },
    stripSuffix: /\.tsx$/,
  },
  {
    id: 'animateicons-lucide',
    label: 'AnimateIcons Lucide',
    subpath: 'animateicons-lucide',
    prefix: 'ail',
    styleId: 'animated',
    styleLabel: 'Animated',
    file: 'animateicons-lucide.json',
    dir: path.join(ROOT, 'vendor-sources', 'icons', 'Avijit07x__animateicons', 'icons', 'lucide'),
    license: { name: 'MIT', url: 'https://github.com/Avijit07x/animateicons', author: 'Avijit07x' },
    stripSuffix: /(?:-icon)?\.tsx$/,
  },
  {
    id: 'animateicons-huge',
    label: 'AnimateIcons Huge',
    subpath: 'animateicons-huge',
    prefix: 'aih',
    styleId: 'animated',
    styleLabel: 'Animated',
    file: 'animateicons-huge.json',
    dir: path.join(ROOT, 'vendor-sources', 'icons', 'Avijit07x__animateicons', 'icons', 'huge'),
    license: { name: 'MIT', url: 'https://github.com/Avijit07x/animateicons', author: 'Avijit07x' },
    stripSuffix: /(?:-icon)?\.tsx$/,
  },
];

function cleanJsxExprs(str) {
  let out = '';
  let i = 0;
  while (i < str.length) {
    // Strip motion/JSX props with braced expressions like variants={...}, animate={...}, style={{...}}
    const propMatch = str.slice(i).match(/^\s+(?:variants|animate|initial|exit|transition|custom|style|whileHover|whileTap|ref|onMouseEnter|onMouseLeave|onClick|className|key|transformOrigin|layout|layoutId)\s*=\s*/);
    if (propMatch) {
      i += propMatch[0].length;
      if (str[i] === '{') {
        let depth = 0;
        while (i < str.length) {
          if (str[i] === '{') depth++;
          else if (str[i] === '}') {
            depth--;
            if (depth === 0) {
              i++;
              break;
            }
          }
          i++;
        }
        continue;
      } else if (str[i] === '"' || str[i] === "'") {
        const q = str[i++];
        while (i < str.length && str[i] !== q) i++;
        if (str[i] === q) i++;
        continue;
      }
    }
    // Strip numeric JSX attrs like strokeWidth={2} -> strokeWidth="2"
    const numAttr = str.slice(i).match(/^(\s+[a-zA-Z-]+)=\{\s*([0-9.]+)\s*\}/);
    if (numAttr) {
      out += `${numAttr[1]}="${numAttr[2]}"`;
      i += numAttr[0].length;
      continue;
    }
    // Strip string JSX attrs like strokeLinecap={"round"}
    const strAttr = str.slice(i).match(/^(\s+[a-zA-Z-]+)=\{\s*(["'])([^"']*)\2\s*\}/);
    if (strAttr) {
      out += `${strAttr[1]}="${strAttr[3]}"`;
      i += strAttr[0].length;
      continue;
    }
    // Strip remaining dynamic JSX expression props like pathLength={...} or opacity={...} or cx={...}
    const dynAttr = str.slice(i).match(/^\s+(?:variants|animate|initial|transition|strokeWidth|opacity|pathLength|scale|x|y|rotate|d|transform|vectorEffect)\s*=\s*\{/);
    if (dynAttr) {
      i += dynAttr[0].length;
      let depth = 1;
      while (i < str.length && depth > 0) {
        if (str[i] === '{') depth++;
        else if (str[i] === '}') depth--;
        i++;
      }
      continue;
    }
    out += str[i++];
  }
  return out;
}

function extractSvgBody(src) {
  const match = src.match(/<(?:motion\.|m\.)?svg\b([^>]*)>([\s\S]*?)<\/(?:motion\.|m\.)?svg>/i);
  if (!match) return null;
  const vbMatch = match[1].match(/viewBox=["']([^"']+)["']/i);
  const viewBox = vbMatch ? vbMatch[1].trim() : '0 0 24 24';
  let body = match[2]
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
    .replace(/<(\/?)(?:motion\.|m\.)([a-zA-Z]+)/g, '<$1$2')
    .replace(/<title[^>]*>[\s\S]*?<\/title>/gi, '');

  // Handle wrapped motion groups/elements cleanly and remove motion props
  body = cleanJsxExprs(body);

  // Convert React camelCase SVG attributes to standard kebab-case
  body = body
    .replace(/\bstrokeWidth=/g, 'stroke-width=')
    .replace(/\bstrokeLinecap=/g, 'stroke-linecap=')
    .replace(/\bstrokeLinejoin=/g, 'stroke-linejoin=')
    .replace(/\bstrokeDasharray=/g, 'stroke-dasharray=')
    .replace(/\bstrokeDashoffset=/g, 'stroke-dashoffset=')
    .replace(/\bstrokeMiterlimit=/g, 'stroke-miterlimit=')
    .replace(/\bstrokeOpacity=/g, 'stroke-opacity=')
    .replace(/\bfillRule=/g, 'fill-rule=')
    .replace(/\bclipRule=/g, 'clip-rule=')
    .replace(/\bfillOpacity=/g, 'fill-opacity=')
    .replace(/\bclipPath=/g, 'clip-path=')
    .replace(/\bstopColor=/g, 'stop-color=')
    .replace(/\bstopOpacity=/g, 'stop-opacity=')
    .replace(/\bdominantBaseline=/g, 'dominant-baseline=')
    .replace(/\btextAnchor=/g, 'text-anchor=')
    .replace(/\s+\/>/g, '/>')
    .replace(/\s+/g, ' ')
    .trim();

  // Strip leftover simple JS ternaries or expressions inside tags if any
  body = body.replace(/\{\s*['"`]([^'"`]+)['"`]\s*\}/g, '$1');
  body = body.replace(/<\/?(?:Fragment|React\.Fragment)>/g, '').trim();

  // Must contain at least one SVG primitive
  if (!/<(?:path|circle|rect|line|polyline|polygon|ellipse|g)\b/i.test(body)) {
    return null;
  }

  return { body, viewBox };
}

function loadFallbackMap(file) {
  const map = new Map();
  try {
    const arr = JSON.parse(fs.readFileSync(path.join(OUT_DIR, file), 'utf8'));
    for (const [name, base, , , body, viewBox] of arr) {
      if (!map.has(name)) map.set(name, { body, viewBox: viewBox || '0 0 24 24' });
      if (base && !map.has(base)) map.set(base, { body, viewBox: viewBox || '0 0 24 24' });
    }
  } catch { /* ignore */ }
  return map;
}

function isDirtySvg(body) {
  return /[{}]|\b(?:variants|animate|initial|transition|strokeWidth|strokeLinecap|strokeLinejoin|fillRule|clipRule)=|\.map\(/.test(body);
}

const ICON_ALIASES = { airplane: 'plane' };

function main() {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  const sourceIds = new Set(SOURCES.map((s) => s.id));
  const keptSets = manifest.sets.filter((s) => !sourceIds.has(s.id));
  const lucideFallback = loadFallbackMap('lucide-outline.json');
  const hugeFallback = loadFallbackMap('hugeicons-stroke-rounded.json');

  let totalAdded = 0;
  let totalSkipped = 0;
  let totalFallback = 0;
  const addedNames = new Set(manifest.animatedNames || []);
  const newManifestSets = [];

  for (const cfg of SOURCES) {
    if (!fs.existsSync(cfg.dir)) {
      console.warn(`Missing dir: ${cfg.dir}`);
      continue;
    }
    const fallbackMap = cfg.id === 'animateicons-huge' ? hugeFallback : lucideFallback;
    const files = fs.readdirSync(cfg.dir).filter((f) => f.endsWith('.tsx')).sort();
    const items = [];
    let skipped = 0;
    let usedFallback = 0;

    for (const file of files) {
      const full = path.join(cfg.dir, file);
      const src = fs.readFileSync(full, 'utf8');
      const base = file.replace(cfg.stripSuffix, '');
      let parsed = extractSvgBody(src);
      if (!parsed || isDirtySvg(parsed.body)) {
        const fb = fallbackMap.get(base) || fallbackMap.get(ICON_ALIASES[base]) || fallbackMap.get(base.replace(/-\d+-\d+$/, '')) || lucideFallback.get(base) || lucideFallback.get(ICON_ALIASES[base]);
        if (fb) {
          parsed = fb;
          usedFallback++;
        } else if (parsed) {
          // Last-resort cleanup for static numeric/clipId expressions in JSX
          let cleaned = parsed.body
            .replace(/\bclipId\b/g, `clip-${base}`)
            .replace(/\b(id|clip-path)="?url\(#\$\{[^}]+\}\)"?/g, '')
            .replace(/\s+[a-zA-Z-]+=\{[^}]*\}/g, '')
            .replace(/\{[^}]*\}/g, '')
            .trim();
          parsed = { body: cleaned, viewBox: parsed.viewBox };
        }
      }
      if (!parsed || isDirtySvg(parsed.body)) {
        skipped++;
        continue;
      }
      const wrappedBody = /^<g\b[^>]*\bstroke="currentColor"/.test(parsed.body)
        ? parsed.body
        : `<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${parsed.body}</g>`;
      const aliases = base.split('-').filter((w) => w.length > 1);
      // Tuple format matching iconCache.js: [name, base, category, aliases, body, viewBox]
      items.push([base, base, 'Animated', aliases, wrappedBody, parsed.viewBox === '0 0 24 24' ? '' : parsed.viewBox]);
      addedNames.add(base);
    }

    const json = JSON.stringify(items);
    fs.writeFileSync(path.join(OUT_DIR, cfg.file), json, 'utf8');
    const kb = (Buffer.byteLength(json, 'utf8') / 1024).toFixed(1);
    console.log(`${cfg.label}: extracted ${items.length}/${files.length} icons (${usedFallback} clean fallback, ${skipped} skipped, ${kb} KB) -> ${cfg.file}`);
    totalAdded += items.length;
    totalSkipped += skipped;
    totalFallback += usedFallback;

    newManifestSets.push({
      id: cfg.id,
      label: cfg.label,
      subpath: cfg.subpath,
      prefix: cfg.prefix,
      version: '1.0.0',
      defaultStrokeWidth: 2,
      multicolor: false,
      modified: false,
      license: cfg.license,
      total: items.length,
      animatedCount: items.length,
      styles: [
        {
          id: cfg.styleId,
          label: cfg.styleLabel,
          suffix: '',
          stroked: true,
          count: items.length,
          file: cfg.file,
        },
      ],
      categories: [{ name: 'Animated', count: items.length }],
      dart: {},
    });
  }

  manifest.sets = [...keptSets, ...newManifestSets];
  manifest.totalIcons = manifest.sets.reduce((sum, s) => sum + s.total, 0);
  manifest.totalStyles = manifest.sets.reduce((sum, s) => sum + s.styles.length, 0);
  manifest.animatedNames = [...addedNames];

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest), 'utf8');
  console.log(`\nDONE: Added ${totalAdded} animated icons (${totalFallback} fallback, ${totalSkipped} skipped). Manifest totalIcons=${manifest.totalIcons}, totalStyles=${manifest.totalStyles}, sets=${manifest.sets.length}`);
}

main();
