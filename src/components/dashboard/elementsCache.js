/**
 * Lazy promise-deduplicated cache for Flawik's quality-filtered pure-MIT
 * HTML+CSS UI elements served seamlessly inside the existing /components page.
 */

const MAX_CACHED_SHARDS = 4;
let manifestPromise = null;
let manifestData = null;
const shardPromises = new Map();
const shardData = new Map();

function touchLru(map, key, value, max) {
  if (map.has(key)) map.delete(key);
  map.set(key, value);
  while (map.size > max) {
    const oldest = map.keys().next().value;
    map.delete(oldest);
  }
}

export function isCommunitySlug(slug) {
  return typeof slug === 'string' && slug.startsWith('u-');
}

const WHITE_FG_RE = /color\s*:\s*(?:white|#fff(?:fff)?\b|rgb\(\s*25[0-5]\s*,\s*25[0-5]\s*,\s*25[0-5]|rgba\(\s*25[0-5]\s*,\s*25[0-5]\s*,\s*25[0-5])/i;
const SOLID_BG_RE = /background(?:-color)?\s*:\s*(?!transparent\b|none\b|inherit\b|initial\b|rgba\([^)]*,\s*0(?:\.\d+)?\s*\))[^;{}]+/i;

/**
 * Detects pure HTML & CSS elements authored with light/white foreground text
 * and transparent/missing backgrounds so they stay legible on light mode.
 */
export function needsDarkBackdrop(element) {
  if (!element) return false;
  if (element.surface === 'dark') return true;
  if (element.surface === 'light') return false;
  const css = element.css || '';
  if (!WHITE_FG_RE.test(css)) return false;
  return !SOLID_BG_RE.test(css) || /background(?:-color)?\s*:\s*(?:transparent|none)\b/i.test(css);
}

export function getCachedElementsManifest() {
  return manifestData;
}

export function getCachedElementsShard(catId) {
  if (!catId || !shardData.has(catId)) return null;
  const val = shardData.get(catId);
  touchLru(shardData, catId, val, MAX_CACHED_SHARDS);
  return val;
}

export function getCategoryForCommunitySlug(slug, manifest = manifestData) {
  if (!slug || !manifest?.slugIndex) return null;
  return manifest.slugIndex[slug] || null;
}

export function loadElementsManifest() {
  if (manifestData) return Promise.resolve(manifestData);
  if (manifestPromise) return manifestPromise;
  manifestPromise = fetch('/elements-data/manifest.json')
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then((data) => {
      manifestData = data;
      return data;
    })
    .catch((err) => {
      manifestPromise = null;
      throw err;
    });
  return manifestPromise;
}

export function loadElementsShard(catId) {
  if (!catId) return Promise.resolve([]);
  if (shardData.has(catId)) {
    const val = shardData.get(catId);
    touchLru(shardData, catId, val, MAX_CACHED_SHARDS);
    return Promise.resolve(val);
  }
  if (shardPromises.has(catId)) return shardPromises.get(catId);
  const promise = loadElementsManifest()
    .then((manifest) => {
      const cat = manifest.categories.find((c) => c.id === catId);
      if (!cat) return [];
      return fetch(`/elements-data/${cat.file}`).then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      });
    })
    .then((items) => {
      shardPromises.delete(catId);
      touchLru(shardData, catId, items, MAX_CACHED_SHARDS);
      return items;
    })
    .catch((err) => {
      shardPromises.delete(catId);
      throw err;
    });
  shardPromises.set(catId, promise);
  return promise;
}

export function loadCommunityElementBySlug(slug) {
  if (!isCommunitySlug(slug)) return Promise.resolve(null);
  return loadElementsManifest().then((manifest) => {
    const catId = manifest.slugIndex?.[slug];
    if (!catId) return null;
    return loadElementsShard(catId).then(
      (items) => items.find((it) => it.slug === slug) || null
    );
  });
}

/**
 * Builds a seamless, transparent HTML document for `<iframe sandbox="" />`.
 * Matches Flawik's open `--stage-bg` canvas with zero inner box, zero border,
 * and generous overflow room so shadows, glows, tooltips, and 3D transforms
 * never clip. CSS hover, active, focus, checked states, and keyframes all work
 * natively with zero JavaScript execution.
 */
export function buildElementSrcDoc(element, theme = 'dark', { scale = 1, interactive = false } = {}) {
  const isDark = theme !== 'light';
  const fg = isDark ? '#FAFAFA' : '#0A0A0A';
  const isPattern = element?.category === 'u-patterns';
  const safeHtml = element?.html || '';
  const safeCss = (element?.css || '').replace(/<\/style/gi, '<\\/style');
  const safeOverflow = interactive ? 'auto' : 'hidden';
  const bodyPadding = isPattern
    ? '0'
    : interactive
      ? 'clamp(16px,5vw,48px)'
      : '12px';

  return `<!doctype html>
<html lang="en" class="flawik-el-html">
<head>
<meta charset="utf-8" />
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data:;" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<style>
*,*::before,*::after{box-sizing:border-box}
${safeCss}
html.flawik-el-html{margin:0!important;padding:0!important;width:100%!important;height:100%!important;overflow:${safeOverflow}!important;background:transparent!important;color-scheme:${isDark ? 'dark' : 'light'}}
body.flawik-el-body{margin:0!important;padding:${bodyPadding}!important;width:100%!important;height:100%!important;min-height:100%!important;display:flex!important;align-items:center!important;justify-content:center!important;overflow:${safeOverflow}!important;background:transparent!important;color:${fg};font-family:"SF Pro",-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;-webkit-font-smoothing:antialiased}
.flawik-el-stage{${
    isPattern
      ? 'width:100%;height:100%;position:relative;'
      : `max-width:100%;max-height:100%;display:flex;align-items:center;justify-content:center;position:relative;overflow:visible;flex-shrink:0;transform:scale(${scale});transform-origin:center center;`
  }}
.flawik-el-stage > *{flex-shrink:0;max-width:none}
</style>
</head>
<body class="flawik-el-body"><div class="flawik-el-stage">${safeHtml}</div></body>
</html>`;
}

export function buildCommunityPrompt(element) {
  if (!element) return '';
  return [
    `Build a standalone interactive ${element.categoryLabel} UI component named "${element.title}" using pure HTML and CSS (no external libraries or JavaScript).`,
    '',
    `Source: ${element.source} by ${element.author} (${element.license})`,
    `Repository: ${element.repoUrl}`,
    element.tags?.length ? `Style traits: ${element.tags.join(', ')}` : '',
    '',
    'Requirements:',
    '- Reproduce the exact layout, hover/active/focus/checked transitions, shadows, and CSS keyframes.',
    '- Keep all class names scoped cleanly and ensure the component sits cleanly on any light or dark surface.',
    '- Respect prefers-reduced-motion: reduce for looping or large motion effects.',
    '- Return semantic, accessible HTML markup and the complete CSS stylesheet.',
  ]
    .filter(Boolean)
    .join('\n');
}
