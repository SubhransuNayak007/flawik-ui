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
  MobileGuideDetail,
  MobileManifest,
  MobilePatternDetail,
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

interface TimedEntry<T> {
  mtimeMs: number;
  value: T;
}

function readJson<T>(filePath: string, hint: string): { value: T; mtimeMs: number } {
  try {
    const stat = fs.statSync(filePath);
    const value = JSON.parse(fs.readFileSync(filePath, 'utf8')) as T;
    return { value, mtimeMs: stat.mtimeMs };
  } catch (error) {
    throw new Error(`Flawik MCP cannot read ${filePath}. ${hint}`, { cause: error });
  }
}

function isFresh(filePath: string, cachedMtime: number): boolean {
  try {
    return fs.statSync(filePath).mtimeMs === cachedMtime;
  } catch {
    return false;
  }
}

let componentsCache: TimedEntry<{ bundle: ComponentsBundle; bySlug: Map<string, FlawikComponent> }> | null = null;

export function getComponentsBundle(): ComponentsBundle {
  const filePath = resolveDataFile('components.json');
  if (!componentsCache || !isFresh(filePath, componentsCache.mtimeMs)) {
    const loaded = readJson<ComponentsBundle>(
      filePath,
      'Run `npm run mcp:build` at repo root first.',
    );
    componentsCache = {
      mtimeMs: loaded.mtimeMs,
      value: {
        bundle: loaded.value,
        bySlug: new Map(loaded.value.components.map((c) => [c.slug, c])),
      },
    };
  }
  return componentsCache.value.bundle;
}

export function findComponent(slug: string): FlawikComponent | undefined {
  getComponentsBundle();
  const normalized = slug.trim().toLowerCase();
  return componentsCache?.value.bySlug.get(normalized);
}

let iconMetaCache: TimedEntry<IconMetaBundle> | null = null;

export function getIconMeta(): IconMetaBundle {
  const filePath = resolveDataFile('icon-meta.json');
  if (!iconMetaCache || !isFresh(filePath, iconMetaCache.mtimeMs)) {
    iconMetaCache = readJson<IconMetaBundle>(
      filePath,
      'Run `npm run mcp:build` at repo root first.',
    );
  }
  return iconMetaCache.value;
}

let elementsManifestCache: TimedEntry<ElementsManifest> | null = null;
const elementShardCache = new Map<string, TimedEntry<CommunityElement[]>>();

export function getElementsManifest(): ElementsManifest {
  const filePath = resolvePublicDir('elements-data', 'manifest.json');
  if (!elementsManifestCache || !isFresh(filePath, elementsManifestCache.mtimeMs)) {
    elementsManifestCache = readJson<ElementsManifest>(
      filePath,
      'Set FLAWIK_DATA_ROOT or ensure public/elements-data/manifest.json exists.',
    );
    elementShardCache.clear();
  }
  return elementsManifestCache.value;
}

export function getElementsForCategory(categoryId: string): CommunityElement[] {
  const manifest = getElementsManifest();
  const cat = manifest.categories.find((c) => c.id === categoryId);
  if (!cat) return [];
  const filePath = resolvePublicDir('elements-data', cat.file);
  const cached = elementShardCache.get(cat.id);
  if (!cached || !isFresh(filePath, cached.mtimeMs)) {
    const loaded = readJson<CommunityElement[]>(
      filePath,
      `Missing community element shard ${cat.file}.`,
    );
    elementShardCache.set(cat.id, loaded);
    return loaded.value;
  }
  return cached.value;
}

export function findElement(slug: string): CommunityElement | undefined {
  const normalized = slug.trim().toLowerCase();
  const manifest = getElementsManifest();
  // Fast path: infer category shard from slug prefix (e.g. "u-buttons-...")
  for (const cat of manifest.categories) {
    if (normalized.startsWith(`${cat.id}-`)) {
      const match = getElementsForCategory(cat.id).find((el) => el.slug === normalized);
      if (match) return match;
    }
  }
  for (const cat of manifest.categories) {
    const match = getElementsForCategory(cat.id).find((el) => el.slug === normalized);
    if (match) return match;
  }
  return undefined;
}

let iconsManifestCache: TimedEntry<{ manifest: IconsManifest; byId: Map<string, IconSetMeta> }> | null = null;
const iconShardCache = new Map<string, TimedEntry<IconRecord[]>>();

export function getIconsManifest(): IconsManifest {
  const filePath = resolvePublicDir('icons-data', 'manifest.json');
  if (!iconsManifestCache || !isFresh(filePath, iconsManifestCache.mtimeMs)) {
    const loaded = readJson<IconsManifest>(
      filePath,
      'Run `npm run icons` at repo root or set FLAWIK_DATA_ROOT.',
    );
    iconsManifestCache = {
      mtimeMs: loaded.mtimeMs,
      value: {
        manifest: loaded.value,
        byId: new Map(loaded.value.sets.map((s) => [s.id, s])),
      },
    };
    iconShardCache.clear();
  }
  return iconsManifestCache.value.manifest;
}

