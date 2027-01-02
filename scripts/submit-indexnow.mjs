#!/usr/bin/env node
/**
 * Optional IndexNow submission helper for Bing, Yandex, Naver, Seznam, and Yep.
 * Note: Google Search does NOT support IndexNow (through Dec 2026); submit
 * sitemap.xml directly in Google Search Console for Google discovery.
 *
 * Usage:
 *   INDEXNOW_KEY=<your-hex-key> node scripts/submit-indexnow.mjs
 * Make sure public/<INDEXNOW_KEY>.txt contains ONLY <INDEXNOW_KEY>.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_URL } from '../src/lib/pageMeta.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const KEY = (process.env.INDEXNOW_KEY || '').trim();
const DRY_RUN = process.argv.includes('--dry-run');

if (!KEY && !DRY_RUN) {
  console.error('Missing INDEXNOW_KEY env var. Pass --dry-run to preview payload without sending.');
  process.exit(1);
}

const sitemapPath = path.join(ROOT, 'dist', 'sitemap.xml');
if (!fs.existsSync(sitemapPath)) {
  console.error('dist/sitemap.xml not found. Run npm run build first.');
  process.exit(1);
}

const xml = fs.readFileSync(sitemapPath, 'utf8');
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const host = new URL(SITE_URL).host;

const payload = {
  host,
  key: KEY || '<INDEXNOW_KEY>',
  keyLocation: `${SITE_URL}/${KEY || '<INDEXNOW_KEY>'}.txt`,
  urlList: urls.slice(0, 10000),
};

if (DRY_RUN) {
  console.log(`IndexNow dry-run: ${payload.urlList.length} URLs ready for host "${host}".`);
  console.log(`Sample: ${payload.urlList.slice(0, 5).join(', ')}`);
  process.exit(0);
}

const keyFile = path.join(ROOT, 'public', `${KEY}.txt`);
if (!fs.existsSync(keyFile)) {
  console.error(`Key verification file missing: ${keyFile}`);
  process.exit(1);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

console.log(`IndexNow HTTP ${res.status} (${payload.urlList.length} URLs submitted for ${host}).`);
if (!res.ok) {
  console.error(await res.text());
  process.exit(1);
}
