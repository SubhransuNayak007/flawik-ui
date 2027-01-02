#!/usr/bin/env node
/**
 * Shallow-clones curated, license-verified mobile UI repos into `vendor-sources/`
 * (already gitignored). Idempotent: skips already-present folders.
 */
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const VENDOR = path.join(ROOT, 'vendor-sources');

const REPOS = [
  // iOS Native (MIT / BSD-2-Clause)
  { group: 'ios', repo: 'EmergeTools/Pow' },
  { group: 'ios', repo: 'exyte/PopupView' },
  { group: 'ios', repo: 'nathantannar4/Transmission' },
  { group: 'ios', repo: 'twostraws/Inferno' },
  { group: 'ios', repo: 'twostraws/Vortex' },
  { group: 'ios', repo: 'SwiftUIX/SwiftUIX' },

  // Android Native (MIT / Apache-2.0)
  { group: 'android', repo: 'composablehorizons/compose-unstyled' },
  { group: 'android', repo: 'jordond/materialkolor' },
  { group: 'android', repo: 'chrisbanes/haze' },
  { group: 'android', repo: 'Kyant0/AndroidLiquidGlass' },
  { group: 'android', repo: 'kizitonwose/Calendar' },
  { group: 'android', repo: 'Calvin-LL/Reorderable' },
  { group: 'android', repo: 'skydoves/Cloudy' },

  // React Native & Expo (MIT / Apache-2.0) — reusables, gluestack, tamagui already staged
  { group: 'mobile', repo: 'callstack/liquid-glass' },
  { group: 'mobile', repo: 'lodev09/react-native-true-sheet' },
  { group: 'mobile', repo: 'nandorojo/zeego' },
  { group: 'mobile', repo: 'nandorojo/burnt' },
  { group: 'mobile', repo: 'heroui-inc/heroui-native' },

  // Flutter (MIT / Apache-2.0)
  { group: 'flutter', repo: 'nank1ro/flutter-shadcn-ui' },
  { group: 'flutter', repo: 'sdegenaar/liquid_glass_widgets' },
  { group: 'flutter', repo: 'whynotmake-it/flutter_liquid_glass' },
  { group: 'flutter', repo: 'woltapp/wolt_modal_sheet' },
  { group: 'flutter', repo: 'berkaycatak/adaptive_platform_ui' },

  // Design Tokens & Color Engines & iOS DESIGN.md (MIT / Apache-2.0)
  { group: 'tokens', repo: 'meliwat/awesome-ios-design-md' },
  { group: 'tokens', repo: 'radix-ui/colors' },
  { group: 'tokens', repo: 'material-foundation/material-color-utilities' },

  // Production Mobile Design Systems (MIT)
  { group: 'systems', repo: 'SchweizerischeBundesbahnen/mobile-ios-design-swiftui' },
  { group: 'systems', repo: 'shopify/restyle' },
  { group: 'systems', repo: 'exyte/chat' },
];

async function cloneOne({ group, repo }) {
  const folder = repo.replace('/', '__');
  const dest = path.join(VENDOR, group, folder);
  if (fs.existsSync(path.join(dest, '.git'))) {
    return { repo, status: 'skipped', dest };
  }
  fs.mkdirSync(path.join(VENDOR, group), { recursive: true });
  try {
    await execFileAsync('git', [
      'clone', '--depth', '1', '--single-branch', '--filter=blob:none',
      `https://github.com/${repo}.git`,
      dest,
    ], { timeout: 120000 });
    return { repo, status: 'cloned', dest };
  } catch (err) {
    // Fallback without blob filter if server rejects
    try {
      fs.rmSync(dest, { recursive: true, force: true });
      await execFileAsync('git', [
        'clone', '--depth', '1', '--single-branch',
        `https://github.com/${repo}.git`,
        dest,
      ], { timeout: 120000 });
      return { repo, status: 'cloned-full', dest };
    } catch (err2) {
      return { repo, status: 'failed', error: (err2.stderr || err2.message || '').slice(0, 200) };
    }
  }
}

async function runPool(items, limit, fn) {
  const results = new Array(items.length);
  let i = 0;
  async function worker() {
    while (i < items.length) {
      const idx = i++;
      results[idx] = await fn(items[idx]);
      console.log(`  [${results[idx].status}] ${results[idx].repo}${results[idx].error ? ` — ${results[idx].error}` : ''}`);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}

async function main() {
  console.log(`Staging ${REPOS.length} approved permissive repos (shallow, --depth 1)...`);
  const results = await runPool(REPOS, 6, cloneOne);
  const counts = results.reduce((acc, r) => {
    acc[r.status] = (acc[r.status] || 0) + 1;
    return acc;
  }, {});
  console.log('\nDONE:', JSON.stringify(counts));
}

main().catch((e) => { console.error(e); process.exit(1); });
