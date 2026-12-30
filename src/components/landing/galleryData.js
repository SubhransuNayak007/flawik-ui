import { findComponentBySlug } from '../docsRegistry';

export {
  COMPONENT_COUNT,
  HTML_ELEMENT_COUNT,
  ICON_ANIMATED_COUNT,
  ICON_COUNT,
  ICON_SET_COUNT,
  ICON_STYLE_COUNT,
  REPO_URL,
  STYLE_BRAND_COUNT,
} from '../../lib/catalogStats';

const SHORT_LABEL = {
  'ai-ui': 'UI for AI',
  bgs: 'Backgrounds',
  buttons: 'Buttons',
  toggles: 'Toggles',
  charts: 'Charts',
  loaders: 'Loaders',
  navbars: 'Navbars',
  'search-bars': 'Search',
  cards: 'Cards',
};

/* Nine featured components on the uniform 3-column bento grid.
   Each cell plays a pre-recorded clip (public/clips/bento/*.mp4) or
   falls back to its live showcase. `fit` scales demos drawn larger
   than their 400px card recess. */
const BENTO_PICKS = [
  { slug: 'pixel-cloud-background' },
  { slug: 'marbled-fluid-orb' },
  { slug: 'traffic-globe', fit: 0.4 },
  { slug: 'receipt-printer' },
  { slug: 'dither-reveal', fit: 0.56 },
  { slug: 'glass-stretch-nav', fit: 0.8 },
  { slug: 'liquid-todo', fit: 0.78 },
  { slug: 'long-press-react', fit: 0.85 },
  { slug: 'glow-cash-chart', fit: 0.48 },
];

export const BENTO = BENTO_PICKS.map(({ slug, fit }) => {
  const found = findComponentBySlug(slug);
  if (!found) throw new Error(`galleryData: unknown component slug "${slug}"`);
  return {
    slug,
    fit,
    title: found.entry.title,
    isNew: Boolean(found.entry.isNew),
    category: found.category.id,
    categoryName: SHORT_LABEL[found.category.id] ?? found.category.name,
    load: found.entry.importFn,
  };
});
