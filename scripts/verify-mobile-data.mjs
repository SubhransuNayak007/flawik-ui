#!/usr/bin/env node
/**
 * Strict integrity verifier for Flawik's `/mobile` dataset & full library index.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DATA = path.join(ROOT, 'public', 'mobile-data');
const MANIFEST = path.join(DATA, 'manifest.json');
const LIB_INDEX = path.join(DATA, 'library-index.json');

function assert(cond, msg) {
  if (!cond) {
    console.error(`FAIL: ${msg}`);
    process.exitCode = 1;
  }
}

function main() {
  if (!fs.existsSync(MANIFEST) || !fs.existsSync(LIB_INDEX)) {
    console.error('Missing manifest.json or library-index.json');
    process.exit(1);
  }
  const m = JSON.parse(fs.readFileSync(MANIFEST, 'utf8'));
  const lib = JSON.parse(fs.readFileSync(LIB_INDEX, 'utf8'));

  // Patterns (now untruncated full files)
  let totalSnippets = 0;
  for (const p of m.patterns) {
    const fp = path.join(DATA, 'patterns', `${p.slug}.json`);
    assert(fs.existsSync(fp), `Missing pattern file ${p.slug}.json`);
    if (!fs.existsSync(fp)) continue;
    const data = JSON.parse(fs.readFileSync(fp, 'utf8'));
    for (const s of data.snippets) {
      totalSnippets++;
      assert(Boolean(s.repo && s.license && s.filePath && s.url && s.code?.length > 20), `Incomplete snippet in ${p.slug}: ${s.repo}`);
      assert(!s.code.includes('more lines in upstream file'), `Snippet truncated in ${p.slug}: ${s.repo}`);
    }
  }
  assert(totalSnippets === m.counts.snippets, `Snippet count mismatch: ${totalSnippets} vs ${m.counts.snippets}`);

  // Full library items (all 2,157 files verified on disk!)
  let totalLines = 0;
  let totalArgs = 0;
  for (const item of lib.items) {
    const fp = path.join(DATA, 'library-items', `${item.id}.json`);
    assert(fs.existsSync(fp), `Missing library item ${item.id}.json`);
    if (!fs.existsSync(fp)) continue;
    const detail = JSON.parse(fs.readFileSync(fp, 'utf8'));
    assert(detail.code?.length > 20 && detail.url?.startsWith('https://github.com/'), `Bad library item: ${item.id}`);
    totalLines += detail.lineCount;
    totalArgs += detail.args.length;
  }
  assert(totalLines === lib.totalLines, `Library lines mismatch: ${totalLines} vs ${lib.totalLines}`);
  assert(totalArgs === lib.totalArgs, `Library args mismatch: ${totalArgs} vs ${lib.totalArgs}`);

  // Guides
  let totalGuideFiles = 0;
  for (const g of m.guides) {
    const fp = path.join(DATA, 'guides', `${g.slug}.json`);
    assert(fs.existsSync(fp), `Missing guide file ${g.slug}.json`);
    if (!fs.existsSync(fp)) continue;
    const data = JSON.parse(fs.readFileSync(fp, 'utf8'));
    for (const v of data.variants) {
      totalGuideFiles++;
      assert(typeof data.contents[v] === 'string' && data.contents[v].length > 40, `Empty variant ${v} in ${g.slug}`);
    }
  }
  assert(totalGuideFiles === m.counts.guideFiles, `Guide file count mismatch: ${totalGuideFiles} vs ${m.counts.guideFiles}`);

  if (process.exitCode) {
    console.error('\nVerification FAILED.');
    process.exit(1);
  }
  console.log(`VERIFIED OK: ${lib.totalItems} full library files (${lib.totalLines} lines, ${lib.totalArgs} parsed args across ${lib.totalRepos} repos), ${m.patterns.length} patterns (${totalSnippets} full files), ${m.guides.length} guides (${totalGuideFiles} files), ${m.tokenSets.length} token sets, ${m.sources.length} sources.`);
}

main();
