#!/usr/bin/env node
/**
 * Wave 2 staging script: shallow-clones ALL remaining 51 license-approved
 * permissive repositories into gitignored `vendor-sources/`.
 * Uses `--filter=blob:none --depth 1 --single-branch` and sparse checkout
 * for mega-monorepos (`expo/expo`, `google/material-design-icons`).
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
  // iOS Native
  { group: 'ios', repo: 'kean/Nuke' },
  { group: 'ios', repo: 'siteline/swiftui-introspect' },
  { group: 'ios', repo: 'SFSafeSymbols/SFSafeSymbols' },
  // Android Native
  { group: 'android', repo: 'material-components/material-components-android' },
  { group: 'android', repo: 'MohamedRejeb/Calf' },
  { group: 'android', repo: 'patrykandpatrick/vico' },
  { group: 'android', repo: 'saket/telephoto' },
  // React Native & Expo
  { group: 'mobile', repo: 'expo/expo', sparse: ['packages/expo-ui'] },
  { group: 'mobile', repo: 'uni-stack/uniwind' },
  { group: 'mobile', repo: 'nativewind/nativewind' },
  { group: 'mobile', repo: 'wcandillon/react-native-skia' },
  { group: 'mobile', repo: 'mkuczera/react-native-haptic-feedback' },
  { group: 'mobile', repo: 'software-mansion/react-native-reanimated' },
  { group: 'mobile', repo: 'software-mansion/react-native-gesture-handler' },
  // Flutter
  { group: 'flutter', repo: 'duobaseio/forui' },
  { group: 'flutter', repo: 'sunarya-thito/shadcn_flutter' },
  { group: 'flutter', repo: 'rydmike/flex_color_scheme' },
  { group: 'flutter', repo: 'btwld/mix' },
  { group: 'flutter', repo: 'btwld/remix' },
  { group: 'flutter', repo: 'imaNNeo/fl_chart' },
  { group: 'flutter', repo: 'rive-app/rive-flutter' },
  // Design Tokens & Color Engines
  { group: 'tokens', repo: 'style-dictionary/style-dictionary' },
  { group: 'tokens', repo: 'terrazzoapp/terrazzo' },
  { group: 'tokens', repo: 'tokens-studio/figma-plugin' },
  { group: 'tokens', repo: 'tokens-studio/sd-transforms' },
  { group: 'tokens', repo: 'tokens-bruecke/figma-plugin' },
  { group: 'tokens', repo: 'adobe/leonardo' },
  { group: 'tokens', repo: 'color-js/color.js' },
  // Production Design Systems
  { group: 'systems', repo: 'skyscanner/backpack-ios' },
  { group: 'systems', repo: 'skyscanner/backpack-android' },
  { group: 'systems', repo: 'microsoft/fluentui-apple' },
  { group: 'systems', repo: 'microsoft/fluentui-android' },
  { group: 'systems', repo: 'Orange-OpenSource/ouds-ios' },
  { group: 'systems', repo: 'Orange-OpenSource/ouds-android' },
  { group: 'systems', repo: 'leboncoin/spark-ios' },
  { group: 'systems', repo: 'leboncoin/spark-android' },
  { group: 'systems', repo: 'SchweizerischeBundesbahnen/design_system_flutter' },
  { group: 'systems', repo: 'wix/react-native-ui-lib' },
  { group: 'systems', repo: 'callstack/react-native-paper' },
  { group: 'systems', repo: 'ant-design/ant-design-mobile' },
  // App Templates & Reference Apps
  { group: 'templates', repo: 'android/nowinandroid' },
  { group: 'templates', repo: 'pointfreeco/isowords' },
  { group: 'templates', repo: 'bluesky-social/social-app' },
  { group: 'templates', repo: 'infinitered/ignite' },
  { group: 'templates', repo: 'obytes/react-native-template-obytes' },
  { group: 'templates', repo: 'gskinnerteam/flutter-wonderous-app' },
  { group: 'templates', repo: 'flutter/samples', sparse: ['material_3_demo', 'animations', 'navigation_and_routing'] },
  // UI Kits & Icons
  { group: 'tokens', repo: 'uladluch/figma-to-swiftui' },
  { group: 'icons', repo: 'google/material-design-icons', sparse: ['symbols/web/add', 'symbols/web/home', 'symbols/web/favorite', 'symbols/web/settings', 'symbols/web/search'] },
  { group: 'icons', repo: 'phosphor-icons/swift' },
  { group: 'icons', repo: 'phosphor-icons/flutter' },
];

async function cloneOne({ group, repo, sparse }) {
  const folder = repo.replace('/', '__');
  const dest = path.join(VENDOR, group, folder);
  if (fs.existsSync(path.join(dest, '.git'))) {
    return { repo, status: 'skipped' };
  }
  fs.mkdirSync(path.join(VENDOR, group), { recursive: true });
  try {
    const args = ['clone', '--depth', '1', '--single-branch', '--filter=blob:none'];
    if (sparse?.length) args.push('--sparse');
    args.push(`https://github.com/${repo}.git`, dest);
    await execFileAsync('git', args, { timeout: 180000 });
    if (sparse?.length) {
      await execFileAsync('git', ['-C', dest, 'sparse-checkout', 'set', ...sparse], { timeout: 60000 });
    }
    return { repo, status: sparse?.length ? 'cloned-sparse' : 'cloned' };
  } catch (err) {
    try {
      fs.rmSync(dest, { recursive: true, force: true });
      await execFileAsync('git', [
        'clone', '--depth', '1', '--single-branch',
        `https://github.com/${repo}.git`, dest,
      ], { timeout: 180000 });
      return { repo, status: 'cloned-full' };
    } catch (err2) {
      return { repo, status: 'failed', error: (err2.stderr || err2.message || '').replace(/\s+/g, ' ').slice(0, 180) };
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
  console.log(`Staging ALL ${REPOS.length} remaining approved permissive repos...`);
  const results = await runPool(REPOS, 6, cloneOne);
  const counts = results.reduce((acc, r) => {
    acc[r.status] = (acc[r.status] || 0) + 1;
    return acc;
  }, {});
  console.log('\nDONE:', JSON.stringify(counts));
  const failed = results.filter((r) => r.status === 'failed');
  if (failed.length) {
    console.log('FAILED:', failed.map((f) => `${f.repo}: ${f.error}`).join('\n'));
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
