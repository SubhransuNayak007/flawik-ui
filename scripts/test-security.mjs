#!/usr/bin/env node
/**
 * Automated security & integrity tests for Flawik:
 *  - CLI slug validation, path traversal containment, npm dependency allowlist
 *  - Runtime SVG sanitizer (scripts, styles, foreignObject, base64 images, handlers, javascript: URIs)
 *  - Icon shard static cleanliness (0 <style>, 0 <script>, 0 base64 <image>, 0 on* handlers)
 *  - Elements srcDoc CSP & </style> breakout escaping
 *  - api/clip.js path traversal rejection, prefix normalization, and graceful bad-URL handling
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  fetchRegistryItem,
  listAllRegistryNames,
  validateRelativeSource,
  validateSlug,
} from '../cli/src/utils/registry.js';
import { sanitizeSvg } from '../src/components/icons/sanitizeSvg.js';
import { buildElementSrcDoc } from '../src/components/dashboard/elementsCache.js';
import { GET as clipGet } from '../api/clip.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// 1. CLI validators
assert.equal(validateSlug('soft-aurora'), 'soft-aurora');
assert.equal(validateSlug('liquid-todo'), 'liquid-todo');
for (const bad of ['../../package.json', 'a/b', 'foo;whoami', '--all', 'UPPER', '', 'a..b']) {
  assert.throws(() => validateSlug(bad), `Expected validateSlug to reject "${bad}"`);
}
assert.equal(validateRelativeSource('src/components/ui/Button.jsx'), 'src/components/ui/Button.jsx');
for (const bad of ['../../etc/passwd', '/abs/file.js', 'src\\bad.js', 'https://evil.test/x.js', '']) {
  assert.throws(() => validateRelativeSource(bad), `Expected validateRelativeSource to reject "${bad}"`);
}

// 2. All registry items match slug, relative source, and npm specifier allowlists
const NPM_SPEC_RE = /^(?:@[a-z0-9][a-z0-9._-]*\/)?[a-z0-9][a-z0-9._-]*(?:@[a-z0-9][a-z0-9.+_-]*)?$/i;
const allNames = await listAllRegistryNames({});
assert.ok(allNames.length > 0, 'Expected non-empty registry');
assert.ok(!allNames.includes('schema') && !allNames.includes('index'), 'schema/index must not be listed as components');
for (const name of allNames) {
  const item = await fetchRegistryItem(name, {});
  for (const dep of item.npmDependencies || []) {
    assert.ok(NPM_SPEC_RE.test(dep), `Unsafe npm dependency "${dep}" in ${name}`);
  }
  for (const dep of item.registryDependencies || []) {
    validateSlug(dep);
  }
  for (const f of item.files || []) {
    validateRelativeSource(f.source);
  }
}

// 3. Runtime SVG sanitizer
const dirty =
  '<svg><script>alert(1)</script><script/><style>:root{filter:none}</style>' +
  '<foreignObject><div/></foreignObject>' +
  '<image href="data:image/png;base64,AAAA"/>' +
  '<path d="M0 0" onclick="evil()" onmouseover=bad() xlink:href="javascript:alert(1)"/></svg>';
const clean = sanitizeSvg(dirty);
assert.ok(!/<script|<style|<foreignObject|<image|onclick|onmouseover|javascript:/i.test(clean), `Dirty SVG survived: ${clean}`);
assert.ok(clean.includes('<path d="M0 0"'), 'Valid SVG primitive must be preserved');

// 4. Icon shards on disk are clean
const iconDir = path.join(ROOT, 'public', 'icons-data');
for (const file of fs.readdirSync(iconDir)) {
  if (!file.endsWith('.json') || file === 'manifest.json') continue;
  const rows = JSON.parse(fs.readFileSync(path.join(iconDir, file), 'utf8'));
  for (const row of rows) {
    const body = row[4] || '';
    assert.ok(!/<style\b/i.test(body), `<style> found in ${file}:${row[0]}`);
    assert.ok(!/<script\b/i.test(body), `<script> found in ${file}:${row[0]}`);
    assert.ok(!/<image\b[^>]*data:image\//i.test(body), `base64 <image> found in ${file}:${row[0]}`);
    assert.ok(!/\son[a-z]+\s*=/i.test(body), `inline event handler found in ${file}:${row[0]}`);
  }
}

// 5. elementsCache srcDoc CSP & </style> breakout escaping
const srcDoc = buildElementSrcDoc({
  category: 'u-buttons',
  html: '<button>Hi</button>',
  css: '.x{color:red}</style><script>alert(1)</script>',
});
assert.ok(srcDoc.includes('http-equiv="Content-Security-Policy"'), 'srcDoc must include CSP meta');
assert.ok(!srcDoc.includes('</style><script>'), 'srcDoc must escape </style> breakout');

// 6. api/clip.js rejects path traversal and returns 404/503 cleanly
const badClipRes = await clipGet(new Request('https://flawik.ui/api/clip?key=../../secret'));
assert.equal(badClipRes.status, 404);
const okClipNoEnv = await clipGet(new Request('https://flawik.ui/api/clip?key=bento/liquid-todo.mp4'));
assert.equal(okClipNoEnv.status, 503);

console.log(`All security & integrity tests passed (${allNames.length} registry items, all icon shards clean).`);
