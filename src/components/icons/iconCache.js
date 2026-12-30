/**
 * Shared promise-deduplicated cache + prefetch helpers for Flawik's /icons workspace.
 * Keeps route opening and set switching instantaneous without bloating the JS bundle.
 */

const MAX_CACHED_SHARDS = 6;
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

function hydrateShard(raw) {
  const out = new Array(raw.length);
  for (let i = 0; i < raw.length; i++) {
    const [name, base, category, aliases, body, viewBox] = raw[i];
    let _haystack = null;
    out[i] = {
      name,
      base,
      category,
      aliases,
      body,
      viewBox: viewBox || undefined,
      // Lazily compute lowercase search haystack only when a user actually searches
      get haystack() {
        if (_haystack === null) {
          _haystack = `${name} ${base} ${category} ${aliases?.length ? aliases.join(' ') : ''}`.toLowerCase();
        }
        return _haystack;
      },
    };
  }
  return out;
}

export function getCachedManifest() {
  return manifestData;
}

export function getCachedShard(file) {
  if (!file || !shardData.has(file)) return null;
  const val = shardData.get(file);
  touchLru(shardData, file, val, MAX_CACHED_SHARDS);
  return val;
}

export function loadManifest() {
  if (manifestData) return Promise.resolve(manifestData);
  if (manifestPromise) return manifestPromise;
  manifestPromise = fetch('/icons-data/manifest.json')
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

export function loadShard(file) {
  if (!file) return Promise.resolve([]);
  if (shardData.has(file)) {
    const val = shardData.get(file);
    touchLru(shardData, file, val, MAX_CACHED_SHARDS);
    return Promise.resolve(val);
  }
  if (shardPromises.has(file)) return shardPromises.get(file);
  const promise = fetch(`/icons-data/${file}`)
    .then((res) => {
      if (!res.ok) throw new Error(`Failed to load ${file} (HTTP ${res.status})`);
      return res.json();
    })
    .then((raw) => {
      const hydrated = hydrateShard(raw);
      shardPromises.delete(file);
      touchLru(shardData, file, hydrated, MAX_CACHED_SHARDS);
      return hydrated;
    })
    .catch((err) => {
      shardPromises.delete(file);
      throw err;
    });
  shardPromises.set(file, promise);
  return promise;
}

/** Warms the lazy route chunk + manifest + default Solar Linear shard on hover/focus. */
export function prefetchIconsWorkspace() {
  import('../../pages/IconsPage').catch(() => {});
  loadManifest()
    .then((manifest) => {
      const solar = manifest?.sets?.find((s) => s.id === 'solar');
      const linear = solar?.styles?.find((st) => st.id === 'linear');
      if (linear?.file) loadShard(linear.file).catch(() => {});
    })
    .catch(() => {});
}

export function prefetchComponentsWorkspace() {
  import('../../pages/ComponentsPage').catch(() => {});
}

export function prefetchSetShard(manifest, setId) {
  if (!manifest) return;
  const set = manifest.sets.find((s) => s.id === setId);
  const firstStyle = set?.styles?.[0];
  if (firstStyle?.file) loadShard(firstStyle.file).catch(() => {});
}

export function prefetchStyleShard(file) {
  if (file) loadShard(file).catch(() => {});
}
