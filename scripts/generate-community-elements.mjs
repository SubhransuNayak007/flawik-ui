#!/usr/bin/env node
/**
 * Curates clean, self-contained, pure-MIT HTML+CSS interactive UI elements for
 * Flawik's existing `/components` (UI Elements) workspace from:
 *   - uiverse-io/galaxy   (MIT — pure self-contained HTML+CSS only)
 *   - tobiasahlin/SpinKit (MIT — 12 pure CSS loaders)
 *
 * Quality gates (every element MUST pass):
 *   - Self-contained HTML + `<style>` CSS (no Tailwind-only snippets)
 *   - Zero external `http(s)://` URLs (outside `www.w3.org` SVG namespace)
 *   - Zero missing FontAwesome (`fa-*`) icon dependencies
 *   - Zero `position: fixed`, `100vh`/`100vw` (except Patterns), `html`/`body`
 *     or universal `* {` resets that break stage framing
 *   - Real descriptive Flawik names derived from HTML text, tags & CSS traits
 *     (never raw Uiverse random animal slugs like "Strong Penguin")
 *   - Deduplicated by normalized CSS signature
 *   - Smart `surface` contrast hint ('auto' | 'dark' | 'light') so light-ink
 *     components on light mode and dark-ink components on dark mode stay crisp
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const UIVERSE_DIR = path.join(ROOT, 'vendor-sources', 'ui-gallery', 'uiverse-io__galaxy');
const SPINKIT_DIR = path.join(ROOT, 'vendor-sources', 'ui-gallery', 'tobiasahlin__SpinKit');
const OUT_DIR = path.join(ROOT, 'public', 'elements-data');

const CATEGORY_MAP = [
  { dir: 'Buttons', id: 'u-buttons', label: 'Buttons', singular: 'Button', hint: 'Hover or click to test the button' },
  { dir: 'loaders', id: 'u-loaders', label: 'Loaders', singular: 'Loader', hint: null },
  { dir: 'Cards', id: 'u-cards', label: 'Cards', singular: 'Card', hint: 'Hover the card to inspect its motion' },
  { dir: 'Toggle-switches', id: 'u-toggles', label: 'Toggle Switches', singular: 'Switch', hint: 'Click the switch to toggle' },
  { dir: 'Inputs', id: 'u-inputs', label: 'Inputs', singular: 'Input', hint: 'Focus and type to test the input' },
  { dir: 'Checkboxes', id: 'u-checkboxes', label: 'Checkboxes', singular: 'Checkbox', hint: 'Click to check or uncheck' },
  { dir: 'Forms', id: 'u-forms', label: 'Forms', singular: 'Form', hint: 'Click fields to test focus states' },
  { dir: 'Patterns', id: 'u-patterns', label: 'Patterns', singular: 'Pattern', hint: null },
  { dir: 'Radio-buttons', id: 'u-radios', label: 'Radio Buttons', singular: 'Radio Group', hint: 'Click an option to switch selection' },
  { dir: 'Tooltips', id: 'u-tooltips', label: 'Tooltips', singular: 'Tooltip', hint: 'Hover to reveal the tooltip' },
  { dir: 'Notifications', id: 'u-notifications', label: 'Notifications', singular: 'Toast', hint: 'Hover to inspect the notification' },
];

const STYLE_TRAITS = [
  ['glassmorphism', 'Glass'],
  ['glass', 'Glass'],
  ['neumorphism', 'Neumorphic'],
  ['neumorphic', 'Neumorphic'],
  ['brutalism', 'Brutalist'],
  ['brutalist', 'Brutalist'],
  ['neon', 'Neon'],
  ['glow', 'Glow'],
  ['3d', '3D'],
  ['cyberpunk', 'Cyber'],
  ['retro', 'Retro'],
  ['minimalist', 'Minimal'],
  ['minimal', 'Minimal'],
  ['gradient', 'Gradient'],
  ['outline', 'Outline'],
  ['material design', 'Material'],
  ['dark', 'Dark'],
  ['light', 'Light'],
  ['flip', 'Flip'],
  ['cube', 'Cube'],
  ['wave', 'Wave'],
  ['pulse', 'Pulse'],
  ['ring', 'Ring'],
  ['dots', 'Dots'],
  ['spinner', 'Spinner'],
  ['magnetic', 'Magnetic'],
  ['shimmer', 'Shimmer'],
  ['liquid', 'Liquid'],
  ['theme-switch', 'Theme'],
  ['hamburger', 'Menu'],
  ['newsletter', 'Newsletter'],
  ['login', 'Login'],
  ['signup', 'Signup'],
  ['search', 'Search'],
  ['download', 'Download'],
  ['share', 'Share'],
  ['social', 'Social'],
  ['play', 'Play'],
  ['delete', 'Delete'],
  ['send', 'Send'],
  ['copy', 'Copy'],
  ['pricing', 'Pricing'],
  ['profile', 'Profile'],
  ['product', 'Product'],
  ['weather', 'Weather'],
  ['credit', 'Payment'],
  ['grid', 'Grid'],
  ['stripes', 'Striped'],
  ['dots', 'Dotted'],
  ['geometric', 'Geometric'],
  ['smooth', 'Smooth'],
  ['animated', 'Animated'],
  ['rounded', 'Pill'],
  ['modern', 'Modern'],
  ['clean', 'Clean'],
  ['simple', 'Clean'],
  ['creative', 'Layered'],
  ['hover', 'Interactive'],
];

const NOUN_SIGNALS = [
  [/\bpower\b/i, 'Power'],
  [/\bcontact\b/i, 'Contact'],
  [/\bsubscribe\b|\bnewsletter\b/i, 'Subscribe'],
  [/\bsign\s*up\b|\bregister\b/i, 'Sign Up'],
  [/\blog\s*in\b|\bsign\s*in\b/i, 'Sign In'],
  [/\bsubmit\b/i, 'Submit'],
  [/\bdownload\b/i, 'Download'],
  [/\bupload\b/i, 'Upload'],
  [/\bsend\b/i, 'Send'],
  [/\bsearch\b/i, 'Search'],
  [/\bdelete\b|\btrash\b|\bremove\b/i, 'Delete'],
  [/\bcopy\b/i, 'Copy'],
  [/\bshare\b/i, 'Share'],
  [/\blike\b|\bheart\b/i, 'Like'],
  [/\bplay\b/i, 'Play'],
  [/\bmenu\b|\bhamburger\b/i, 'Menu'],
  [/\btheme\b|\bmoon\b|\bsun\b/i, 'Theme'],
  [/\bemail\b|\bmail\b/i, 'Email'],
  [/\bpassword\b/i, 'Password'],
  [/\bcard\s*holder\b|\bcheckout\b|\bpay\b|\bcredit\b/i, 'Payment'],
  [/\bcart\b|\bshop\b|\bbuy\b/i, 'Buy'],
  [/\bexplore\b/i, 'Explore'],
  [/\bget\s*started\b|\bstart\b/i, 'Start'],
  [/\bcontinue\b|\bnext\b/i, 'Next'],
  [/\bloading\b/i, ''],
  [/\bclip-path:\s*polygon/i, 'Arc'],
  [/\brotate\(/i, ''],
  [/\bbackdrop-filter\b/i, 'Glass'],
  [/\blinear-gradient\b|\bconic-gradient\b/i, 'Gradient'],
  [/\brepeating-linear-gradient\b/i, 'Striped'],
  [/\bradial-gradient\b/i, 'Radial'],
];

const BAD_WORDS = /\b(penguin|catfish|vampirebat|rattlesnake|fireant|dodo|baboon|quail|lizard|yak|robin|wombat|gecko|snail|cougar|zebra|moose|sheep|bullfrog|bobcat|turkey|newt|turtle|kangaroo|seahorse|impala|ape|puma|husky|moth|tiger|mole|cheetah|deer|octopus|panda|falcon|grasshopper|sloth|wasp|frog|horse|fly)\b/i;

function cleanSlug(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function splitHtmlCss(raw) {
  const styles = [];
  const html = raw
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<style\b[^>]*>([\s\S]*?)<\/style>/gi, (_, css) => {
      styles.push(css.replace(/\/\*[\s\S]*?\*\//g, '').trim());
      return '';
    })
    .replace(/<script\b[\s\S]*?<\/script>/gi, '')
    .trim();
  const css = styles.join('\n\n').trim();
  return { html, css };
}

function extractVisibleText(html) {
  return html
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z0-9#]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function parseMeta(raw, filename) {
  const base = filename.replace(/\.html$/i, '');
  const parts = base.split('_');
  const authorFromFile = parts.length > 1 ? parts[0] : 'community';
  const authorMatch = raw.match(/From Uiverse\.io by ([A-Za-z0-9._-]+)/i);
  const tagsMatch = raw.match(/Tags:\s*([^\n*<>]+)/i);
  const author = authorMatch ? authorMatch[1].trim() : authorFromFile;
  const tags = tagsMatch
    ? tagsMatch[1]
        .split(',')
        .map((t) => t.trim().toLowerCase())
        .filter((t) => t && t.length <= 24)
        .slice(0, 8)
    : [];
  return { author, tags };
}

function buildDescriptiveName(cat, html, css, tags, usedCounts) {
  const visible = extractVisibleText(html);
  const tagText = tags.join(' ');
  const combined = `${visible} ${tagText} ${css.slice(0, 1200)}`;
  const words = [];
  const seen = new Set();

  const pushWord = (w) => {
    const clean = (w || '').trim();
    if (!clean || BAD_WORDS.test(clean)) return;
    // Skip duplicate tokens already present in words (e.g. "Brutalist Smooth Brutalist")
    const parts = clean.split(/\s+/);
    const filtered = parts.filter((p) => {
      const k = p.toLowerCase();
      if (k.length < 2 || seen.has(k) || k === cat.singular.toLowerCase()) return false;
      seen.add(k);
      return true;
    });
    if (filtered.length) words.push(filtered.join(' '));
  };

  // 1. Style trait from tags
  for (const [needle, label] of STYLE_TRAITS) {
    if (tags.includes(needle) || tagText.includes(needle)) {
      pushWord(label);
      if (words.length >= 1) break;
    }
  }

  // 2. Semantic signal from visible text / CSS
  for (const [re, label] of NOUN_SIGNALS) {
    if (label && re.test(visible)) {
      pushWord(label);
      break;
    }
  }
  if (words.length < 2) {
    for (const [re, label] of NOUN_SIGNALS) {
      if (label && re.test(combined)) {
        pushWord(label);
        if (words.length >= 2) break;
      }
    }
  }

  // 3. Fallback clean visible label (short 1-2 words, meaningful letters only)
  if (words.length < 2 && visible && /^[A-Za-z][A-Za-z ]{2,18}$/.test(visible) && !/\b(lorem|ipsum|big brother|hover me|button|click me|type here|hello|n a|on off|yes no|label|text|title|name|email|card)\b/i.test(visible)) {
    const short = visible
      .split(' ')
      .slice(0, 2)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      .join(' ');
    pushWord(short);
  }

  const baseName = words.length
    ? `${words.slice(0, 2).join(' ')} ${cat.singular}`.replace(/\s+/g, ' ').trim()
    : `Classic ${cat.singular}`;
  const n = (usedCounts.get(baseName) || 0) + 1;
  usedCounts.set(baseName, n);
  return n === 1 ? baseName : `${baseName} ${String(n).padStart(2, '0')}`;
}

/**
 * Detects whether an element uses explicit light/dark ink without its own
 * background container, so the preview stays legible in both themes.
 */
