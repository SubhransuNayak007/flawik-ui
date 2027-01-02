#!/usr/bin/env node
/**
 * Integrates ALL 10 requested flagship Mobile UI repositories into Flawik `/mobile`:
 *  1. EmergeTools/Pow (MIT) — iOS spring, particle & haptic effects/transitions
 *  2. nathantannar4/Transmission (BSD-2-Clause) — iOS zoom & matched-geometry transitions
 *  3. nikstar/VariableBlur (MIT) — iOS progressive Gaussian blur overlays
 *  4. aheze/Popovers (MIT) — iOS floating, draggable PiP popovers & multi-window overlays
 *  5. chrisbanes/haze (Apache-2.0) — Android hardware-accelerated blur & refraction
 *  6. Calvin-LL/Reorderable (Apache-2.0) — Android drag-and-drop lists & grids
 *  7. saket/telephoto (Apache-2.0) — Android pan/zoom media & transient peek overlays
 *  8. lodev09/react-native-true-sheet (MIT) — RN native bottom sheets with detents & Liquid Glass
 *  9. gunnartorfis/sonner-native-toasts (MIT) — RN stackable swipe-to-dismiss toasts
 * 10. dominicstop/react-native-ios-context-menu (MIT) — RN native iOS UIMenu context menus
 *
 * Every source file is copied UNTRUNCATED with exact repo, file path, SPDX license,
 * and `git symbolic-ref --short HEAD` verified GitHub blob URL.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const VENDOR = path.join(ROOT, 'vendor-sources');
const DATA = path.join(ROOT, 'public', 'mobile-data');
const PATTERNS_DIR = path.join(DATA, 'patterns');
const ITEMS_DIR = path.join(DATA, 'library-items');
const MANIFEST_PATH = path.join(DATA, 'manifest.json');
const LIB_INDEX_PATH = path.join(DATA, 'library-index.json');
const AUDIT_PATH = path.join(ROOT, 'docs', 'mobile-sources-audit.json');

const branchCache = new Map();
function detectBranch(group, folder) {
  const repoDir = path.join(VENDOR, group, folder);
  if (branchCache.has(repoDir)) return branchCache.get(repoDir);
  let branch = 'main';
  try {
    if (fs.existsSync(path.join(repoDir, '.git'))) {
      branch = execFileSync('git', ['-C', repoDir, 'symbolic-ref', '--short', 'HEAD'], { encoding: 'utf8' }).trim() || 'main';
    }
  } catch { /* fallback main */ }
  branchCache.set(repoDir, branch);
  return branch;
}

function readFull(group, folder, repoFile) {
  const full = path.join(VENDOR, group, folder, repoFile);
  if (!fs.existsSync(full)) return null;
  return fs.readFileSync(full, 'utf8').replace(/\r\n/g, '\n');
}

function makeSnippet(label, group, repo, license, repoFile) {
  const folder = repo.replace('/', '__');
  const code = readFull(group, folder, repoFile);
  if (!code) {
    console.warn(`  [warn] missing file: ${group}/${folder}/${repoFile}`);
    return null;
  }
  const branch = detectBranch(group, folder);
  const encoded = repoFile.split('/').map(encodeURIComponent).join('/');
  return {
    platform: label,
    repo,
    license,
    filePath: repoFile,
    url: `https://github.com/${repo}/blob/${branch}/${encoded}`,
    code,
  };
}

