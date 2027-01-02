#!/usr/bin/env node
/**
 * Generates crisp 640x400 JPEG visual specimen preview images for all 200
 * mobile DESIGN.md guides in `public/mobile-data/guide-images/<slug>.jpg`.
 *
 * Each image is deterministically rendered by headless Chromium from that
 * app's REAL extracted DESIGN.md tokens (canvas, surface, border, accent,
 * gradient, text, muted, font, category, theme, and bottom tab labels).
 * Zero external hotlinks, zero scraped copyrighted artwork.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MANIFEST_PATH = path.join(ROOT, 'public', 'mobile-data', 'manifest.json');
const OUT_DIR = path.join(ROOT, 'public', 'mobile-data', 'guide-images');

function esc(s = '') {
  return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
}

function luminance(hex) {
  if (!hex || !/^#[0-9a-fA-F]{6}$/.test(hex)) return 0.5;
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const lin = (c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

function onColor(hex) {
  return luminance(hex) > 0.45 ? '#0A0A0A' : '#FFFFFF';
}

function hexAlpha(hex, alpha = 0.14) {
  if (!hex || !/^#[0-9a-fA-F]{6}$/.test(hex)) return `rgba(0,122,255,${alpha})`;
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

// Deterministic layout variant per app so adjacent cards feel curated & diverse
function pickVariant(slug) {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = ((h << 5) - h + slug.charCodeAt(i)) | 0;
  return Math.abs(h) % 3; // 0: hero card + tiles, 1: editorial stack, 2: metric/chart cockpit
}

function renderCardHtml(g) {
  const p = g.palette || {};
  const isDark = g.theme === 'dark';
  const canvas = p.canvas || (isDark ? '#0B0B0F' : '#FFFFFF');
  const surfaceLumDiff = Math.abs(luminance(p.surface || '') - luminance(canvas));
  const rawSurface = p.surface || (isDark ? '#16161D' : '#F4F4F6');
  const surface = (luminance(rawSurface) < 0.35) === isDark ? rawSurface : (isDark ? '#16161D' : '#F4F4F6');
  const border = p.border || (isDark ? '#2A2A34' : '#E5E5EA');
  const accent = p.accent || (isDark ? '#4DA3FF' : '#007AFF');
  const accentEnd = p.accentEnd || accent;
  const text = onColor(canvas);
  const surfaceText = onColor(surface);
  const muted = p.muted || (isDark ? '#A1A1AA' : '#52525B');
  const surfaceMuted = luminance(surface) < 0.35 ? '#A1A1AA' : '#52525B';
  const onAccent = onColor(accent);
  const accentLowContrast = Math.abs(luminance(accent) - luminance(canvas)) < 0.12;
  const ctaBorder = accentLowContrast ? `border:1px solid ${border};` : '';
  const ctaBg = accent !== accentEnd
    ? `linear-gradient(125deg, ${accent} 0%, ${accentEnd} 100%)`
    : accent;
  const tabActiveColor = Math.abs(luminance(accent) - luminance(surface)) < 0.12 ? surfaceText : accent;
  void surfaceLumDiff;
  const tabs = (g.tabs && g.tabs.length >= 3 ? g.tabs : ['Home', 'Explore', 'Saved', 'Profile']).slice(0, 4);
  const variant = pickVariant(g.slug);
  const stageBg = isDark ? '#070709' : '#F2F2F5';
  const stageBorder = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.07)';
  const stageText = isDark ? '#FAFAFA' : '#0A0A0A';
  const stageMuted = isDark ? 'rgba(255,255,255,0.56)' : 'rgba(0,0,0,0.52)';
  const bezel = isDark ? '#2E2E36' : '#18181B';
  const swatches = (g.swatches || [canvas, surface, accent]).slice(0, 5);

  const screenBody =
    variant === 0
      ? `
        <div style="margin-top:8px;border-radius:16px;padding:12px;background:${ctaBg};color:${onAccent};box-shadow:0 8px 20px ${hexAlpha(accent, 0.28)}">
          <div style="font-size:8px;font-weight:600;opacity:0.82;letter-spacing:0.02em">${esc(g.category)}</div>
          <div style="margin-top:3px;font-size:15px;font-weight:700;letter-spacing:-0.02em;line-height:1.15">${esc(g.name)}</div>
          <div style="margin-top:10px;display:flex;gap:5px">
            <span style="height:6px;width:54%;border-radius:99px;background:${onAccent};opacity:0.32"></span>
            <span style="height:6px;width:22%;border-radius:99px;background:${onAccent};opacity:0.2"></span>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:8px">
          <div style="border-radius:13px;background:${surface};border:1px solid ${border};padding:9px">
            <div style="width:18px;height:18px;border-radius:6px;background:${hexAlpha(accent, 0.18)};display:flex;align-items:center;justify-content:center">
              <div style="width:8px;height:8px;border-radius:3px;background:${accent}"></div>
            </div>
            <div style="margin-top:9px;height:6px;width:72%;border-radius:99px;background:${text};opacity:0.78"></div>
            <div style="margin-top:4px;height:5px;width:48%;border-radius:99px;background:${muted};opacity:0.45"></div>
          </div>
          <div style="border-radius:13px;background:${surface};border:1px solid ${border};padding:9px">
            <div style="width:18px;height:18px;border-radius:6px;background:${hexAlpha(accentEnd, 0.18)};display:flex;align-items:center;justify-content:center">
              <div style="width:8px;height:8px;border-radius:99px;background:${accentEnd}"></div>
            </div>
            <div style="margin-top:9px;height:6px;width:68%;border-radius:99px;background:${text};opacity:0.78"></div>
            <div style="margin-top:4px;height:5px;width:54%;border-radius:99px;background:${muted};opacity:0.45"></div>
          </div>
        </div>
        <div style="margin-top:8px;border-radius:13px;background:${surface};border:1px solid ${border};padding:9px 10px;display:flex;align-items:center;justify-content:space-between">
          <div style="display:flex;align-items:center;gap:7px;width:75%">
            <div style="width:22px;height:22px;border-radius:99px;background:${hexAlpha(accent, 0.2)};flex-shrink:0"></div>
            <div style="flex:1">
              <div style="height:6px;width:74%;border-radius:99px;background:${text};opacity:0.8"></div>
              <div style="margin-top:4px;height:4px;width:48%;border-radius:99px;background:${muted};opacity:0.4"></div>
            </div>
          </div>
          <div style="width:22px;height:12px;border-radius:99px;background:${accent}"></div>
        </div>
      `
      : variant === 1
        ? `
        <div style="margin-top:8px;border-radius:15px;background:${surface};border:1px solid ${border};padding:10px">
          <div style="height:62px;border-radius:10px;background:linear-gradient(135deg, ${hexAlpha(accent, 0.92)}, ${hexAlpha(accentEnd, 0.55)});display:flex;align-items:flex-end;padding:8px">
            <span style="font-size:10px;font-weight:700;color:${onAccent};letter-spacing:-0.01em">${esc(g.font)}</span>
          </div>
          <div style="margin-top:8px;height:7px;width:76%;border-radius:99px;background:${text};opacity:0.85"></div>
          <div style="margin-top:5px;height:5px;width:54%;border-radius:99px;background:${muted};opacity:0.5"></div>
          <div style="margin-top:9px;height:26px;border-radius:10px;background:${ctaBg};color:${onAccent};display:flex;align-items:center;justify-content:center;font-size:9px;font-weight:700">
            Continue
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;margin-top:8px">
          <div style="border-radius:12px;background:${surface};border:1px solid ${border};padding:8px 10px;display:flex;align-items:center;justify-content:space-between">
            <div style="height:6px;width:52%;border-radius:99px;background:${text};opacity:0.75"></div>
            <div style="height:5px;width:24%;border-radius:99px;background:${accent};opacity:0.9"></div>
          </div>
          <div style="border-radius:12px;background:${surface};border:1px solid ${border};padding:8px 10px;display:flex;align-items:center;justify-content:space-between">
            <div style="height:6px;width:44%;border-radius:99px;background:${text};opacity:0.7"></div>
            <div style="height:5px;width:18%;border-radius:99px;background:${muted};opacity:0.45"></div>
          </div>
        </div>
      `
        : `
        <div style="margin-top:8px;border-radius:16px;background:${surface};border:1px solid ${border};padding:12px">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <span style="font-size:8px;font-weight:600;color:${surfaceMuted}">Overview</span>
            <span style="height:14px;padding:0 7px;border-radius:99px;background:${hexAlpha(accent, 0.16)};color:${tabActiveColor};font-size:7.5px;font-weight:700;display:inline-flex;align-items:center">${esc(g.theme === 'dark' ? 'Dark' : 'Light')}</span>
          </div>
          <div style="margin-top:6px;font-size:20px;font-weight:700;letter-spacing:-0.03em;color:${surfaceText};font-variant-numeric:tabular-nums">Aa 01</div>
          <div style="margin-top:10px;display:flex;align-items:flex-end;gap:5px;height:46px">
            ${[36, 58, 44, 82, 64, 96, 72].map((h, i) => `
              <span style="flex:1;height:${h}%;border-radius:4px 4px 2px 2px;background:${i === 5 ? (accentLowContrast ? surfaceText : ctaBg) : hexAlpha(surfaceText, isDark ? 0.18 : 0.12)}"></span>
            `).join('')}
          </div>
        </div>
        <div style="margin-top:8px;display:flex;gap:6px">
          <div style="flex:1;height:28px;border-radius:99px;background:${ctaBg};${ctaBorder}color:${onAccent};font-size:8.5px;font-weight:700;display:flex;align-items:center;justify-content:center">Primary</div>
          <div style="flex:1;height:28px;border-radius:99px;background:${surface};border:1px solid ${border};color:${surfaceText};font-size:8.5px;font-weight:600;display:flex;align-items:center;justify-content:center">Details</div>
        </div>
        <div style="margin-top:8px;border-radius:12px;background:${surface};border:1px solid ${border};padding:8px 10px;display:flex;align-items:center;gap:8px">
          <div style="width:16px;height:16px;border-radius:5px;background:${accentLowContrast ? surfaceText : accent}"></div>
          <div style="height:5px;width:58%;border-radius:99px;background:${surfaceText};opacity:0.75"></div>
        </div>
      `;

  return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 640px; height: 400px; overflow: hidden;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    background: ${stageBg};
    color: ${stageText};
    position: relative;
  }
  .bg-glow {
    position: absolute;
    inset: 0;
    background:
      radial-gradient(420px 320px at 80% 35%, ${hexAlpha(accent, isDark ? 0.30 : 0.18)}, transparent 72%),
      radial-gradient(320px 260px at 18% 82%, ${hexAlpha(accentEnd, isDark ? 0.16 : 0.10)}, transparent 72%);
  }
  .grid {
    position: relative;
    z-index: 2;
    display: flex;
    width: 100%;
    height: 100%;
    padding: 30px 34px;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
  }
  .left {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    height: 100%;
    justify-content: space-between;
    padding: 6px 0;
  }
  .pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    width: fit-content;
    padding: 5px 11px;
    border-radius: 99px;
    font-size: 11px;
    font-weight: 600;
    background: ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.85)'};
    border: 1px solid ${stageBorder};
    color: ${stageText};
  }
  .dot {
    width: 8px; height: 8px; border-radius: 3px; background: ${accent};
    border: 1px solid ${isDark ? 'rgba(255,255,255,0.22)' : 'rgba(0,0,0,0.16)'};
  }
  .title {
    font-size: 38px;
    font-weight: 700;
    line-height: 1.04;
    letter-spacing: -0.035em;
    color: ${stageText};
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .sub {
    margin-top: 10px;
    font-size: 13.5px;
    color: ${stageMuted};
    font-weight: 500;
  }
  .meta-row {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 16px;
  }
  .chip {
    display: inline-flex;
    align-items: center;
    padding: 4px 10px;
    border-radius: 8px;
    font-size: 11px;
    font-weight: 600;
    background: ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.045)'};
    color: ${stageText};
    border: 1px solid ${stageBorder};
  }
  .swatches {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .sw {
    width: 24px;
    height: 24px;
    border-radius: 8px;
    border: 1px solid ${isDark ? 'rgba(255,255,255,0.18)' : 'rgba(0,0,0,0.12)'};
    box-shadow: 0 2px 6px rgba(0,0,0,0.12);
  }
  .sw-label {
    margin-left: 6px;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 11px;
    color: ${stageMuted};
  }
  .phone-wrap {
    width: 204px;
    height: 368px;
    flex-shrink: 0;
    border-radius: 34px;
    border: 5px solid ${bezel};
    background: ${canvas};
    color: ${text};
    box-shadow: 0 26px 50px -18px rgba(0,0,0,${isDark ? '0.82' : '0.28'});
    display: flex;
    flex-direction: column;
    overflow: hidden;
    position: relative;
    transform: translateY(10px);
  }
  .statusbar {
    height: 28px;
    padding: 6px 14px 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 8.5px;
    font-weight: 700;
  }
  .island {
    width: 50px;
    height: 13px;
    border-radius: 99px;
    background: #000000;
  }
  .screen {
    flex: 1;
    padding: 4px 10px 0;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }
  .screen-title {
    font-size: 13px;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: ${text};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .tabbar {
    height: 40px;
    border-top: 1px solid ${border};
    background: ${isDark ? hexAlpha(surface, 0.9) : hexAlpha('#FFFFFF', 0.92)};
    display: flex;
    align-items: center;
    justify-content: space-around;
    padding: 0 6px 5px;
  }
  .tab {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    font-size: 7px;
    font-weight: 600;
    color: ${muted};
    max-width: 44px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .tab.active {
    color: ${tabActiveColor};
  }
  .tab-dot {
    width: 11px;
    height: 11px;
    border-radius: 3.5px;
    background: currentColor;
    opacity: 0.35;
  }
  .tab.active .tab-dot {
    opacity: 1;
  }
</style>
</head>
<body>
  <div class="bg-glow"></div>
  <div class="grid">
    <div class="left">
      <div class="pill"><span class="dot"></span>${esc(g.category)}</div>
      <div>
        <div class="title">${esc(g.name)}</div>
        <div class="sub">${esc(g.font)} typeface</div>
        <div class="meta-row">
          <span class="chip">${isDark ? 'Dark canvas' : 'Light canvas'}</span>
          <span class="chip">DESIGN.md</span>
        </div>
      </div>
      <div class="swatches">
        ${swatches.map((hex) => `<span class="sw" style="background:${hex}"></span>`).join('')}
        <span class="sw-label">${esc(accent)}</span>
      </div>
    </div>

    <div class="phone-wrap">
      <div class="statusbar">
        <span>9:41</span>
        <span class="island"></span>
        <span>5G</span>
      </div>
      <div class="screen">
        <div class="screen-title">${esc(g.name)}</div>
        ${screenBody}
      </div>
      <div class="tabbar">
        ${tabs.map((t, i) => `
          <div class="tab ${i === 0 ? 'active' : ''}">
            <span class="tab-dot"></span>
            <span>${esc(t)}</span>
          </div>
        `).join('')}
      </div>
    </div>
  </div>
</body>
</html>`;
}

async function main() {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  fs.rmSync(OUT_DIR, { recursive: true, force: true });
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const candidates = [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  ];
  const executablePath = candidates.find((p) => fs.existsSync(p));
  const browser = await chromium.launch({ executablePath, headless: true });

  const guides = manifest.guides || [];
  const CONCURRENCY = 6;
  let done = 0;

  async function worker(slice) {
    const context = await browser.newContext({ viewport: { width: 640, height: 400 }, deviceScaleFactor: 1 });
    const page = await context.newPage();
    for (const g of slice) {
      await page.setContent(renderCardHtml(g), { waitUntil: 'load' });
      await page.screenshot({
        path: path.join(OUT_DIR, `${g.slug}.jpg`),
        type: 'jpeg',
        quality: 86,
      });
      done++;
      if (done % 40 === 0 || done === guides.length) {
        console.log(`Rendered ${done}/${guides.length} DESIGN.md preview images`);
      }
    }
    await context.close();
  }

  const chunkSize = Math.ceil(guides.length / CONCURRENCY);
  const workers = [];
  for (let i = 0; i < CONCURRENCY; i++) {
    const slice = guides.slice(i * chunkSize, (i + 1) * chunkSize);
    if (slice.length) workers.push(worker(slice));
  }
  await Promise.all(workers);
  await browser.close();

  const files = fs.readdirSync(OUT_DIR);
  const totalBytes = files.reduce((s, f) => s + fs.statSync(path.join(OUT_DIR, f)).size, 0);
  console.log(`Done: ${files.length} images, ${(totalBytes / 1024 / 1024).toFixed(2)} MB total.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