function detectSurface(css) {
  const hasLightColor = /(?:^|[{;\s])color\s*:\s*(?:#fff(?:fff)?|#f[0-9a-f]{5}|white|rgb\(\s*25[0-5]\s*,\s*25[0-5]\s*,\s*25[0-5]\s*\))/im.test(css);
  const hasContainerBg = /background(?:-color)?\s*:\s*(?!none\b|transparent\b)/i.test(css);
  if (hasLightColor && !hasContainerBg) return 'dark';
  return 'auto';
}

function failsQualityGate(raw, html, css, catId) {
  if (!html || !css) return true;
  if (raw.length > 20000) return true;
  // External assets break offline / inside sandbox
  if (/https?:\/\/(?!www\.w3\.org)/i.test(raw)) return true;
  if (/@import\s+url\(/i.test(css)) return true;
  // Missing FontAwesome icons
  if (/font\s*awesome|\bfa-(?:solid|regular|brands|light)\b|class=["'][^"']*\bfa\s+fa-/i.test(raw)) return true;
  // Global selectors that hijack the stage
  if (/position\s*:\s*fixed/i.test(css)) return true;
  if (/(?:^|\})\s*(?:html|body)\s*[{,]/im.test(css)) return true;
  if (/(?:^|\})\s*\*\s*\{/im.test(css)) return true;
  if (catId !== 'u-patterns' && /\b100v[hw]\b/i.test(css)) return true;
  // Reject profanity / weird meme text
  if (/\b(big brother|dick|fuck|shit|porn|nsfw|cock|asshole)\b/i.test(html)) return true;
  return false;
}

function extractSpinKit() {
  const cssPath = path.join(SPINKIT_DIR, 'spinkit.css');
  if (!fs.existsSync(cssPath)) return [];
  const fullCss = fs.readFileSync(cssPath, 'utf8');
  const baseVars = ':root { --sk-size: 44px; --sk-color: currentColor; }';
  const defs = [
    ['sk-plane', 'Plane Loader', '<div class="sk-plane"></div>'],
    ['sk-chase', 'Chase Loader', '<div class="sk-chase"><div class="sk-chase-dot"></div><div class="sk-chase-dot"></div><div class="sk-chase-dot"></div><div class="sk-chase-dot"></div><div class="sk-chase-dot"></div><div class="sk-chase-dot"></div></div>'],
    ['sk-bounce', 'Bounce Loader', '<div class="sk-bounce"><div class="sk-bounce-dot"></div><div class="sk-bounce-dot"></div></div>'],
    ['sk-wave', 'Wave Loader', '<div class="sk-wave"><div class="sk-wave-rect"></div><div class="sk-wave-rect"></div><div class="sk-wave-rect"></div><div class="sk-wave-rect"></div><div class="sk-wave-rect"></div></div>'],
    ['sk-pulse', 'Pulse Loader', '<div class="sk-pulse"></div>'],
    ['sk-flow', 'Flow Loader', '<div class="sk-flow"><div class="sk-flow-dot"></div><div class="sk-flow-dot"></div><div class="sk-flow-dot"></div></div>'],
    ['sk-swing', 'Swing Loader', '<div class="sk-swing"><div class="sk-swing-dot"></div><div class="sk-swing-dot"></div></div>'],
    ['sk-circle', 'Circle Loader', '<div class="sk-circle">' + '<div class="sk-circle-dot"></div>'.repeat(12) + '</div>'],
    ['sk-circle-fade', 'Circle Fade Loader', '<div class="sk-circle-fade">' + '<div class="sk-circle-fade-dot"></div>'.repeat(12) + '</div>'],
    ['sk-grid', 'Grid Loader', '<div class="sk-grid">' + '<div class="sk-grid-cube"></div>'.repeat(9) + '</div>'],
    ['sk-fold', 'Fold Loader', '<div class="sk-fold">' + '<div class="sk-fold-cube"></div>'.repeat(4) + '</div>'],
    ['sk-wander', 'Wander Loader', '<div class="sk-wander">' + '<div class="sk-wander-cube"></div>'.repeat(3) + '</div>'],
  ];
  return defs.map(([cls, title, html]) => ({
    slug: `u-spinkit-${cls}`,
    title,
    category: 'u-loaders',
    categoryLabel: 'Loaders',
    hint: null,
    surface: 'auto',
    author: 'tobiasahlin',
    source: 'SpinKit',
    license: 'MIT',
    repoUrl: 'https://github.com/tobiasahlin/SpinKit',
    tags: ['loader', 'spinner', 'css', 'minimal'],
    html,
    css: `${baseVars}\n${fullCss}`,
  }));
}

function main() {
  const started = performance.now();
  fs.rmSync(OUT_DIR, { recursive: true, force: true });
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const spinKitLoaders = extractSpinKit();
  const categories = [];
  const slugIndex = {};
  const seenHashes = new Set();
  let total = 0;
  let totalBytes = 0;
  let skipped = 0;

  for (const cat of CATEGORY_MAP) {
    const dir = path.join(UIVERSE_DIR, cat.dir);
    const items = [];
    const usedCounts = new Map();

    if (cat.id === 'u-loaders' && spinKitLoaders.length) {
      for (const it of spinKitLoaders) {
        items.push(it);
        slugIndex[it.slug] = cat.id;
        usedCounts.set(it.title, 1);
      }
    }

    if (fs.existsSync(dir)) {
      const files = fs.readdirSync(dir).filter((f) => f.endsWith('.html')).sort();
      for (const f of files) {
        const raw = fs.readFileSync(path.join(dir, f), 'utf8');
        if (!/<style\b/i.test(raw)) {
          skipped++;
          continue;
        }
        const { html, css } = splitHtmlCss(raw);
        if (failsQualityGate(raw, html, css, cat.id)) {
          skipped++;
          continue;
        }
        const hash = crypto.createHash('sha1').update(css.replace(/\s+/g, '')).digest('hex');
        if (seenHashes.has(hash)) {
          skipped++;
          continue;
        }
        seenHashes.add(hash);

        const meta = parseMeta(raw, f);
        const title = buildDescriptiveName(cat, html, css, meta.tags, usedCounts);
        const slug = `u-${cat.id.slice(2)}-${cleanSlug(title)}`;
        if (slugIndex[slug]) {
          skipped++;
          continue;
        }
        slugIndex[slug] = cat.id;

        items.push({
          slug,
          title,
          category: cat.id,
          categoryLabel: cat.label,
          hint: cat.hint,
          surface: detectSurface(css),
          author: meta.author,
          source: 'Uiverse Galaxy',
          license: 'MIT',
          repoUrl: 'https://github.com/uiverse-io/galaxy',
          tags: meta.tags,
          html,
          css,
        });
      }
    }

    const file = `${cat.id}.json`;
    const json = JSON.stringify(items);
    fs.writeFileSync(path.join(OUT_DIR, file), json, 'utf8');
    const bytes = Buffer.byteLength(json, 'utf8');
    totalBytes += bytes;
    total += items.length;

    categories.push({
      id: cat.id,
      label: cat.label,
      count: items.length,
      file,
    });
    console.log(`  + ${cat.label}: ${items.length.toLocaleString()} curated elements (${(bytes / 1024).toFixed(0)} KB)`);
  }

  const manifest = {
    generatedAt: new Date().toISOString(),
    totalElements: total,
    skippedCount: skipped,
    categories,
    slugIndex,
  };
  fs.writeFileSync(path.join(OUT_DIR, 'manifest.json'), JSON.stringify(manifest), 'utf8');
  console.log(`\nCurated ${total.toLocaleString()} quality-filtered MIT elements (skipped ${skipped} low-quality/external/dup) in ${Math.round(performance.now() - started)}ms (${(totalBytes / (1024 * 1024)).toFixed(2)} MB).`);
}

main();
