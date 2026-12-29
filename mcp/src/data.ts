import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type {
  CommunityElement,
  ComponentsBundle,
  ElementsManifest,
  FlawikComponent,
  IconMetaBundle,
  IconRecord,
  IconSetMeta,
  IconStyleMeta,
  IconsManifest,
  RawIconTuple,
  StyleDetail,
  StylesManifest,
  StyleSummary,
} from './types.js';

const MODULE_DIR = path.dirname(fileURLToPath(import.meta.url));
// dist/data.js -> mcp/ -> repo root
const MCP_ROOT = path.resolve(MODULE_DIR, '..');
const REPO_ROOT = path.resolve(MCP_ROOT, '..');

function resolveDataFile(...segments: string[]): string {
  return path.join(MCP_ROOT, 'data', ...segments);
}

function resolvePublicDir(...segments: string[]): string {
  const customRoot = process.env.FLAWIK_DATA_ROOT;
  if (customRoot) {
    return path.join(path.resolve(customRoot), ...segments);
  }
  return path.join(REPO_ROOT, 'public', ...segments);
}

function readJson<T>(filePath: string, hint: string): T {
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8')) as T;
  } catch (error) {
    throw new Error(`Flawik MCP cannot read ${filePath}. ${hint}`, { cause: error });
  }
}

let componentsCache: ComponentsBundle | null = null;
let componentBySlugCache: Map<string, FlawikComponent> | null = null;

export function getComponentsBundle(): ComponentsBundle {
  if (!componentsCache) {
    componentsCache = readJson<ComponentsBundle>(
      resolveDataFile('components.json'),
      'Run `npm run build` in mcp/ (or `npm run mcp:build` at repo root) first.',
    );
    componentBySlugCache = new Map(componentsCache.components.map((c) => [c.slug, c]));
  }
  return componentsCache;
}

export function findComponent(slug: string): FlawikComponent | undefined {
  getComponentsBundle();
  const normalized = slug.trim().toLowerCase();
  return componentBySlugCache?.get(normalized);
}

let iconMetaCache: IconMetaBundle | null = null;

export function getIconMeta(): IconMetaBundle {
  if (!iconMetaCache) {
    iconMetaCache = readJson<IconMetaBundle>(
      resolveDataFile('icon-meta.json'),
      'Run `npm run build` in mcp/ (or `npm run mcp:build` at repo root) first.',
    );
  }
  return iconMetaCache;
}

let elementsManifestCache: ElementsManifest | null = null;
const elementShardCache = new Map<string, CommunityElement[]>();
let allElementsBySlug: Map<string, CommunityElement> | null = null;

export function getElementsManifest(): ElementsManifest {
  if (!elementsManifestCache) {
    elementsManifestCache = readJson<ElementsManifest>(
      resolvePublicDir('elements-data', 'manifest.json'),
      'Set FLAWIK_DATA_ROOT or ensure public/elements-data/manifest.json exists.',
    );
  }
  return elementsManifestCache;
}

export function getElementsForCategory(categoryId: string): CommunityElement[] {
  const manifest = getElementsManifest();
  const cat = manifest.categories.find((c) => c.id === categoryId);
  if (!cat) return [];
  let cached = elementShardCache.get(cat.id);
  if (!cached) {
    cached = readJson<CommunityElement[]>(
      resolvePublicDir('elements-data', cat.file),
      `Missing community element shard ${cat.file}.`,
    );
    elementShardCache.set(cat.id, cached);
  }
  return cached;
}

export function findElement(slug: string): CommunityElement | undefined {
  const normalized = slug.trim().toLowerCase();
  // Fast path: infer category shard from slug prefix (e.g. "u-buttons-...")
  const manifest = getElementsManifest();
  for (const cat of manifest.categories) {
    if (normalized.startsWith(`${cat.id}-`)) {
      const match = getElementsForCategory(cat.id).find((el) => el.slug === normalized);
      if (match) return match;
    }
  }
  if (!allElementsBySlug) {
    allElementsBySlug = new Map();
    for (const cat of manifest.categories) {
      for (const el of getElementsForCategory(cat.id)) {
        allElementsBySlug.set(el.slug, el);
      }
    }
  }
  return allElementsBySlug.get(normalized);
}

