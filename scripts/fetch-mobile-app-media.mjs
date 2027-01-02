#!/usr/bin/env node
/**
 * Fetches official iOS App Store icon & screenshot preview URLs for all 200
 * mobile DESIGN.md guides via Apple's public iTunes Search API.
 *
 * Writes `docs/mobile-app-media.json` (metadata + CDN URLs only; zero
 * redistributed copyrighted binaries committed to the repo).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MANIFEST_PATH = path.join(ROOT, 'public', 'mobile-data', 'manifest.json');
const OUT_PATH = path.join(ROOT, 'docs', 'mobile-app-media.json');

// Targeted search overrides where bare names are ambiguous on the US App Store
const QUERY_OVERRIDES = {
  'social-x-twitter': 'X Twitter',
  'social-gas': 'Gas App',
  'video-max': 'Max Stream HBO',
  'dating-match': 'Match Dating App',
  'dating-hinge': 'Hinge Dating App',
  'dating-raya': 'Raya Membership',
  'dating-the-league': 'The League Dating',
  'music-tidal': 'TIDAL Music',
  'music-amazon-music': 'Amazon Music',
  'finance-cash-app': 'Cash App',
  'finance-apple-wallet': 'Apple Wallet',
  'video-apple-tv': 'Apple TV',
  'fitness-apple-fitness': 'Apple Fitness',
  'travel-apple-maps': 'Apple Maps',
  'productivity-things-3': 'Things 3',
  'productivity-apple-notes': 'Apple Notes',
  'messaging-imessage': 'Messages Apple',
  'messaging-signal': 'Signal Private Messenger',
  'messaging-telegram': 'Telegram Messenger',
  'messaging-whatsapp': 'WhatsApp Messenger',
  'finance-chase': 'Chase Mobile',
  'finance-wise': 'Wise Transfer',
  'finance-monzo': 'Monzo Bank',
  'finance-nubank': 'Nubank',
  'finance-revolut': 'Revolut',
  'food-cava': 'CAVA',
  'food-sweetgreen': 'sweetgreen',
  'food-doordash': 'DoorDash',
  'misc-arc-search': 'Arc Search',
};

const GENRE_HINTS = {
  Dating: /social|lifestyle|dating/i,
  Finance: /finance|shopping|business/i,
  Fitness: /health|fitness|sports/i,
  Food: /food|drink|lifestyle/i,
  Messaging: /social|productivity|utilities/i,
  Music: /music|audio|entertainment/i,
  Productivity: /productivity|business|utilities|reference/i,
  Social: /social|photo|video|entertainment/i,
  Travel: /travel|navigation|lifestyle/i,
  Video: /entertainment|video|sports|photo/i,
};

function norm(s = '') {
  return String(s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function scoreResult(item, targetName, category) {
  if (!item?.screenshotUrls?.length) return -100;
  const tn = norm(item.trackName);
  const query = norm(targetName);
  let score = 0;

  if (tn === query) score += 120;
  else if (tn.startsWith(`${query} `) || tn.startsWith(`${query}:`) || tn.startsWith(`${query}-`)) score += 95;
  else if (tn.startsWith(query)) score += 75;
  else if (tn.includes(query)) score += 45;
  else {
    const words = query.split(' ').filter(Boolean);
    const hits = words.filter((w) => tn.includes(w)).length;
    if (hits === words.length && words.length > 0) score += 40;
    else score -= 30;
  }

  const genreRe = GENRE_HINTS[category];
  if (genreRe && genreRe.test(`${item.primaryGenreName || ''} ${(item.genres || []).join(' ')}`)) {
    score += 22;
  }

  // Prefer established, widely-rated real apps over knockoffs
  const ratings = Number(item.userRatingCount || 0);
  if (ratings > 100000) score += 35;
  else if (ratings > 10000) score += 25;
  else if (ratings > 1000) score += 15;
  else if (ratings > 100) score += 5;

  // Prefer crisp portrait screenshots (usually 4+ available)
  score += Math.min(item.screenshotUrls.length, 6) * 2;
  return score;
}

function sizeShot(url, width = 392) {
  if (!url) return url;
  // mzstatic serves clean resized WebP/JPEG via suffix pattern (preserve original aspect ratio)
  return url.replace(/\/\d+x\d+(?:bb)?\.(?:png|jpg|jpeg|webp)$/i, `/${width}x0w.webp`);
}

function sizeIcon(url) {
  if (!url) return url;
  return url.replace(/\/\d+x\d+bb\.(?:png|jpg|jpeg|webp)$/i, '/256x256bb.webp');
}

async function fetchOne(guide) {
  const term = QUERY_OVERRIDES[guide.slug] || guide.name;
  const countries = ['us', 'gb'];
  for (const country of countries) {
    const url = `https://itunes.apple.com/search?term=${encodeURIComponent(term)}&entity=software&limit=8&country=${country}`;
    for (let attempt = 0; attempt < 4; attempt++) {
      try {
        const res = await fetch(url, { signal: AbortSignal.timeout(12000) });
        if (res.status === 429 || res.status === 403 || res.status === 503) {
          const ra = Number(res.headers.get('retry-after') || 0);
          const waitMs = Math.max(15000, (ra > 0 ? ra + 5 : 22 * (attempt + 1)) * 1000);
          console.log(`  [${res.status}] Waiting ${Math.round(waitMs / 1000)}s before retrying ${guide.name}...`);
          await new Promise((r) => setTimeout(r, waitMs));
          continue;
        }
        if (!res.ok) break;
        const data = await res.json();
        const results = Array.isArray(data?.results) ? data.results : [];
        if (!results.length) break;
        const ranked = results
          .map((r) => ({ r, score: scoreResult(r, guide.name, guide.category) }))
          .sort((a, b) => b.score - a.score);
        const best = ranked[0];
        if (!best || best.score < 20) break;
        const r = best.r;
        return {
          appName: r.trackName,
          artist: r.artistName || '',
          appStoreUrl: r.trackViewUrl || '',
          rating: typeof r.averageUserRating === 'number' ? Number(r.averageUserRating.toFixed(1)) : null,
          ratingCount: Number(r.userRatingCount || 0),
          icon: sizeIcon(r.artworkUrl512 || r.artworkUrl100 || ''),
          screenshots: (r.screenshotUrls || []).slice(0, 5).map((u) => sizeShot(u, 460)),
        };
      } catch {
        await new Promise((r) => setTimeout(r, 2000 * (attempt + 1)));
      }
    }
  }
  return null;
}

function saveProgress(apps, totalGuides) {
  const totalMatched = Object.values(apps).filter((a) => a?.screenshots?.length).length;
  fs.writeFileSync(
    OUT_PATH,
    JSON.stringify(
      {
        updatedAt: new Date().toISOString(),
        source: 'Apple iTunes Search API (official App Store CDN links)',
        totalGuides,
        totalMatched,
        apps,
      },
      null,
      2,
    ),
  );
  return totalMatched;
}

async function main() {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  const guides = manifest.guides || [];

  let existing = {};
  if (fs.existsSync(OUT_PATH)) {
    try {
      existing = JSON.parse(fs.readFileSync(OUT_PATH, 'utf8')).apps || {};
    } catch {
      existing = {};
    }
  }

  const apps = { ...existing };
  const todo = guides.filter((g) => !apps[g.slug]?.screenshots?.length);
  console.log(`Fetching App Store media for ${todo.length} remaining of ${guides.length} apps (${Object.keys(apps).length} cached)...`);

  let done = 0;
  let found = 0;

  for (const g of todo) {
    const hit = await fetchOne(g);
    if (hit) {
      apps[g.slug] = hit;
      found++;
    }
    done++;
    if (done % 10 === 0 || done === todo.length) {
      const matched = saveProgress(apps, guides.length);
      console.log(`Progress: ${done}/${todo.length} checked, +${found} new (${matched}/${guides.length} total)`);
    }
    await new Promise((r) => setTimeout(r, 3400));
  }

  const totalMatched = saveProgress(apps, guides.length);
  console.log(`Saved ${OUT_PATH}: ${totalMatched}/${guides.length} apps matched with real App Store screenshots.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
