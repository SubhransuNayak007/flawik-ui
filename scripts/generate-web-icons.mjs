#!/usr/bin/env node
/**
 * Generates compact, per-set / per-style JSON shards for Flawik's /icons workspace.
 *
 * Reuses icons-d2's own loader and Precision refinement pipeline directly from
 * `icons-d2/scripts/lib/icon-sets.mjs`, so what Flawik displays and copies matches
 * the vendored multi-platform packages (React, Vue, Svelte, Angular, Swift, Flutter, Android).
 *
 * Output (written to `public/icons-data/`):
 *   manifest.json            Sets, styles, counts, categories, licenses, animated names, Dart renames
 *   <set>-<style>.json       Array of [name, base, category, aliases, body]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { camelName, loadSets } from '../icons-d2/scripts/lib/icon-sets.mjs';
import { dartName } from '../icons-d2/scripts/targets/flutter.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = path.join(ROOT, 'public', 'icons-data');
const MOTIONS_PATH = path.join(ROOT, 'icons-d2', 'packages', 'animated', 'src', 'motions.ts');

function readAnimatedNames() {
  const src = fs.readFileSync(MOTIONS_PATH, 'utf8');
  return [...src.matchAll(/^\s{4}name:\s*'([^']+)'/gm)].map((m) => m[1]);
}

function main() {
  const started = performance.now();
  fs.rmSync(OUT_DIR, { recursive: true, force: true });
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const sets = loadSets();
  const animatedNames = readAnimatedNames();
  const animatedSet = new Set(animatedNames);

  let totalIcons = 0;
  let totalBytes = 0;
  const manifestSets = [];

  for (const set of sets) {
    const styleEntries = [];
    const categoryCounts = new Map();

    for (const style of set.styles) {
      const icons = set.icons.filter((icon) => icon.style === style.id);
      const file = `${set.id}-${style.id}.json`;
      const payload = icons.map((icon) => [
        icon.name,
        icon.base,
        icon.category,
        icon.aliases,
        icon.body,
      ]);
      const json = JSON.stringify(payload);
      fs.writeFileSync(path.join(OUT_DIR, file), json, 'utf8');
      totalBytes += Buffer.byteLength(json, 'utf8');

      styleEntries.push({
        id: style.id,
        label: style.label,
        suffix: style.suffix,
        stroked: style.stroked,
        count: icons.length,
        file,
      });
    }

    for (const icon of set.icons) {
      categoryCounts.set(icon.category, (categoryCounts.get(icon.category) || 0) + 1);
    }

    const categories = [...categoryCounts.entries()]
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([name, count]) => ({ name, count }));

    const dart = Object.fromEntries(
      set.icons
        .filter((icon) => dartName(icon.name) !== camelName(icon.name))
        .map((icon) => [icon.name, dartName(icon.name)])
    );

    const animatedCount = set.icons.filter((icon) => animatedSet.has(icon.name)).length;
    totalIcons += set.icons.length;

    manifestSets.push({
      id: set.id,
      label: set.label,
      subpath: set.subpath,
      prefix: set.prefix,
      version: set.setVersion,
      defaultStrokeWidth: set.defaultStrokeWidth,
      multicolor: set.multicolor,
      modified: set.banner('').includes('Modified by icons-d2'),
      license: set.license,
      total: set.icons.length,
      animatedCount,
      styles: styleEntries,
      categories,
      dart,
    });
  }

  const manifest = {
    totalIcons,
    totalStyles: manifestSets.reduce((n, s) => n + s.styles.length, 0),
    animatedNames,
    sets: manifestSets,
  };

  const manifestJson = JSON.stringify(manifest);
  fs.writeFileSync(path.join(OUT_DIR, 'manifest.json'), manifestJson, 'utf8');
  totalBytes += Buffer.byteLength(manifestJson, 'utf8');

  const elapsed = Math.round(performance.now() - started);
  const mb = (totalBytes / (1024 * 1024)).toFixed(2);
  console.log(
    `Generated ${totalIcons} icons across ${manifestSets.length} sets (${manifest.totalStyles} style shards, ${mb} MB raw) in ${elapsed}ms -> public/icons-data/`
  );
  for (const s of manifestSets) {
    console.log(`  - ${s.label}: ${s.total} icons (${s.styles.length} styles, ${s.categories.length} categories)`);
  }
  console.log(`  - Animated Solar Linear motions: ${animatedNames.length}`);
}

main();

// Also merge staged upstream open-source icon sets when available.
import { spawnSync } from 'node:child_process';
if (fs.existsSync(path.join(ROOT, 'vendor-sources', 'icons'))) {
  const res = spawnSync(process.execPath, [path.join(ROOT, 'scripts', 'generate-extra-icons.mjs')], {
    stdio: 'inherit',
  });
  if (res.status !== 0) process.exit(res.status ?? 1);
}
