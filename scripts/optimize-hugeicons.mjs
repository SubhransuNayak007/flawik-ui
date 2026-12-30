#!/usr/bin/env node
/**
 * Hoists repeated identical SVG stroke presentation attributes from individual
 * primitives in `hugeicons-stroke-rounded.json` onto a single parent `<g>`
 * wrapper, shrinking raw & gzipped transfer size without altering visuals or
 * stroke-width scaling (`scaleSvgBody`).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FILE = path.join(ROOT, 'public', 'icons-data', 'hugeicons-stroke-rounded.json');

const CANDIDATES = [
  ['stroke', 'currentColor'],
  ['stroke-linecap', 'round'],
  ['stroke-linejoin', 'round'],
  ['stroke-width', '1.5'],
];

function main() {
  const before = fs.statSync(FILE).size;
  const rows = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  let hoisted = 0;

  for (const row of rows) {
    const body = row[4] || '';
    if (!body || body.startsWith('<g ')) continue;
    const tags = body.match(/<(?:path|circle|rect|line|polyline|polygon|ellipse)\b[^>]*>/gi);
    if (!tags || tags.length < 2) continue;

    // Hoist whichever candidate attrs appear identically on EVERY primitive tag
    const shared = CANDIDATES.filter(([k, v]) => {
      const re = new RegExp(`\\s${k}="${v}"`);
      return tags.every((t) => re.test(t));
    });
    if (shared.length < 2) continue;

    let inner = body;
    for (const [k, v] of shared) {
      inner = inner.replace(new RegExp(`\\s${k}="${v}"`, 'g'), '');
    }
    const gAttrs = shared.map(([k, v]) => `${k}="${v}"`).join(' ');
    row[4] = `<g ${gAttrs}>${inner}</g>`;
    hoisted++;
  }

  const json = JSON.stringify(rows);
  fs.writeFileSync(FILE, json, 'utf8');
  const after = Buffer.byteLength(json, 'utf8');
  console.log(
    `Hoisted ${hoisted}/${rows.length} hugeicons: ${(before / 1024 / 1024).toFixed(2)} MB -> ${(after / 1024 / 1024).toFixed(2)} MB (-${(((before - after) / before) * 100).toFixed(1)}%)`
  );
}

main();
