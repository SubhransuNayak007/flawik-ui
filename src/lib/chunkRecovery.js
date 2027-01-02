/**
 * Recovers gracefully when an already-open browser tab tries to load a lazy
 * Vite chunk whose hash was replaced by a newer deployment (HTTP 404).
 *
 * Uses a sessionStorage cooldown so it reloads at most once per 15 seconds
 * and can never enter an infinite reload loop when genuinely offline.
 */
const RELOAD_KEY = 'flawik-chunk-reload-at';
const COOLDOWN_MS = 15_000;

export function isChunkLoadError(error) {
  const msg = String(error?.message || error || '');
  return (
    error?.name === 'ChunkLoadError' ||
    /Failed to fetch dynamically imported module/i.test(msg) ||
    /Importing a module script failed/i.test(msg) ||
    /error loading dynamically imported module/i.test(msg) ||
    /Loading chunk [\w-]+ failed/i.test(msg)
  );
}

export function tryReloadForChunkError() {
  if (typeof window === 'undefined') return false;
  try {
    const now = Date.now();
    const last = Number(window.sessionStorage.getItem(RELOAD_KEY) || 0);
    if (last && now - last < COOLDOWN_MS) {
      return false;
    }
    window.sessionStorage.setItem(RELOAD_KEY, String(now));
    window.location.reload();
    return true;
  } catch {
    return false;
  }
}

export function forceReloadPage() {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.removeItem(RELOAD_KEY);
  } catch {
    // ignore storage errors
  }
  window.location.reload();
}
