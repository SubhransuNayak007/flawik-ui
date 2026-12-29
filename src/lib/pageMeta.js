/**
 * The title and description of every page, in one place for two readers: the
 * build (scripts/vite-seo.mjs) writes them into each page's HTML, and the app
 * sets them again when the route changes without a page load.
 *
 * Imports nothing on purpose: vite.config loads it outside the app.
 */
export const SITE_URL = 'https://flawik.ui';

/** Repository URL only when a real org is configured (never emit placeholder `your-org`). */
export const SITE_REPO_URL = null;

/** Whole sentences up to `limit`, or a clean cut at a word when those would
 *  leave next to nothing, or nothing at all. */
export function summarise(text = '', limit = 158) {
  let out = '';
  for (const sentence of text.split(/(?<=[.!?])\s+/)) {
    if ((out + sentence).length > limit) break;
    out += `${sentence} `;
  }
  if (out.length > 70 || out.trim() === text.trim()) return out.trim();
  const cut = text.slice(0, limit - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:-]+$/, '')}…`;
}

export const homeMeta = (count, iconCount = 53448, elementCount = 3144, iconSets = 21) => ({
  path: '/',
  ogType: 'website',
  title: 'Flawik - Animated React Components & Multi-Platform Icons',
  description: `${count} animated React components, ${Number(elementCount).toLocaleString()} curated MIT HTML & CSS elements, and ${Number(iconCount).toLocaleString()} icons across ${iconSets} open-source sets. Copy source, AI prompts, or code snippets.`,
});

export const galleryMeta = (count, categoryLabel) => ({
  path: '/components',
  ogType: 'website',
  title: categoryLabel
    ? `${categoryLabel} - Free HTML & CSS Elements | Flawik`
    : `${Number(count).toLocaleString()} Free React & CSS UI Elements | Flawik`,
  description: categoryLabel
    ? `Browse free interactive pure HTML & CSS ${categoryLabel.toLowerCase()} with live zero-JS previews. MIT licensed, ready to copy or build with AI.`
    : `Browse ${Number(count).toLocaleString()} free interactive UI elements with live previews: React components, pure HTML & CSS buttons, loaders, cards, switches, inputs, forms, and patterns.`,
});

export const docsMeta = () => ({
  path: '/components/documentation',
  ogType: 'article',
  title: 'Documentation - Flawik',
  description: 'How to add Flawik components to a React or Next.js project: the CLI, copying source code, AI build prompts, Tailwind CSS setup, theming, and icons.',
});

export const componentMeta = ({ slug, title, doc, categoryLabel }) => {
  const suffix = categoryLabel ? ` - ${categoryLabel} | Flawik` : ' - React Component | Flawik';
  const fullTitle = `${title}${suffix}`;
  const safeTitle = fullTitle.length <= 65 ? fullTitle : `${title} | Flawik`;
  return {
    path: `/components/${slug}`,
    ogType: 'website',
    title: safeTitle,
    description: summarise(doc?.description || `${title}, a free interactive UI component you can copy into your project.`),
  };
};

export const missingMeta = () => ({
  path: null,
  ogType: 'website',
  title: 'Page not found - Flawik',
  description: 'There is no page at this address.',
});

export const iconsMeta = (setLabel, count = 53448, setSlug = undefined, setDetails = undefined) => {
  const derivedSlug = setSlug === undefined
    ? (setLabel ? setLabel.toLowerCase().replace(/\s+/g, '-') : null)
    : setSlug;
  const path = derivedSlug ? `/icons/${derivedSlug}` : '/icons';
  const isAnimated = derivedSlug === 'animated';
  const title = isAnimated
    ? 'Animated Solar Icons - WAAPI Motions | Flawik'
    : setLabel && derivedSlug
      ? `${setLabel} Icons - Multi-Platform SVG & React | Flawik`
      : `${Number(count).toLocaleString()} Free Icons - 21 Open-Source Sets | Flawik`;
  const description = isAnimated
    ? '10 interactive animated Solar icons built with the Web Animations API. Copy ready-to-paste snippets for React, SVG, Vue, Svelte, SwiftUI, Flutter, and Android.'
    : setLabel && setDetails
      ? `Browse ${Number(setDetails.total).toLocaleString()} ${setLabel} icons across ${setDetails.styles} ${setDetails.styles === 1 ? 'style' : 'styles'} (${setDetails.license}). Copy SVG, React, Vue, Svelte, Angular, SwiftUI, Flutter, or Android snippets.`
      : `Browse ${Number(count).toLocaleString()} free icons across 21 open-source sets including Solar, Lucide, Heroicons, Tabler, Phosphor, Hugeicons, Feather, Bootstrap Icons, Iconoir, Ionicons, Octicons, and Flag Icons.`;
  return {
    path,
    ogType: 'website',
    title: title.length <= 65 ? title : `${setLabel} Icons | Flawik`,
    description: summarise(description, 160),
  };
};

export const stylesMeta = (brandName = null, host = null, count = 409) => ({
  path: host ? `/styles/${host}` : '/styles',
  ogType: 'website',
  title: brandName
    ? `${brandName} DESIGN.md & Style Tokens | Flawik`
    : `${count} Design Styles & DESIGN.md Library | Flawik`,
  description: brandName
    ? `Live style guide, measured color tokens, typography scale, radii, CSS variables, and downloadable DESIGN.md for ${brandName} (${host}).`
    : `Explore ${count} measured design systems with live previews, color tokens, typography scales, CSS variables, and downloadable DESIGN.md files.`,
});

export const attributionsMeta = () => ({
  path: '/attributions',
  ogType: 'website',
  title: 'Attributions & Licenses - Flawik',
  description: 'Open-source credits, upstream inspiration, modifications, and MIT, ISC, CC0-1.0, and CC BY 4.0 license notices for Flawik UI elements and icons.',
});

/** Point the document at a page. Used on route changes in the app. */
export function applyMeta({ path, title, description, ogType = 'website', imageAlt }) {
  const set = (selector, attribute, value) => document.head.querySelector(selector)?.setAttribute(attribute, value);
  document.title = title;
  set('meta[name="description"]', 'content', description);
  set('meta[property="og:type"]', 'content', ogType);
  set('meta[property="og:title"]', 'content', title);
  set('meta[property="og:description"]', 'content', description);
  set('meta[name="twitter:title"]', 'content', title);
  set('meta[name="twitter:description"]', 'content', description);
  if (imageAlt) {
    set('meta[property="og:image:alt"]', 'content', imageAlt);
    set('meta[name="twitter:image:alt"]', 'content', imageAlt);
  }
  set('meta[name="robots"]', 'content', path ? 'index, follow, max-image-preview:large, max-snippet:-1' : 'noindex, follow');
  if (path) {
    set('link[rel="canonical"]', 'href', SITE_URL + path);
    set('meta[property="og:url"]', 'content', SITE_URL + path);
  }
}
