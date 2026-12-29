import manifest from './manifest.json';

/* ═══════════════════════════════════════════════════════════════════
   Recorded clips, in place of live components.

   The landing bento and the /components gallery used to mount every
   component they showed - WebGL canvases, physics, animation loops,
   seventy-odd lazy chunks for one scroll of the gallery. A tile there
   is a picture of the component (the gallery's are not even
   clickable inside), so it plays a recording of it instead, and the
   real thing runs on the component's own page.

   manifest.json is written by scripts/record-clips.mjs and lists what
   has been filmed. A component with no clip - a new one, or a take
   that failed - returns null here, and the card falls back to
   mounting it live, so nothing goes blank while clips catch up.
   ═══════════════════════════════════════════════════════════════════ */

const BENTO = new Set(manifest.bento);
const GALLERY = {
  light: new Set(manifest.gallery.light),
  dark: new Set(manifest.gallery.dark),
};
const GALLERY_CLIPS_AVAILABLE =
  typeof __FLAWIK_GALLERY_CLIPS__ === 'boolean' ? __FLAWIK_GALLERY_CLIPS__ : false;

/** The landing bento's clip for a component, or null. */
export function bentoClip(slug) {
  if (!BENTO.has(slug)) return null;
  return { src: `/clips/bento/${slug}.mp4`, poster: `/clips/bento/${slug}.jpg` };
}

/** The /components gallery's clip for a component in a theme, or null.
 *  Returns null immediately when R2/local gallery clips are absent so cards
 *  render live instead of firing 503/404 requests. */
export function galleryClip(slug, theme) {
  if (!GALLERY_CLIPS_AVAILABLE) return null;
  const t = theme === 'light' ? 'light' : 'dark';
  if (!GALLERY[t].has(slug)) return null;
  return { src: `/clips/gallery/${t}/${slug}.mp4`, poster: `/clips/gallery/${t}/${slug}.jpg` };
}
