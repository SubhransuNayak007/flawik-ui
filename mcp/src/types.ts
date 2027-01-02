export interface ComponentProp {
  name: string;
  type: string;
  description: string;
}

export interface ComponentRecipe {
  palette: 'ui' | 'own';
  colours?: string;
  packages: string[];
  build: string[];
  check: string;
}

export interface ComponentFile {
  source: string;
  target: string;
  content: string;
}

export interface FlawikComponent {
  slug: string;
  title: string;
  category: string;
  categoryName: string;
  hint: string | null;
  description: string;
  interaction: string;
  props: ComponentProp[];
  recipe: ComponentRecipe | null;
  prompt: string;
  usage: string | null;
  npmDependencies: string[];
  registryDependencies: string[];
  files: ComponentFile[];
}

export interface ComponentCategory {
  id: string;
  name: string;
  description: string;
  count: number;
}

export interface ComponentsBundle {
  generatedAt: string;
  totalComponents: number;
  categories: ComponentCategory[];
  components: FlawikComponent[];
}

export interface ElementCategory {
  id: string;
  label: string;
  count: number;
  file: string;
}

export interface ElementsManifest {
  generatedAt: string;
  totalElements: number;
  skippedCount?: number;
  categories: ElementCategory[];
}

export interface CommunityElement {
  slug: string;
  title: string;
  category: string;
  categoryLabel: string;
  hint?: string;
  surface?: string;
  author?: string;
  source?: string;
  license?: string;
  repoUrl?: string;
  tags?: string[];
  html: string;
  css: string;
}

export interface IconLicense {
  spdx?: string;
  title?: string;
  name?: string;
  url?: string;
  author?: string;
  authorUrl?: string;
  attributionRequired?: boolean;
}

export interface IconStyleMeta {
  id: string;
  label: string;
  suffix: string;
  stroked: boolean;
  viewBox?: string;
  count: number;
  file: string;
}

export interface IconCategoryCount {
  name: string;
  count: number;
}

export interface IconSetMeta {
  id: string;
  label: string;
  subpath: string;
  prefix: string;
  npmPackage?: string;
  repoUrl?: string;
  version: string;
  viewBox?: string;
  defaultStrokeWidth: number;
  multicolor: boolean;
  modified: boolean;
  license: IconLicense;
  total: number;
  animatedCount: number;
  styles: IconStyleMeta[];
  categories: IconCategoryCount[];
  dart?: Record<string, string>;
}

export interface IconsManifest {
  totalIcons: number;
  totalStyles: number;
  animatedNames: string[];
  sets: IconSetMeta[];
}

/** Raw shard tuple: [name, base, category, aliases, body, viewBox?] */
export type RawIconTuple = [
  name: string,
  base: string,
  category: string,
  aliases: string[],
  body: string,
  viewBox?: string,
];

export interface IconRecord {
  set: IconSetMeta;
  style: IconStyleMeta;
  name: string;
  base: string;
  category: string;
  aliases: string[];
  body: string;
  viewBox: string;
}

export interface IconConcept {
  words: string[];
  terms: string[];
}

export interface IconMotion {
  name: string;
  label: string;
  trigger: 'hover' | 'toggle';
}

export interface IconMetaBundle {
  generatedAt: string;
  concepts: IconConcept[];
  motions: IconMotion[];
}

export interface StyleCategoryCount {
  name: string;
  count: number;
}

export interface StylePreview {
  bg: string;
  surface: string;
  text: string;
  muted: string;
  border: string;
  accent: string;
  onAccent: string;
  radius: string;
}

export interface StyleSummary {
  name: string;
  host: string;
  file: string;
  category: string;
  theme: 'light' | 'dark';
  description: string;
  fonts: string[];
  swatches: string[];
  screenshot?: string;
  preview: StylePreview;
  colorCount: number;
  typeCount: number;
  sitepeel?: string;
  rawUrl?: string;
}

export interface StylesManifest {
  generatedAt: string;
  name: string;
  credit: string;
  creditUrl?: string;
  repoUrl?: string;
  license: string;
  totalBrands: number;
  categories: StyleCategoryCount[];
  brands: StyleSummary[];
}

export interface StyleDetail extends StyleSummary {
  colors: Record<string, string>;
  typography: Record<string, Record<string, string> | string>;
  rounded: Record<string, string>;
  spacing: Record<string, string>;
  components: Record<string, Record<string, string>>;
  cssVars: string;
  markdown: string;
  rulesMarkdown: string;
  credit: string;
  license: string;
  repoUrl: string;
}

export interface MobileSnippet {
  platform: string;
  repo: string;
  license: string;
  filePath: string;
  url: string;
  code: string;
}

export interface MobilePatternSummary {
  slug: string;
  twinId: string;
  title: string;
  category: string;
  defaultPlatform: string;
  summary: string;
  tags: string[];
  snippetCount: number;
  platforms: string[];
}

export interface MobilePatternDetail extends Omit<MobilePatternSummary, 'snippetCount' | 'platforms'> {
  snippets: MobileSnippet[];
}

export interface MobileTokenSet {
  id: string;
  name: string;
  platform: string;
  description: string;
  colors: {
    light: Record<string, { hex: string; role: string }>;
    dark: Record<string, { hex: string; role: string }>;
  };
  typography: Array<{ role: string; size: string; lineHeight: string; weight: number; tracking: string }>;
  radii: Record<string, string>;
  spacing: Record<string, string>;
  motion?: Record<string, string>;
}

export interface MobileGuideSummary {
  slug: string;
  name: string;
  category: string;
  variants: string[];
  image?: string;
  theme?: 'light' | 'dark';
  font?: string;
  summary?: string;
  tabs?: string[];
  palette?: Record<string, string>;
  swatches?: string[];
}

export interface MobileGuideDetail extends MobileGuideSummary {
  repo: string;
  license: string;
  sourceUrl: string;
  contents: Record<string, string>;
}

export interface MobileManifest {
  generatedAt: string;
  counts: {
    patterns: number;
    snippets: number;
    guides: number;
    guideFiles: number;
    tokenSets: number;
  };
  patterns: MobilePatternSummary[];
  tokenSets: Array<{ id: string; name: string; platform: string; colorCount: number; typeCount: number }>;
  tokens: MobileTokenSet[];
  guideCategories: string[];
  guides: MobileGuideSummary[];
}
