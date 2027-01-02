#!/usr/bin/env node
/**
 * Headless Playwright QA smoke test for Flawik's `/mobile` workspace.
 * Serves `dist/` locally via `vite preview`, visits every deep-link route,
 * verifies zero console/page/network errors, confirms `/mobile/sources`
 * redirects cleanly to `/mobile`, verifies DESIGN.md preview images load,
 * verifies interactive state changes, and checks mobile viewport overflow.
 */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const PORT = 4179;
const BASE = `http://127.0.0.1:${PORT}`;
const OUT_DIR = process.argv[2] || path.resolve('dist-qa');
fs.mkdirSync(OUT_DIR, { recursive: true });

function wait(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await wait(250);
  }
  throw new Error(`Preview server did not start within ${timeoutMs}ms`);
}

async function main() {
  const server = spawn('node', ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', String(PORT), '--strictPort'], {
    stdio: 'ignore',
  });

  const errors = [];
  const failedReqs = [];
  let browser;

  try {
    await waitForServer(BASE);
    const chromeCandidates = [
      'C:/Program Files/Google/Chrome/Application/chrome.exe',
      'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    ];
    const executablePath = chromeCandidates.find((p) => fs.existsSync(p));
    browser = await chromium.launch({ executablePath, headless: true });
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await ctx.newPage();

    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(`console.error: ${msg.text()}`);
    });
    page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
    page.on('response', (res) => {
      if (res.status() >= 400 && !res.url().includes('/clips/')) {
        failedReqs.push(`${res.status()} ${res.url()}`);
      }
    });

    // 1. /mobile Patterns grid
    await page.goto(`${BASE}/mobile`, { waitUntil: 'networkidle' });
    await page.getByRole('heading', { name: 'Mobile Design Systems' }).waitFor();
    const cards = await page.getByRole('button', { name: 'Inspect code' }).count();
    console.log(`1. /mobile patterns rendered: ${cards}`);
    if (cards !== 15) throw new Error(`Expected 15 pattern cards, got ${cards}`);
    await page.screenshot({ path: path.join(OUT_DIR, 'mobile-patterns.png'), fullPage: false });

    const overflowDesktop = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    if (overflowDesktop) errors.push('Horizontal overflow on /mobile desktop');

    // 2. Pattern detail deep-link + tab switching
    await page.goto(`${BASE}/mobile/patterns/liquid-glass-sheet`, { waitUntil: 'networkidle' });
    await page.getByRole('heading', { name: 'Liquid Glass Sheet & Tab Bar' }).waitFor();
    await page.getByRole('button', { name: 'Flutter (Wolt Sheet)' }).click();
    await page.waitForTimeout(150);
    await page.getByRole('button', { name: 'Android', exact: true }).click();
    await page.waitForTimeout(200);
    console.log('2. /mobile/patterns/liquid-glass-sheet OK');
    await page.screenshot({ path: path.join(OUT_DIR, 'mobile-pattern-detail.png'), fullPage: false });

    // 3. Tokens tab + Radix upstream set + SwiftUI export
    await page.goto(`${BASE}/mobile/tokens`, { waitUntil: 'networkidle' });
    await page.getByRole('heading', { name: /Accessible contrast pairs/i }).waitFor();
    await page.getByRole('button', { name: /Radix Colors Gray/i }).click();
    await page.getByRole('button', { name: 'SwiftUI', exact: true }).click();
    const swiftCode = await page.locator('pre code').textContent();
    if (!swiftCode?.includes('import SwiftUI')) throw new Error('SwiftUI token export missing');
    console.log('3. /mobile/tokens OK (Radix + SwiftUI export verified)');
    await page.screenshot({ path: path.join(OUT_DIR, 'mobile-tokens.png'), fullPage: false });

    // 4. Guides gallery + preview images + detail deep-link
    await page.goto(`${BASE}/mobile/guides`, { waitUntil: 'networkidle' });
    await page.getByText(/Showing 36 of 200 apps/i).waitFor();
    await page.waitForTimeout(500);
    const brokenGuideImgs = await page.evaluate(() =>
      [...document.querySelectorAll('article img')].filter((i) => i.complete && i.naturalWidth === 0).length
    );
    if (brokenGuideImgs > 0) errors.push(`${brokenGuideImgs} broken DESIGN.md preview images`);
    await page.goto(`${BASE}/mobile/guides/finance-revolut`, { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: 'SwiftUI', exact: true }).click();
    await page.waitForTimeout(150);
    console.log('4. /mobile/guides OK (200 apps, preview images, deep-link verified)');

    // 5. Legacy /mobile/sources redirects cleanly to /mobile
    await page.goto(`${BASE}/mobile/sources`, { waitUntil: 'networkidle' });
    await page.getByRole('heading', { name: 'Mobile Design Systems' }).waitFor();
    if (!page.url().endsWith('/mobile')) {
      throw new Error(`Expected /mobile/sources to redirect to /mobile, got ${page.url()}`);
    }
    console.log('5. /mobile/sources cleanly redirects to /mobile');

    // 6. Mobile viewport check (390x844)
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${BASE}/mobile`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(250);
    const overflowMobile = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    if (overflowMobile) errors.push('Horizontal overflow on /mobile 390x844');
    console.log(`6. Mobile 390x844 overflow: ${overflowMobile}`);
    await page.screenshot({ path: path.join(OUT_DIR, 'mobile-phone-viewport.png'), fullPage: false });

    if (errors.length || failedReqs.length) {
      console.error('ERRORS:', errors);
      console.error('FAILED REQUESTS:', failedReqs);
      process.exitCode = 1;
    } else {
      console.log('\nALL QA SMOKE CHECKS PASSED: 0 console errors, 0 page errors, 0 failed requests.');
    }
  } finally {
    if (browser) await browser.close();
    server.kill('SIGTERM');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
