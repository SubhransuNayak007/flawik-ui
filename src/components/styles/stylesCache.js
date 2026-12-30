/**
 * Lazy promise-deduplicated cache for Flawik's `/styles` Design Styles &
 * DESIGN.md library served from `public/styles-data/`.
 */

const MAX_CACHED_BRANDS = 24;
let manifestPromise = null;
let manifestData = null;
const brandPromises = new Map();
const brandData = new Map();

function touchLru(map, key, value, max) {
  if (map.has(key)) map.delete(key);
  map.set(key, value);
  while (map.size > max) {
    const oldest = map.keys().next().value;
    map.delete(oldest);
  }
}

export function getCachedStylesManifest() {
  return manifestData;
}

export function getCachedBrandStyle(host) {
  if (!host || !brandData.has(host)) return null;
  const val = brandData.get(host);
  touchLru(brandData, host, val, MAX_CACHED_BRANDS);
  return val;
}

export function loadStylesManifest() {
  if (manifestData) return Promise.resolve(manifestData);
  if (manifestPromise) return manifestPromise;
  manifestPromise = fetch('/styles-data/manifest.json')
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

export function loadBrandStyle(host) {
  if (!host) return Promise.resolve(null);
  if (brandData.has(host)) {
    const val = brandData.get(host);
    touchLru(brandData, host, val, MAX_CACHED_BRANDS);
    return Promise.resolve(val);
  }
  if (brandPromises.has(host)) return brandPromises.get(host);
  const safeFile = host.replace(/[^a-z0-9.-]/gi, '_');
  const promise = fetch(`/styles-data/brands/${safeFile}.json`)
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then((data) => {
      brandPromises.delete(host);
      touchLru(brandData, host, data, MAX_CACHED_BRANDS);
      return data;
    })
    .catch((err) => {
      brandPromises.delete(host);
      throw err;
    });
  brandPromises.set(host, promise);
  return promise;
}

export function prefetchStylesWorkspace() {
  import('../../pages/StylesPage').catch(() => {});
  loadStylesManifest().catch(() => {});
}
