let manifestCache = null
let manifestPromise = null
const categoryCache = new Map()
const categoryPromises = new Map()

export function getCachedBloodManifest() {
  return manifestCache
}

export function loadBloodManifest() {
  if (manifestCache) return Promise.resolve(manifestCache)
  if (manifestPromise) return manifestPromise
  manifestPromise = fetch('/blood-data/manifest.json')
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      return res.json()
    })
    .then((data) => {
      manifestCache = data
      return data
    })
    .catch((err) => {
      manifestPromise = null
      throw err
    })
  return manifestPromise
}

export function prefetchBloodWorkspace() {
  loadBloodManifest().catch(() => {})
}

export function getCachedBloodSource(category, slug) {
  const cat = categoryCache.get(category)
  return cat ? cat[slug] ?? null : null
}

export function loadBloodSource(category, slug) {
  const cached = getCachedBloodSource(category, slug)
  if (cached != null) return Promise.resolve(cached)
  let p = categoryPromises.get(category)
  if (!p) {
    p = fetch(`/blood-data/${category}.json`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then((map) => {
        categoryCache.set(category, map)
        return map
      })
      .catch((err) => {
        categoryPromises.delete(category)
        throw err
      })
    categoryPromises.set(category, p)
  }
  return p.then((map) => map[slug] ?? '')
}