function parseParamsBlock(block) {
  const args = [];
  if (!block) return args;
  let depth = 0;
  let cur = '';
  const parts = [];
  for (const ch of block) {
    if ('<([{\''.includes(ch)) depth++;
    if ('>)]}'.includes(ch)) depth = Math.max(0, depth - 1);
    if (ch === ',' && depth === 0) { parts.push(cur); cur = ''; } else { cur += ch; }
  }
  if (cur.trim()) parts.push(cur);
  for (const raw of parts.slice(0, 28)) {
    const line = raw.replace(/\/\/[^\n]*/g, '').replace(/\s+/g, ' ').trim();
    if (!line || (line.startsWith('@') && !line.includes(':'))) continue;
    const m = line.match(/^(?:(?:public|internal|private|override|required|var|let|val|final|const)\s+)*([a-zA-Z_][a-zA-Z0-9_]*)\??\s*:\s*([^=]+?)(?:\s*=\s*(.+))?$/);
    if (m) {
      args.push({ name: m[1], type: m[2].trim().slice(0, 80), defaultValue: m[3] ? m[3].trim().slice(0, 60) : null });
    }
  }
  return args;
}

function extractApi(code, ext) {
  const args = [];
  const symbols = [];
  if (ext === '.swift') {
    for (const m of code.matchAll(/(?:public\s+)?(?:struct|class|enum|protocol)\s+([A-Z][A-Za-z0-9_]*)/g)) {
      if (!symbols.includes(m[1])) symbols.push(m[1]);
    }
    const initMatch = code.match(/(?:public\s+)?init\s*\(([\s\S]{0,1400}?)\)\s*(?:\{|where)/);
    if (initMatch) args.push(...parseParamsBlock(initMatch[1]));
  } else if (ext === '.tsx' || ext === '.ts') {
    for (const m of code.matchAll(/export\s+(?:default\s+)?(?:function|const|class|interface|type)\s+([A-Za-z_][A-Za-z0-9_]*)/g)) {
      if (!symbols.includes(m[1])) symbols.push(m[1]);
      if (symbols.length >= 8) break;
    }
    const propsMatch = code.match(/(?:export\s+)?(?:interface|type)\s+[A-Za-z0-9_]*Props[A-Za-z0-9_]*\s*(?:=\s*|\s*extends[^{]+)?\{([\s\S]{0,2000}?)\n\}/);
    if (propsMatch) {
      for (const row of propsMatch[1].matchAll(/^\s*([a-zA-Z_][a-zA-Z0-9_]*)\??\s*:\s*([^;\n]+);?/gm)) {
        args.push({ name: row[1], type: row[2].trim().slice(0, 80), defaultValue: row[0].includes('?:') ? 'optional' : null });
        if (args.length >= 24) break;
      }
    }
  }
  return { symbols: symbols.slice(0, 6), args: args.slice(0, 24) };
}

function walkFiles(dir, exts, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir)) {
    if (entry === '.git' || entry === 'node_modules' || entry === 'build') continue;
    const full = path.join(dir, entry);
    let stat;
    try { stat = fs.statSync(full); } catch { continue; }
    if (stat.isDirectory()) walkFiles(full, exts, out);
    else if (exts.includes(path.extname(entry)) && stat.size > 120 && stat.size < 85000) out.push(full);
  }
  return out;
}

function slugify(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 96);
}