export function resolveIconSet(query: string): IconSetMeta | undefined {
  const manifest = getIconsManifest();
  const q = query.trim().toLowerCase();
  const direct = iconsManifestCache?.value.byId.get(q);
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
  const filePath = resolvePublicDir('icons-data', style.file);
  const cached = iconShardCache.get(key);
  if (!cached || !isFresh(filePath, cached.mtimeMs)) {
    const loaded = readJson<RawIconTuple[]>(
      filePath,
      `Missing icon shard ${style.file}. Run \`npm run icons\`.`,
    );
    const defaultVb = style.viewBox || set.viewBox || '0 0 24 24';
    const records = loaded.value.map(([name, base, category, aliases, body, viewBox]) => ({
      set,
      style,
      name,
      base,
      category,
      aliases: Array.isArray(aliases) ? aliases : [],
      body,
      viewBox: viewBox || defaultVb,
    }));
    iconShardCache.set(key, { mtimeMs: loaded.mtimeMs, value: records });
    return records;
  }
  return cached.value;
}

export function setLabelList(sets: IconSetMeta[]): string {
  return sets.map((s) => `${s.id} (${s.label})`).join(', ');
}

let stylesManifestCache: TimedEntry<StylesManifest> | null = null;
const styleDetailCache = new Map<string, TimedEntry<StyleDetail>>();

export function getStylesManifest(): StylesManifest {
  const filePath = resolvePublicDir('styles-data', 'manifest.json');
  if (!stylesManifestCache || !isFresh(filePath, stylesManifestCache.mtimeMs)) {
    stylesManifestCache = readJson<StylesManifest>(
      filePath,
      'Run `node scripts/generate-styles-data.mjs` at repo root or set FLAWIK_DATA_ROOT.',
    );
    styleDetailCache.clear();
  }
  return stylesManifestCache.value;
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
  const filePath = resolvePublicDir('styles-data', summary.file);
  const cached = styleDetailCache.get(summary.host);
  if (!cached || !isFresh(filePath, cached.mtimeMs)) {
    const loaded = readJson<StyleDetail>(
      filePath,
      `Missing style detail shard ${summary.file}.`,
    );
    styleDetailCache.set(summary.host, loaded);
    return loaded.value;
  }
  return cached.value;
}

let mobileManifestCache: TimedEntry<MobileManifest> | null = null;
const mobilePatternCache = new Map<string, TimedEntry<MobilePatternDetail>>();
const mobileGuideCache = new Map<string, TimedEntry<MobileGuideDetail>>();

export function getMobileManifest(): MobileManifest {
  const filePath = resolvePublicDir('mobile-data', 'manifest.json');
  if (!mobileManifestCache || !isFresh(filePath, mobileManifestCache.mtimeMs)) {
    mobileManifestCache = readJson<MobileManifest>(
      filePath,
      'Run `node scripts/generate-mobile-data.mjs` at repo root or set FLAWIK_DATA_ROOT.',
    );
    mobilePatternCache.clear();
    mobileGuideCache.clear();
  }
  return mobileManifestCache.value;
}

export function getMobilePatternDetail(slug: string): MobilePatternDetail | undefined {
  const safe = slug.trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
  if (!safe) return undefined;
  const manifest = getMobileManifest();
  if (!manifest.patterns.some((p) => p.slug === safe)) return undefined;
  const filePath = resolvePublicDir('mobile-data', 'patterns', `${safe}.json`);
  const cached = mobilePatternCache.get(safe);
  if (!cached || !isFresh(filePath, cached.mtimeMs)) {
    const loaded = readJson<MobilePatternDetail>(filePath, `Missing mobile pattern ${safe}.json.`);
    mobilePatternCache.set(safe, loaded);
    return loaded.value;
  }
  return cached.value;
}

export function getMobileGuideDetail(slug: string): MobileGuideDetail | undefined {
  const safe = slug.trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
  if (!safe) return undefined;
  const manifest = getMobileManifest();
  if (!manifest.guides.some((g) => g.slug === safe)) return undefined;
  const filePath = resolvePublicDir('mobile-data', 'guides', `${safe}.json`);
  const cached = mobileGuideCache.get(safe);
  if (!cached || !isFresh(filePath, cached.mtimeMs)) {
    const loaded = readJson<MobileGuideDetail>(filePath, `Missing mobile guide ${safe}.json.`);
    mobileGuideCache.set(safe, loaded);
    return loaded.value;
  }
  return cached.value;
}
