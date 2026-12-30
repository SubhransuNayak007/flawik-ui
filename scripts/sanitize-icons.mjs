#!/usr/bin/env node
/**
 * Sanitizes all generated icon shards in public/icons-data/:
 *  1. Inlines simple class rules from <style> blocks onto matching SVG elements
 *     and removes every <style> tag (eliminates global CSS & :root leaks).
 *  2. Removes <script>, <foreignObject>, inline on* handlers, javascript: URIs,
 *     and embedded base64 raster <image> payloads.
 *  3. Namespaces every SVG id="..." (and url(#...), href="#...", xlink:href="#...")
 *     per shard + icon so zero duplicate IDs exist across all 55,417 icons.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ICON_DIR = path.join(ROOT, 'public', 'icons-data');

const PRESENTATION_PROPS = new Set([
  'fill',
  'fill-opacity',
  'fill-rule',
  'stroke',
  'stroke-width',
  'stroke-linecap',
  'stroke-linejoin',
  'stroke-miterlimit',
  'stroke-dasharray',
  'stroke-dashoffset',
  'stroke-opacity',
  'opacity',
  'clip-rule',
  'clip-path',
  'color',
  'stop-color',
  'stop-opacity',
  'display',
  'visibility',
  'transform',
  'transform-origin',
]);

function inlineStylesAndStrip(svg) {
  const classRules = new Map();
  let stripped = svg.replace(/<style\b[^>]*>([\s\S]*?)<\/style>/gi, (_, css) => {
    // Drop @media / @keyframes / :root rules; collect simple class selectors (.cls-1, .a, .b)
    const noAt = css.replace(/@[a-z-]+[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/gi, '');
    const ruleRe = /([^{}]+)\{([^{}]+)\}/g;
    let m;
    while ((m = ruleRe.exec(noAt)) !== null) {
      const selectors = m[1].split(',').map((s) => s.trim());
      const decls = m[2]
        .split(';')
        .map((d) => d.trim())
        .filter(Boolean)
        .map((d) => {
          const idx = d.indexOf(':');
          if (idx === -1) return null;
          const prop = d.slice(0, idx).trim().toLowerCase();
          const val = d.slice(idx + 1).trim().replace(/!important/gi, '').trim();
          return PRESENTATION_PROPS.has(prop) ? [prop, val] : null;
        })
        .filter(Boolean);
      if (!decls.length) continue;
      for (const sel of selectors) {
        const clsMatch = sel.match(/^\.([a-zA-Z0-9_-]+)$/);
        if (!clsMatch) continue;
        const name = clsMatch[1];
        const prev = classRules.get(name) || new Map();
        for (const [p, v] of decls) prev.set(p, v);
        classRules.set(name, prev);
      }
    }
    return '';
  });

  stripped = stripped.replace(/<style\b[^>]*\/>/gi, '');

  if (classRules.size > 0) {
    stripped = stripped.replace(/<([a-zA-Z0-9:_-]+)\b([^>]*?)(\/?)>/g, (full, tag, attrs, selfClose) => {
      const clsAttr = attrs.match(/\bclass\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
      if (!clsAttr) return full;
      const names = (clsAttr[1] ?? clsAttr[2] ?? '').split(/\s+/).filter(Boolean);
      const merged = new Map();
      for (const n of names) {
        const rules = classRules.get(n);
        if (rules) for (const [p, v] of rules) merged.set(p, v);
      }
      let nextAttrs = attrs.replace(/\s*\bclass\s*=\s*(?:"[^"]*"|'[^']*')/gi, '');
      for (const [p, v] of merged) {
        const existingAttrRe = new RegExp(`\\b${p}\\s*=`, 'i');
        if (!existingAttrRe.test(nextAttrs)) {
          nextAttrs += ` ${p}="${v.replace(/"/g, '&quot;')}"`;
        }
      }
      return `<${tag}${nextAttrs}${selfClose}>`;
    });
  }

  return stripped;
}

function sanitizeActive(svg) {
  return svg
    .replace(/<script\b[\s\S]*?<\/script>/gi, '')
    .replace(/<script\b[^>]*\/>/gi, '')
    .replace(/<foreignObject\b[\s\S]*?<\/foreignObject>/gi, '')
    .replace(/<foreignObject\b[^>]*\/>/gi, '')
    .replace(/<image\b[^>]*data:image\/[^>]*\/>/gi, '')
    .replace(/<image\b[^>]*data:image\/[\s\S]*?<\/image>/gi, '')
    .replace(/\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/\s+(?:xlink:)?href\s*=\s*(?:"\s*(?:javascript|vbscript):[^"]*"|'\s*(?:javascript|vbscript):[^']*')/gi, '');
}

function namespaceIds(svg, prefix) {
  const ids = [...new Set([...svg.matchAll(/\bid\s*=\s*["']([^"']+)["']/gi)].map((m) => m[1]))];
  if (!ids.length) return svg;
  let out = svg;
  for (const id of ids) {
    // Skip already-namespaced IDs so running this script is idempotent
    if (id.startsWith(`${prefix}-`)) continue;
    const escaped = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const nextId = `${prefix}-${id}`;
    out = out
      .replace(new RegExp(`\\bid=(["'])${escaped}\\1`, 'g'), `id=$1${nextId}$1`)
      .replace(new RegExp(`url\\(#${escaped}\\)`, 'g'), `url(#${nextId})`)
      .replace(new RegExp(`(xlink:)?href=(["'])#${escaped}\\2`, 'g'), `$1href=$2#${nextId}$2`);
  }
  return out;
}

function slugSafe(s) {
  return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'icon';
}

function main() {
  const files = fs.readdirSync(ICON_DIR).filter((f) => f.endsWith('.json') && f !== 'manifest.json').sort();
  let modifiedFiles = 0;
  let modifiedIcons = 0;
  let stylesRemoved = 0;
  let scriptsRemoved = 0;
  let imagesRemoved = 0;
  let idsNamespaced = 0;

  for (const file of files) {
    const full = path.join(ICON_DIR, file);
    const shardSlug = slugSafe(file.replace(/\.json$/, ''));
    const rows = JSON.parse(fs.readFileSync(full, 'utf8'));
    let fileChanged = false;

    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      const orig = row[4] || '';
      if (!orig) continue;

      if (/<style\b/i.test(orig)) stylesRemoved++;
      if (/<script\b/i.test(orig)) scriptsRemoved++;
      if (/<image\b[^>]*data:image\//i.test(orig)) imagesRemoved++;
      const hadIds = /\bid\s*=\s*["'][^"']+["']/i.test(orig);

      let next = inlineStylesAndStrip(orig);
      next = sanitizeActive(next);
      if (hadIds) {
        const prefix = `fw-${shardSlug}-${slugSafe(row[0])}-${i}`;
        const afterNs = namespaceIds(next, prefix);
        if (afterNs !== next) {
          idsNamespaced++;
          next = afterNs;
        }
      }

      if (next !== orig) {
        row[4] = next;
        modifiedIcons++;
        fileChanged = true;
      }
    }

    if (fileChanged) {
      fs.writeFileSync(full, JSON.stringify(rows), 'utf8');
      modifiedFiles++;
    }
  }

  console.log(
    `Sanitized ${modifiedIcons} icons across ${modifiedFiles} shards: ` +
    `styles=${stylesRemoved}, scripts=${scriptsRemoved}, base64Images=${imagesRemoved}, idsNamespaced=${idsNamespaced}`
  );
}

main();