const FLAGSHIP_10 = [
  {
    slug: 'pow-spring-effects',
    twinId: 'pow-spring-effects',
    title: 'Pow Effects & Transitions',
    category: 'Motion & Haptics',
    defaultPlatform: 'ios',
    summary: 'Delightful SwiftUI spring, particle, glow, ping, shake, push-down, and haptic micro-interaction effects and transitions from EmergeTools/Pow.',
    tags: ['iOS', 'SwiftUI', 'Pow', 'Haptics'],
    repo: 'EmergeTools/Pow',
    license: 'MIT',
    group: 'ios',
    files: [
      ['JumpEffect', 'Sources/Pow/Effects/JumpEffect.swift'],
      ['ShakeEffect', 'Sources/Pow/Effects/ShakeEffect.swift'],
      ['PulseEffect', 'Sources/Pow/Effects/PulseEffect.swift'],
      ['GlowEffect', 'Sources/Pow/Effects/GlowEffect.swift'],
      ['SprayEffect', 'Sources/Pow/Effects/SprayEffect.swift'],
      ['PingEffect', 'Sources/Pow/Effects/PingEffect.swift'],
      ['PushDownEffect', 'Sources/Pow/Effects/PushDownEffect.swift'],
      ['RisingParticleEffect', 'Sources/Pow/Effects/RisingParticleEffect.swift'],
      ['HapticFeedbackEffect', 'Sources/Pow/Effects/HapticFeedbackEffect.swift'],
      ['Boing Transition', 'Sources/Pow/Transitions/Boing.swift'],
      ['Iris Transition', 'Sources/Pow/Transitions/Iris.swift'],
      ['Flip Transition', 'Sources/Pow/Transitions/Flip.swift'],
    ],
  },
  {
    slug: 'transmission-zoom-transitions',
    twinId: 'transmission-zoom-transitions',
    title: 'Transmission Zoom Transitions',
    category: 'Navigation & Sheets',
    defaultPlatform: 'ios',
    summary: 'Interactive SwiftUI view presentations, matched-geometry app-opening zoom transitions, and sheet controllers from nathantannar4/Transmission.',
    tags: ['iOS', 'SwiftUI', 'Transmission', 'Transitions'],
    repo: 'nathantannar4/Transmission',
    license: 'BSD-2-Clause',
    group: 'ios',
    files: [
      ['ZoomDestinationLink', 'Sources/Transmission/Sources/Transitions/DestinationLink Transitions/ZoomDestinationLinkTransition.swift'],
      ['MatchedGeometry', 'Sources/Transmission/Sources/Transitions/DestinationLink Transitions/MatchedGeometryDestinationLinkTransition.swift'],
      ['SheetPresentationLink', 'Sources/Transmission/Sources/Transitions/PresentationLink Transitions/SheetPresentationLinkTransition.swift'],
      ['ZoomTransitionOptions', 'Sources/Transmission/Sources/Transitions/ZoomTransitionOptions.swift'],
      ['CornerRadiusOptions', 'Sources/Transmission/Sources/Transitions/CornerRadiusOptions.swift'],
      ['CrossDissolve', 'Sources/Transmission/Sources/Transitions/DestinationLink Transitions/CrossDissolveDestinationLinkTransition.swift'],
      ['PushDestinationLink', 'Sources/Transmission/Sources/Transitions/DestinationLink Transitions/PushDestinationLinkTransition.swift'],
      ['ContextMenuPreview', 'Sources/Transmission/Sources/ContextMenuLinkPreviewTransition.swift'],
    ],
  },
  {
    slug: 'variable-blur-overlays',
    twinId: 'variable-blur-overlays',
    title: 'VariableBlur Progressive Overlays',
    category: 'Shaders & Glass',
    defaultPlatform: 'ios',
    summary: 'Smooth progressive gradient Gaussian blur overlays for SwiftUI navigation bars, headers, and bottom edges from nikstar/VariableBlur.',
    tags: ['iOS', 'SwiftUI', 'VariableBlur', 'Glass'],
    repo: 'nikstar/VariableBlur',
    license: 'MIT',
    group: 'ios',
    files: [
      ['VariableBlur.swift', 'Sources/VariableBlur/VariableBlur.swift'],
      ['BackgroundBlur.swift', 'Sources/VariableBlur/BackgroundBlur.swift'],
      ['Package.swift', 'Package.swift'],
    ],
  },
  {
    slug: 'aheze-floating-popovers',
    twinId: 'aheze-floating-popovers',
    title: 'Popovers & Floating PiP Windows',
    category: 'Feedback & Overlays',
    defaultPlatform: 'ios',
    summary: 'Floating, draggable picture-in-picture popovers, anchored menus, and multi-window SwiftUI overlays from aheze/Popovers.',
    tags: ['iOS', 'SwiftUI', 'Popovers', 'PiP'],
    repo: 'aheze/Popovers',
    license: 'MIT',
    group: 'ios',
    files: [
      ['Popover.swift', 'Sources/Popover.swift'],
      ['Popover+Attributes', 'Sources/Popover+Attributes.swift'],
      ['Popover+Positioning', 'Sources/Popover+Positioning.swift'],
      ['PopoverWindows.swift', 'Sources/PopoverWindows.swift'],
      ['PopoverModel.swift', 'Sources/PopoverModel.swift'],
      ['Menu.swift', 'Sources/Templates/Menu/Menu.swift'],
      ['Alert.swift', 'Sources/Templates/Alert.swift'],
      ['Blur.swift', 'Sources/Templates/Blur.swift'],
    ],
  },
  {
    slug: 'chrisbanes-haze-glass',
    twinId: 'chrisbanes-haze-glass',
    title: 'Haze Real-Time Glass Blur',
    category: 'Shaders & Glass',
    defaultPlatform: 'android',
    summary: 'Hardware-accelerated background blur, tinting, and progressive refraction surfaces for Jetpack Compose and KMP from chrisbanes/haze.',
    tags: ['Android', 'Compose', 'Haze', 'Glass'],
    repo: 'chrisbanes/haze',
    license: 'Apache-2.0',
    group: 'android',
    files: [
      ['Haze.kt', 'haze/src/commonMain/kotlin/dev/chrisbanes/haze/Haze.kt'],
      ['HazeEffect.kt', 'haze/src/commonMain/kotlin/dev/chrisbanes/haze/HazeEffect.kt'],
      ['HazeEffect.android.kt', 'haze/src/androidMain/kotlin/dev/chrisbanes/haze/HazeEffect.android.kt'],
      ['HazeEffectNode.kt', 'haze/src/commonMain/kotlin/dev/chrisbanes/haze/HazeEffectNode.kt'],
      ['HazeBackdropRenderer', 'haze/src/commonMain/kotlin/dev/chrisbanes/haze/HazeBackdropRenderer.kt'],
      ['HazeEffectSurface.kt', 'haze/src/commonMain/kotlin/dev/chrisbanes/haze/HazeEffectSurface.kt'],
    ],
  },
  {
    slug: 'calvin-reorderable',
    twinId: 'calvin-reorderable',
    title: 'Reorderable Lists & Grids',
    category: 'Gestures & Lists',
    defaultPlatform: 'android',
    summary: 'Smooth drag-and-drop reordering for Compose LazyColumn, LazyRow, LazyGrid, and staggered grids from Calvin-LL/Reorderable.',
    tags: ['Android', 'Compose', 'Reorderable', 'Gestures'],
    repo: 'Calvin-LL/Reorderable',
    license: 'Apache-2.0',
    group: 'android',
    files: [
      ['ReorderableLazyList.kt', 'reorderable/src/commonMain/kotlin/sh/calvin/reorderable/ReorderableLazyList.kt'],
      ['ReorderableLazyGrid.kt', 'reorderable/src/commonMain/kotlin/sh/calvin/reorderable/ReorderableLazyGrid.kt'],
      ['ReorderableLazyStaggeredGrid', 'reorderable/src/commonMain/kotlin/sh/calvin/reorderable/ReorderableLazyStaggeredGrid.kt'],
      ['ReorderableList.kt', 'reorderable/src/commonMain/kotlin/sh/calvin/reorderable/ReorderableList.kt'],
      ['DragGestureDetector.kt', 'reorderable/src/commonMain/kotlin/sh/calvin/reorderable/DragGestureDetector.kt'],
      ['draggable.kt', 'reorderable/src/commonMain/kotlin/sh/calvin/reorderable/draggable.kt'],
      ['Scroller.kt', 'reorderable/src/commonMain/kotlin/sh/calvin/reorderable/Scroller.kt'],
    ],
  },
  {
    slug: 'saket-telephoto-zoom',
    twinId: 'saket-telephoto-zoom',
    title: 'telephoto Pan, Zoom & Peek',
    category: 'Media & Zoom',
    defaultPlatform: 'android',
    summary: 'Pan/zoom media gestures with sub-sampling image decoding, flick-to-dismiss, and transient peek overlays from saket/telephoto.',
    tags: ['Android', 'Compose', 'telephoto', 'Media'],
    repo: 'saket/telephoto',
    license: 'Apache-2.0',
    group: 'android',
    files: [
      ['Zoomable.kt', 'zoomable/src/commonMain/kotlin/me/saket/telephoto/zoomable/Zoomable.kt'],
      ['DoubleClickToZoomListener', 'zoomable/src/commonMain/kotlin/me/saket/telephoto/zoomable/DoubleClickToZoomListener.kt'],
      ['DynamicZoomSpec.kt', 'zoomable/src/commonMain/kotlin/me/saket/telephoto/zoomable/DynamicZoomSpec.kt'],
      ['EnabledZoomGestures.kt', 'zoomable/src/commonMain/kotlin/me/saket/telephoto/zoomable/EnabledZoomGestures.kt'],
      ['FlickToDismiss.kt', 'flick/src/commonMain/kotlin/me/saket/telephoto/flick/FlickToDismiss.kt'],
      ['FlickToDismissState.kt', 'flick/src/commonMain/kotlin/me/saket/telephoto/flick/FlickToDismissState.kt'],
    ],
  },
  {
    slug: 'rn-true-sheet',
    twinId: 'rn-true-sheet',
    title: 'True Sheet Native Detents',
    category: 'Navigation & Sheets',
    defaultPlatform: 'ios',
    summary: 'Pure native React Native bottom sheets with synchronous detents, peek overlays, and Liquid Glass surfaces from lodev09/react-native-true-sheet.',
    tags: ['React Native', 'iOS', 'Android', 'True Sheet'],
    repo: 'lodev09/react-native-true-sheet',
    license: 'MIT',
    group: 'mobile',
    files: [
      ['TrueSheet.tsx', 'src/TrueSheet.tsx'],
      ['TrueSheet.types.ts', 'src/TrueSheet.types.ts'],
      ['TrueSheet.web.tsx', 'src/TrueSheet.web.tsx'],
      ['TrueSheetBackground.tsx', 'src/TrueSheetBackground.tsx'],
      ['TrueSheetOverlay.tsx', 'src/TrueSheetOverlay.tsx'],
      ['TrueSheetPeek.tsx', 'src/TrueSheetPeek.tsx'],
      ['detentBackgrounds.ts', 'src/detentBackgrounds.ts'],
    ],
  },
  {
    slug: 'sonner-native-toasts',
    twinId: 'sonner-native-toasts',
    title: 'Sonner Native Toast Stack',
    category: 'Feedback & Overlays',
    defaultPlatform: 'ios',
    summary: 'Stackable, swipe-to-dismiss React Native toast notifications powered by Reanimated springs from gunnartorfis/sonner-native-toasts.',
    tags: ['React Native', 'Reanimated', 'Sonner', 'Toasts'],
    repo: 'gunnartorfis/sonner-native-toasts',
    license: 'MIT',
    group: 'mobile',
    files: [
      ['toaster.tsx', 'src/toaster.tsx'],
      ['toast.tsx', 'src/toast.tsx'],
      ['gestures.tsx', 'src/gestures.tsx'],
      ['animations.ts', 'src/animations.ts'],
      ['swipe-utils.ts', 'src/swipe-utils.ts'],
      ['toast-store.ts', 'src/toast-store.ts'],
      ['toast-fns.ts', 'src/toast-fns.ts'],
      ['types.ts', 'src/types.ts'],
    ],
  },
  {
    slug: 'rn-ios-context-menu',
    twinId: 'rn-ios-context-menu',
    title: 'Native iOS UIMenu Context Menu',
    category: 'Feedback & Overlays',
    defaultPlatform: 'ios',
    summary: 'Native iOS UIMenu context menus, deferred elements, and interactive auxiliary preview animations from dominicstop/react-native-ios-context-menu.',
    tags: ['React Native', 'iOS', 'UIMenu', 'Context Menu'],
    repo: 'dominicstop/react-native-ios-context-menu',
    license: 'MIT',
    group: 'mobile',
    files: [
      ['ContextMenuView.tsx', 'src/components/ContextMenuView/ContextMenuView.tsx'],
      ['ContextMenuButton.tsx', 'src/components/ContextMenuButton/ContextMenuButton.tsx'],
      ['ContextMenuViewTypes.ts', 'src/components/ContextMenuView/ContextMenuViewTypes.ts'],
      ['RNIMenuItem.swift', 'ios/RNIContextMenu/RNIMenuItem.swift'],
      ['RNIMenuActionItem.swift', 'ios/RNIContextMenu/RNIMenuActionItem.swift'],
      ['RNIDeferredMenuElement', 'ios/RNIContextMenu/RNIDeferredMenuElement.swift'],
      ['RNIMenuPreviewConfig', 'ios/RNIContextMenu/RNIMenuPreviewConfig.swift'],
    ],
  },
];

