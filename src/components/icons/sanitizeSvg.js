/**
 * Defense-in-depth sanitizer for inline SVG markup injected via
 * `dangerouslySetInnerHTML` or `innerHTML`. Strips active elements,
 * document-polluting `<style>` blocks, embedded base64 raster `<image>` tags,
 * inline event handlers, and dangerous URL schemes.
 */
export function sanitizeSvg(markup) {
  if (!markup || typeof markup !== 'string') return '';
  return markup
    .replace(/<script\b[\s\S]*?<\/script>/gi, '')
    .replace(/<script\b[^>]*\/>/gi, '')
    .replace(/<foreignObject\b[\s\S]*?<\/foreignObject>/gi, '')
    .replace(/<foreignObject\b[^>]*\/>/gi, '')
    .replace(/<style\b[\s\S]*?<\/style>/gi, '')
    .replace(/<style\b[^>]*\/>/gi, '')
    .replace(/<image\b[^>]*data:image\/[^>]*\/>/gi, '')
    .replace(/<image\b[^>]*data:image\/[\s\S]*?<\/image>/gi, '')
    .replace(/\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/\s+(?:xlink:)?href\s*=\s*(?:"\s*(?:javascript|vbscript):[^"]*"|'\s*(?:javascript|vbscript):[^']*')/gi, '');
}