let iconsManifestCache: IconsManifest | null = null;
let iconSetById: Map<string, IconSetMeta> | null = null;
const iconShardCache = new Map<string, IconRecord[]>();

export function getIconsManifest(): IconsManifest {
  if (!iconsManifestCache) {
    iconsManifestCache = readJson<IconsManifest>(
      resolvePublicDir('icons-data', 'manifest.json'),
      'Run `npm run icons` at repo root or set FLAWIK_DATA_ROOT.',
    );
    iconSetById = new Map(iconsManifestCache.sets.map((s) => [s.id, s]));
  }
  return iconsManifestCache;
}

export function resolveIconSet(query: string): IconSetMeta | undefined {
  const manifest = getIconsManifest();
  const q = query.trim().toLowerCase();
  const direct = iconSetById?.get(q);
  if (direct) return direct;
  return manifest.sets.find(
    (s) => s.label.toLowerCase() === q || (s.subpath && s.subpath.toLowerCase() === q),
  );
}

export function resolveIconStyle(sets: IconSetMeta[], styleQuery: string): string | undefined {
  const q = styleQuery.trim().toLowerCase();
  for (const set of sets) {
    const match = set.styles.find((st) => st.id === q || st.label.toLowerCase() === q);
    if (match) return match.id;
  }
  return undefined;
}

export function getIconsForShard(set: IconSetMeta, style: IconStyleMeta): IconRecord[] {
  const key = `${set.id}:${style.id}`;
  let cached = iconShardCache.get(key);
  if (!cached) {
    const raw = readJson<RawIconTuple[]>(
      resolvePublicDir('icons-data', style.file),
      `Missing icon shard ${style.file}. Run \`npm run icons\`.`,
    );
    const defaultVb = style.viewBox || set.viewBox || '0 0 24 24';
    cached = raw.map(([name, base, category, aliases, body, viewBox]) => ({
      set,
      style,
      name,
      base,
      category,
      aliases: Array.isArray(aliases) ? aliases : [],
      body,
      viewBox: viewBox || defaultVb,
    }));
    iconShardCache.set(key, cached);
  }
  return cached;
}

export function setLabelList(sets: IconSetMeta[]): string {
  return sets.map((s) => `${s.id} (${s.label})`).join(', ');
}

let stylesManifestCache: StylesManifest | null = null;
const styleDetailCache = new Map<string, StyleDetail>();

export function getStylesManifest(): StylesManifest {
  if (!stylesManifestCache) {
    stylesManifestCache = readJson<StylesManifest>(
      resolvePublicDir('styles-data', 'manifest.json'),
      'Run `node scripts/generate-styles-data.mjs` at repo root or set FLAWIK_DATA_ROOT.',
    );
  }
  return stylesManifestCache;
}

export function findStyleSummary(query: string): StyleSummary | undefined {
  const manifest = getStylesManifest();
  const q = query.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/+$/, '');
  if (!q) return undefined;
  return (
    manifest.brands.find((b) => b.host.toLowerCase() === q) ??
    manifest.brands.find((b) => b.name.toLowerCase() === q) ??
    manifest.brands.find((b) => b.host.toLowerCase().replace(/^www\./, '').split('.')[0] === q)
  );
}

export function getStyleDetail(query: string): StyleDetail | undefined {
  const summary = findStyleSummary(query);
  if (!summary) return undefined;
  let cached = styleDetailCache.get(summary.host);
  if (!cached) {
    cached = readJson<StyleDetail>(
      resolvePublicDir('styles-data', summary.file),
      `Missing style detail shard ${summary.file}.`,
    );
    styleDetailCache.set(summary.host, cached);
  }
  return cached;
}