const NEW_AUDIT_SOURCES = [
  { name: 'VariableBlur', category: 'iOS Native', repo: 'nikstar/VariableBlur', url: 'https://github.com/nikstar/VariableBlur', stars: 711, license: 'MIT', language: 'Swift', status: 'staged', allowedForCode: true, description: 'SwiftUI variable blur (progressive blur)' },
  { name: 'Popovers', category: 'iOS Native', repo: 'aheze/Popovers', url: 'https://github.com/aheze/Popovers', stars: 2210, license: 'MIT', language: 'Swift', status: 'staged', allowedForCode: true, description: 'Floating draggable SwiftUI popovers and multi-window overlays' },
  { name: 'Sonner Native Toasts', category: 'React Native & Expo', repo: 'gunnartorfis/sonner-native-toasts', url: 'https://github.com/gunnartorfis/sonner-native-toasts', stars: 1373, license: 'MIT', language: 'TypeScript', status: 'staged', allowedForCode: true, description: 'Stackable swipe-to-dismiss React Native toast component powered by Reanimated' },
  { name: 'react-native-ios-context-menu', category: 'React Native & Expo', repo: 'dominicstop/react-native-ios-context-menu', url: 'https://github.com/dominicstop/react-native-ios-context-menu', stars: 698, license: 'MIT', language: 'TypeScript', status: 'staged', allowedForCode: true, description: 'Native iOS UIMenu context menus with interactive preview animations' },
];

