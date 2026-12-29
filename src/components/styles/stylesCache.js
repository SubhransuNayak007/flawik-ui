/**
 * Lazy promise-deduplicated cache for Flawik's `/styles` Design Styles &
 * DESIGN.md library served from `public/styles-data/`.
 */

let manifestPromise = null;
let manifestData = null;
const brandPromises = new Map();
const brandData = new Map();

export function getCachedStylesManifest() {
  return manifestData;
}

export function getCachedBrandStyle(host) {
  return host ? brandData.get(host) || null : null;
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
  if (brandData.has(host)) return Promise.resolve(brandData.get(host));
  if (brandPromises.has(host)) return brandPromises.get(host);
  const safeFile = host.replace(/[^a-z0-9.-]/gi, '_');
  const promise = fetch(`/styles-data/brands/${safeFile}.json`)
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then((data) => {
      brandData.set(host, data);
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
  loadStylesManifest().catch(() => {});
}