const NEW_LIB_CONFIGS = [
  { group: 'ios', repo: 'nikstar/VariableBlur', platform: 'iOS SwiftUI', category: 'Shaders & Glass', twinId: 'variable-blur-overlays', license: 'MIT', exts: ['.swift'], roots: ['Sources'] },
  { group: 'ios', repo: 'aheze/Popovers', platform: 'iOS SwiftUI', category: 'Feedback & Overlays', twinId: 'aheze-floating-popovers', license: 'MIT', exts: ['.swift'], roots: ['Sources'] },
  { group: 'mobile', repo: 'gunnartorfis/sonner-native-toasts', platform: 'React Native', category: 'Toasts & Banners', twinId: 'sonner-native-toasts', license: 'MIT', exts: ['.ts', '.tsx'], roots: ['src'] },
  { group: 'mobile', repo: 'dominicstop/react-native-ios-context-menu', platform: 'React Native', category: 'Menus & Popovers', twinId: 'rn-ios-context-menu', license: 'MIT', exts: ['.ts', '.tsx', '.swift'], roots: ['src', 'ios/RNIContextMenu'] },
];

function main() {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  const libIndex = JSON.parse(fs.readFileSync(LIB_INDEX_PATH, 'utf8'));
  const audit = JSON.parse(fs.readFileSync(AUDIT_PATH, 'utf8'));

  // 1. Write all 10 flagship pattern files (UNTRUNCATED!)
  const newPatternSummaries = [];
  for (const def of FLAGSHIP_10) {
    const snippets = def.files
      .map(([label, fp]) => makeSnippet(label, def.group, def.repo, def.license, fp))
      .filter(Boolean);
    const payload = {
      slug: def.slug,
      twinId: def.twinId,
      title: def.title,
      category: def.category,
      defaultPlatform: def.defaultPlatform,
      summary: def.summary,
      tags: def.tags,
      snippets,
    };
    fs.writeFileSync(path.join(PATTERNS_DIR, `${def.slug}.json`), JSON.stringify(payload));
    newPatternSummaries.push({
      slug: def.slug,
      twinId: def.twinId,
      title: def.title,
      category: def.category,
      defaultPlatform: def.defaultPlatform,
      summary: def.summary,
      tags: def.tags,
      snippetCount: snippets.length,
      platforms: snippets.map((s) => s.platform),
    });
    console.log(`  [pattern] ${def.slug}: ${snippets.length} full untruncated files from ${def.repo}`);
  }

  // Merge: put the 10 requested flagship repos FIRST, preserve existing non-duplicate patterns
  const newSlugs = new Set(newPatternSummaries.map((p) => p.slug));
  manifest.patterns = [...newPatternSummaries, ...manifest.patterns.filter((p) => !newSlugs.has(p.slug))];

  // Recount total snippets on disk accurately
  let totalSnippets = 0;
  const excerptRepos = new Set(['radix-ui/colors', 'meliwat/awesome-ios-design-md']);
  const excerptCountByRepo = new Map();
  for (const p of manifest.patterns) {
    const pd = JSON.parse(fs.readFileSync(path.join(PATTERNS_DIR, `${p.slug}.json`), 'utf8'));
    totalSnippets += pd.snippets.length;
    for (const s of pd.snippets) {
      excerptRepos.add(s.repo);
      excerptCountByRepo.set(s.repo, (excerptCountByRepo.get(s.repo) || 0) + 1);
    }
  }

  // 2. Add full source files from the 4 newly staged repos into library-index & library-items
  const existingIds = new Set(libIndex.items.map((i) => i.id));
  const existingRepos = new Set(libIndex.repos || []);
  const existingCats = new Set(libIndex.categories || []);
  let addedLibCount = 0;

  // Remove stale entries for the 4 repos so reruns are idempotent
  const newRepoNames = new Set(NEW_LIB_CONFIGS.map((c) => c.repo));
  libIndex.items = libIndex.items.filter((i) => !newRepoNames.has(i.repo));

  for (const cfg of NEW_LIB_CONFIGS) {
    const folder = cfg.repo.replace('/', '__');
    const repoDir = path.join(VENDOR, cfg.group, folder);
    if (!fs.existsSync(repoDir)) continue;
    const branch = detectBranch(cfg.group, folder);

    let files = [];
    for (const r of cfg.roots) walkFiles(path.join(repoDir, r), cfg.exts, files);
    files = [...new Set(files)].sort();

    for (const full of files) {
      const rel = path.relative(repoDir, full).replaceAll('\\', '/');
      if (/(__tests__|\/test\/|\/tests\/|\.test\.|\.spec\.)/i.test(`/${rel}`)) continue;
      const code = fs.readFileSync(full, 'utf8').replace(/\r\n/g, '\n');
      const ext = path.extname(full);
      const lineCount = code.split('\n').length;
      if (lineCount < 6) continue;
      const { symbols, args } = extractApi(code, ext);
      const rawName = path.basename(full, ext).replace(/[-_+]/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2').trim();
      const title = symbols[0] && symbols[0].length >= 3 && symbols[0].length <= 42 ? symbols[0] : rawName;

      let id = slugify(`${cfg.repo.split('/')[1]}-${path.basename(full, ext)}`);
      let n = 2;
      while (existingIds.has(id)) id = slugify(`${cfg.repo.split('/')[1]}-${path.basename(full, ext)}-${n++}`);
      existingIds.add(id);

      const encoded = rel.split('/').map(encodeURIComponent).join('/');
      const detail = {
        id, title, repo: cfg.repo, platform: cfg.platform, category: cfg.category,
        twinId: cfg.twinId, license: cfg.license, filePath: rel, ext: ext.slice(1),
        url: `https://github.com/${cfg.repo}/blob/${branch}/${encoded}`,
        lineCount, symbols, args, code,
      };
      fs.writeFileSync(path.join(ITEMS_DIR, `${id}.json`), JSON.stringify(detail));
      libIndex.items.push({
        id, title, repo: cfg.repo, platform: cfg.platform, category: cfg.category,
        twinId: cfg.twinId, license: cfg.license, ext: ext.slice(1),
        lineCount, argCount: args.length, fileName: path.basename(full),
      });
      existingRepos.add(cfg.repo);
      existingCats.add(cfg.category);
      addedLibCount++;
    }
  }

  libIndex.totalItems = libIndex.items.length;
  libIndex.totalRepos = existingRepos.size;
  libIndex.totalLines = libIndex.items.reduce((s, i) => s + i.lineCount, 0);
  libIndex.totalArgs = libIndex.items.reduce((s, i) => s + i.argCount, 0);
  libIndex.repos = [...existingRepos].sort();
  libIndex.categories = [...existingCats].sort();
  libIndex.generatedAt = new Date().toISOString();
  fs.writeFileSync(LIB_INDEX_PATH, JSON.stringify(libIndex));

  // 3. Add the 4 new repos to audit JSON + manifest sources if missing
  for (const src of NEW_AUDIT_SOURCES) {
    if (!audit.sources.some((s) => s.repo === src.repo)) {
      audit.sources.push({ ...src, kind: 'github', stagedPath: `vendor-sources/${src.category.includes('iOS') ? 'ios' : 'mobile'}/${src.repo.replace('/', '__')}` });
    }
    if (!manifest.sources.some((s) => s.repo === src.repo)) {
      manifest.sources.push({
        name: src.name,
        category: src.category,
        repo: src.repo,
        url: src.url,
        stars: src.stars,
        license: src.license,
        language: src.language,
        status: 'staged',
        allowedForCode: true,
        excerptCount: excerptCountByRepo.get(src.repo) || 0,
        description: src.description,
      });
    }
  }

  // Refresh excerpt counts across all sources
  for (const s of manifest.sources) {
    if (s.repo && excerptCountByRepo.has(s.repo)) {
      s.excerptCount = excerptCountByRepo.get(s.repo);
    }
  }

  audit.summary.total = audit.sources.length;
  audit.summary.github = audit.sources.filter((s) => s.kind === 'github').length;
  audit.summary.staged = audit.sources.filter((s) => s.status === 'staged').length;
  fs.writeFileSync(AUDIT_PATH, JSON.stringify(audit, null, 2) + '\n');

  manifest.counts.totalSources = manifest.sources.length;
  manifest.counts.githubRepos = audit.summary.github;
  manifest.counts.stagedLocally = manifest.sources.filter((s) => s.status === 'staged').length;
  manifest.counts.approvedPermissive = manifest.sources.filter((s) => s.allowedForCode).length;
  manifest.counts.patterns = manifest.patterns.length;
  manifest.counts.snippets = totalSnippets;
  manifest.counts.uniqueExcerptRepos = excerptRepos.size;
  manifest.generatedAt = new Date().toISOString();
  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest));

  console.log(`\nDONE: added ${addedLibCount} full library files from 4 new repos.`);
  console.log('Manifest counts:', JSON.stringify(manifest.counts, null, 2));
  console.log('Library totals:', JSON.stringify({ totalItems: libIndex.totalItems, totalRepos: libIndex.totalRepos, totalLines: libIndex.totalLines, totalArgs: libIndex.totalArgs }, null, 2));
}

main();
