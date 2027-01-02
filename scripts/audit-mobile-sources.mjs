#!/usr/bin/env node
/**
 * Audits all iOS, Android, React Native, Flutter, Design Token, Design System,
 * Template, UI Kit, and Icon sources requested for Flawik Mobile.
 *
 * Output:
 *   docs/mobile-sources-audit.json
 *   docs/MOBILE-SOURCES-AUDIT.md
 *
 * License policy (approved 2027-01-01):
 *   - Allowed for code/token staging: MIT, ISC, CC0-1.0, OFL-1.1, Apache-2.0,
 *     BSD-2-Clause, BSD-3-Clause, CC-BY-4.0 (with attribution), Unlicense.
 *   - Link-only reference: commercial, proprietary, Figma-only, NOASSERTION
 *     without confirmed permissive LICENSE, GPL/LGPL/AGPL, or non-commercial.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const VENDOR = path.join(ROOT, 'vendor-sources');
const OUT_JSON = path.join(ROOT, 'docs', 'mobile-sources-audit.json');
const OUT_MD = path.join(ROOT, 'docs', 'MOBILE-SOURCES-AUDIT.md');

const ALLOWED_SPDX = new Set([
  'MIT', 'ISC', 'CC0-1.0', 'OFL-1.1', 'Apache-2.0',
  'BSD-2-Clause', 'BSD-3-Clause', 'CC-BY-4.0', 'Unlicense', '0BSD',
]);

const SOURCES = [
  // iOS Native (SwiftUI, UIKit & Liquid Glass)
  { category: 'iOS Native', name: 'Apple Design Resources (iOS 27 & SF Symbols 27)', url: 'https://developer.apple.com/design/resources/', kind: 'reference', note: 'Official Apple design downloads (Apple license — link-only)' },
  { category: 'iOS Native', name: 'Nuke (Nuke + NukeUI)', repo: 'kean/Nuke', url: 'https://github.com/kean/Nuke', kind: 'github' },
  { category: 'iOS Native', name: 'SwiftUIX', repo: 'SwiftUIX/SwiftUIX', url: 'https://github.com/SwiftUIX/SwiftUIX', kind: 'github' },
  { category: 'iOS Native', name: 'SwiftUI Introspect', repo: 'siteline/swiftui-introspect', url: 'https://github.com/siteline/swiftui-introspect', kind: 'github' },
  { category: 'iOS Native', name: 'Pow', repo: 'EmergeTools/Pow', url: 'https://github.com/EmergeTools/Pow', kind: 'github' },
  { category: 'iOS Native', name: 'Exyte PopupView', repo: 'exyte/PopupView', url: 'https://github.com/exyte/PopupView', kind: 'github' },
  { category: 'iOS Native', name: 'SFSafeSymbols', repo: 'SFSafeSymbols/SFSafeSymbols', url: 'https://github.com/SFSafeSymbols/SFSafeSymbols', kind: 'github' },
  { category: 'iOS Native', name: 'Vortex', repo: 'twostraws/Vortex', url: 'https://github.com/twostraws/Vortex', kind: 'github' },
  { category: 'iOS Native', name: 'Transmission', repo: 'nathantannar4/Transmission', url: 'https://github.com/nathantannar4/Transmission', kind: 'github' },
  { category: 'iOS Native', name: 'Inferno', repo: 'twostraws/Inferno', url: 'https://github.com/twostraws/Inferno', kind: 'github' },
  { category: 'iOS Native', name: 'LiquidGlassKit', repo: 'DnV1eX/LiquidGlassKit', url: 'https://github.com/DnV1eX/LiquidGlassKit', kind: 'github' },

  // Android Native (Jetpack Compose & Material 3 Expressive)
  { category: 'Android Native', name: 'Compose Material 3 (1.5.0 Expressive)', url: 'https://developer.android.com/jetpack/androidx/releases/compose-material3', kind: 'reference', note: 'AndroidX release notes & Material 3 Expressive spec' },
  { category: 'Android Native', name: 'Material Components for Android (MDC-Android)', repo: 'material-components/material-components-android', url: 'https://github.com/material-components/material-components-android', kind: 'github' },
  { category: 'Android Native', name: 'Compose Unstyled', repo: 'composablehorizons/compose-unstyled', url: 'https://github.com/composablehorizons/compose-unstyled', kind: 'github' },
  { category: 'Android Native', name: 'MaterialKolor', repo: 'jordond/materialkolor', url: 'https://github.com/jordond/materialkolor', kind: 'github' },
  { category: 'Android Native', name: 'Haze', repo: 'chrisbanes/haze', url: 'https://github.com/chrisbanes/haze', kind: 'github' },
  { category: 'Android Native', name: 'Calf', repo: 'MohamedRejeb/Calf', url: 'https://github.com/MohamedRejeb/Calf', kind: 'github' },
  { category: 'Android Native', name: 'Vico', repo: 'patrykandpatrick/vico', url: 'https://github.com/patrykandpatrick/vico', kind: 'github' },
  { category: 'Android Native', name: 'Calendar', repo: 'kizitonwose/Calendar', url: 'https://github.com/kizitonwose/Calendar', kind: 'github' },
  { category: 'Android Native', name: 'Telephoto', repo: 'saket/telephoto', url: 'https://github.com/saket/telephoto', kind: 'github' },
  { category: 'Android Native', name: 'Reorderable', repo: 'Calvin-LL/Reorderable', url: 'https://github.com/Calvin-LL/Reorderable', kind: 'github' },
  { category: 'Android Native', name: 'AndroidLiquidGlass (Backdrop)', repo: 'Kyant0/AndroidLiquidGlass', url: 'https://github.com/Kyant0/AndroidLiquidGlass', kind: 'github' },
  { category: 'Android Native', name: 'Cloudy', repo: 'skydoves/Cloudy', url: 'https://github.com/skydoves/Cloudy', kind: 'github' },

  // React Native & Expo
  { category: 'React Native & Expo', name: 'React Native Reusables', repo: 'founded-labs/react-native-reusables', url: 'https://github.com/founded-labs/react-native-reusables', kind: 'github' },
  { category: 'React Native & Expo', name: 'gluestack-ui', repo: 'gluestack/gluestack-ui', url: 'https://github.com/gluestack/gluestack-ui', kind: 'github' },
  { category: 'React Native & Expo', name: 'Tamagui', repo: 'tamagui/tamagui', url: 'https://github.com/tamagui/tamagui', kind: 'github' },
  { category: 'React Native & Expo', name: 'HeroUI Native', repo: 'heroui-inc/heroui-native', url: 'https://github.com/heroui-inc/heroui-native', kind: 'github' },
  { category: 'React Native & Expo', name: 'Expo UI (@expo/ui)', repo: 'expo/expo', url: 'https://github.com/expo/expo/tree/main/packages/expo-ui', kind: 'github' },
  { category: 'React Native & Expo', name: 'Uniwind', repo: 'uni-stack/uniwind', url: 'https://github.com/uni-stack/uniwind', kind: 'github' },
  { category: 'React Native & Expo', name: 'NativeWind', repo: 'nativewind/nativewind', url: 'https://github.com/nativewind/nativewind', kind: 'github' },
  { category: 'React Native & Expo', name: 'Zeego', repo: 'nandorojo/zeego', url: 'https://github.com/nandorojo/zeego', kind: 'github' },
  { category: 'React Native & Expo', name: 'Burnt', repo: 'nandorojo/burnt', url: 'https://github.com/nandorojo/burnt', kind: 'github' },
  { category: 'React Native & Expo', name: 'React Native True Sheet', repo: 'lodev09/react-native-true-sheet', url: 'https://github.com/lodev09/react-native-true-sheet', kind: 'github' },
  { category: 'React Native & Expo', name: 'React Native Skia', repo: 'wcandillon/react-native-skia', url: 'https://github.com/wcandillon/react-native-skia', kind: 'github' },
  { category: 'React Native & Expo', name: 'Callstack Liquid Glass', repo: 'callstack/liquid-glass', url: 'https://github.com/callstack/liquid-glass', kind: 'github' },
  { category: 'React Native & Expo', name: 'React Native Haptic Feedback', repo: 'mkuczera/react-native-haptic-feedback', url: 'https://github.com/mkuczera/react-native-haptic-feedback', kind: 'github' },
  { category: 'React Native & Expo', name: 'React Native Reanimated', repo: 'software-mansion/react-native-reanimated', url: 'https://github.com/software-mansion/react-native-reanimated', kind: 'github' },
  { category: 'React Native & Expo', name: 'React Native Gesture Handler', repo: 'software-mansion/react-native-gesture-handler', url: 'https://github.com/software-mansion/react-native-gesture-handler', kind: 'github' },

  // Flutter
  { category: 'Flutter', name: 'flutter-shadcn-ui', repo: 'nank1ro/flutter-shadcn-ui', url: 'https://github.com/nank1ro/flutter-shadcn-ui', kind: 'github' },
  { category: 'Flutter', name: 'Forui', repo: 'duobaseio/forui', url: 'https://github.com/duobaseio/forui', kind: 'github' },
  { category: 'Flutter', name: 'shadcn_flutter', repo: 'sunarya-thito/shadcn_flutter', url: 'https://github.com/sunarya-thito/shadcn_flutter', kind: 'github' },
  { category: 'Flutter', name: 'FlexColorScheme', repo: 'rydmike/flex_color_scheme', url: 'https://github.com/rydmike/flex_color_scheme', kind: 'github' },
  { category: 'Flutter', name: 'Mix', repo: 'btwld/mix', url: 'https://github.com/btwld/mix', kind: 'github' },
  { category: 'Flutter', name: 'Remix', repo: 'btwld/remix', url: 'https://github.com/btwld/remix', kind: 'github' },
  { category: 'Flutter', name: 'adaptive_platform_ui', repo: 'berkaycatak/adaptive_platform_ui', url: 'https://github.com/berkaycatak/adaptive_platform_ui', kind: 'github' },
  { category: 'Flutter', name: 'liquid_glass_widgets', repo: 'sdegenaar/liquid_glass_widgets', url: 'https://github.com/sdegenaar/liquid_glass_widgets', kind: 'github' },
  { category: 'Flutter', name: 'flutter_liquid_glass', repo: 'whynotmake-it/flutter_liquid_glass', url: 'https://github.com/whynotmake-it/flutter_liquid_glass', kind: 'github' },
  { category: 'Flutter', name: 'Wolt Modal Sheet', repo: 'woltapp/wolt_modal_sheet', url: 'https://github.com/woltapp/wolt_modal_sheet', kind: 'github' },
  { category: 'Flutter', name: 'FL Chart', repo: 'imaNNeo/fl_chart', url: 'https://github.com/imaNNeo/fl_chart', kind: 'github' },
  { category: 'Flutter', name: 'Rive Flutter', repo: 'rive-app/rive-flutter', url: 'https://github.com/rive-app/rive-flutter', kind: 'github' },

  // Cross-Platform Design Tokens & Color Engines
  { category: 'Design Tokens & Color Engines', name: 'Style Dictionary', repo: 'style-dictionary/style-dictionary', url: 'https://github.com/style-dictionary/style-dictionary', kind: 'github' },
  { category: 'Design Tokens & Color Engines', name: 'Terrazzo', repo: 'terrazzoapp/terrazzo', url: 'https://github.com/terrazzoapp/terrazzo', kind: 'github' },
  { category: 'Design Tokens & Color Engines', name: 'Tokens Studio for Figma', repo: 'tokens-studio/figma-plugin', url: 'https://github.com/tokens-studio/figma-plugin', kind: 'github' },
  { category: 'Design Tokens & Color Engines', name: 'Tokens Studio SD Transforms', repo: 'tokens-studio/sd-transforms', url: 'https://github.com/tokens-studio/sd-transforms', kind: 'github' },
  { category: 'Design Tokens & Color Engines', name: 'TokensBrücke', repo: 'tokens-bruecke/figma-plugin', url: 'https://github.com/tokens-bruecke/figma-plugin', kind: 'github' },
  { category: 'Design Tokens & Color Engines', name: 'Material Color Utilities', repo: 'material-foundation/material-color-utilities', url: 'https://github.com/material-foundation/material-color-utilities', kind: 'github' },
  { category: 'Design Tokens & Color Engines', name: 'Adobe Leonardo', repo: 'adobe/leonardo', url: 'https://github.com/adobe/leonardo', kind: 'github' },
  { category: 'Design Tokens & Color Engines', name: 'Color.js', repo: 'color-js/color.js', url: 'https://github.com/color-js/color.js', kind: 'github' },
  { category: 'Design Tokens & Color Engines', name: 'Radix Colors', repo: 'radix-ui/colors', url: 'https://github.com/radix-ui/colors', kind: 'github' },
  { category: 'Design Tokens & Color Engines', name: 'W3C DTCG Specification', repo: 'design-tokens/community-group', url: 'https://github.com/design-tokens/community-group', kind: 'github' },
  { category: 'Design Tokens & Color Engines', name: 'Tokextract', repo: 'conorluddy/tokextract', url: 'https://github.com/conorluddy/tokextract', kind: 'github' },
  { category: 'Design Tokens & Color Engines', name: 'Supernova', url: 'https://www.supernova.io/for-ai', kind: 'reference', note: 'Commercial platform (link-only)' },

  // Production Open-Source Mobile Design Systems
  { category: 'Production Design Systems', name: 'Skyscanner Backpack iOS', repo: 'skyscanner/backpack-ios', url: 'https://github.com/skyscanner/backpack-ios', kind: 'github' },
  { category: 'Production Design Systems', name: 'Skyscanner Backpack Android', repo: 'skyscanner/backpack-android', url: 'https://github.com/skyscanner/backpack-android', kind: 'github' },
  { category: 'Production Design Systems', name: 'Microsoft Fluent UI Apple', repo: 'microsoft/fluentui-apple', url: 'https://github.com/microsoft/fluentui-apple', kind: 'github' },
  { category: 'Production Design Systems', name: 'Microsoft Fluent UI Android', repo: 'microsoft/fluentui-android', url: 'https://github.com/microsoft/fluentui-android', kind: 'github' },
  { category: 'Production Design Systems', name: 'Orange OUDS iOS', repo: 'Orange-OpenSource/ouds-ios', url: 'https://github.com/Orange-OpenSource/ouds-ios', kind: 'github' },
  { category: 'Production Design Systems', name: 'Orange OUDS Android', repo: 'Orange-OpenSource/ouds-android', url: 'https://github.com/Orange-OpenSource/ouds-android', kind: 'github' },
  { category: 'Production Design Systems', name: 'Spark Design System iOS', repo: 'leboncoin/spark-ios', url: 'https://github.com/leboncoin/spark-ios', kind: 'github' },
  { category: 'Production Design Systems', name: 'Spark Design System Android', repo: 'leboncoin/spark-android', url: 'https://github.com/leboncoin/spark-android', kind: 'github' },
  { category: 'Production Design Systems', name: 'SBB Design System iOS (SwiftUI)', repo: 'SchweizerischeBundesbahnen/mobile-ios-design-swiftui', url: 'https://github.com/SchweizerischeBundesbahnen/mobile-ios-design-swiftui', kind: 'github' },
  { category: 'Production Design Systems', name: 'SBB Design System Flutter', repo: 'SchweizerischeBundesbahnen/design_system_flutter', url: 'https://github.com/SchweizerischeBundesbahnen/design_system_flutter', kind: 'github' },
  { category: 'Production Design Systems', name: 'Shopify Restyle', repo: 'shopify/restyle', url: 'https://github.com/shopify/restyle', kind: 'github' },
  { category: 'Production Design Systems', name: 'Wix React Native UI Lib', repo: 'wix/react-native-ui-lib', url: 'https://github.com/wix/react-native-ui-lib', kind: 'github' },
  { category: 'Production Design Systems', name: 'Callstack React Native Paper', repo: 'callstack/react-native-paper', url: 'https://github.com/callstack/react-native-paper', kind: 'github' },
  { category: 'Production Design Systems', name: 'Ant Design Mobile', repo: 'ant-design/ant-design-mobile', url: 'https://github.com/ant-design/ant-design-mobile', kind: 'github' },

  // Mobile App Templates, Screen Kits & Reference Apps
  { category: 'App Templates & Reference Apps', name: 'Now in Android', repo: 'android/nowinandroid', url: 'https://github.com/android/nowinandroid', kind: 'github' },
  { category: 'App Templates & Reference Apps', name: 'Jetpack Compose Samples', repo: 'android/compose-samples', url: 'https://github.com/android/compose-samples', kind: 'github' },
  { category: 'App Templates & Reference Apps', name: 'IceCubesApp', repo: 'Dimillian/IceCubesApp', url: 'https://github.com/Dimillian/IceCubesApp', kind: 'github' },
  { category: 'App Templates & Reference Apps', name: 'Exyte Chat', repo: 'exyte/chat', url: 'https://github.com/exyte/chat', kind: 'github' },
  { category: 'App Templates & Reference Apps', name: 'isowords', repo: 'pointfreeco/isowords', url: 'https://github.com/pointfreeco/isowords', kind: 'github' },
  { category: 'App Templates & Reference Apps', name: 'Bluesky Social App', repo: 'bluesky-social/social-app', url: 'https://github.com/bluesky-social/social-app', kind: 'github' },
  { category: 'App Templates & Reference Apps', name: 'Ignite', repo: 'infinitered/ignite', url: 'https://github.com/infinitered/ignite', kind: 'github' },
  { category: 'App Templates & Reference Apps', name: 'React Native Template Obytes', repo: 'obytes/react-native-template-obytes', url: 'https://github.com/obytes/react-native-template-obytes', kind: 'github' },
  { category: 'App Templates & Reference Apps', name: 'Wonderous', repo: 'gskinnerteam/flutter-wonderous-app', url: 'https://github.com/gskinnerteam/flutter-wonderous-app', kind: 'github' },
  { category: 'App Templates & Reference Apps', name: 'Flutter Samples', repo: 'flutter/samples', url: 'https://github.com/flutter/samples', kind: 'github' },

  // Figma, Penpot & Official UI Kits
  { category: 'Figma, Penpot & UI Kits', name: 'Apple iOS & iPadOS 27 UI Kit', url: 'https://www.figma.com/community/file/1651309003795292092/ios-and-ipados-27', kind: 'reference', note: 'Figma Community file (link-only)' },
  { category: 'Figma, Penpot & UI Kits', name: 'Google Material 3 Design Kit', url: 'https://www.figma.com/community/file/1035203688168086460', kind: 'reference', note: 'Figma Community file (link-only)' },
  { category: 'Figma, Penpot & UI Kits', name: 'iOS 27 Builder (figma-to-swiftui)', repo: 'uladluch/figma-to-swiftui', url: 'https://github.com/uladluch/figma-to-swiftui', kind: 'github' },
  { category: 'Figma, Penpot & UI Kits', name: 'Penpot Open-Source Files', repo: 'penpot/penpot-files', url: 'https://github.com/penpot/penpot-files', kind: 'github' },
  { category: 'Figma, Penpot & UI Kits', name: 'Appetite UI (iOS 26 Components)', url: 'https://www.figma.com/community/file/1607066495207883528/ios-26-components-appetite-ui', kind: 'reference', note: 'Figma Community file (link-only)' },
  { category: 'Figma, Penpot & UI Kits', name: 'Apple Liquid Glass Control Center UI Kit', url: 'https://www.figma.com/community/file/1515608601108987500/apple-liquid-glass-ios-26-control-center-ui-kit', kind: 'reference', note: 'Figma Community file (link-only)' },
  { category: 'Figma, Penpot & UI Kits', name: 'Untitled UI', url: 'https://www.untitledui.com/', kind: 'reference', note: 'Commercial UI kit (link-only)' },
  { category: 'Figma, Penpot & UI Kits', name: 'shadcn/ui Figma Kits', url: 'https://ui.shadcn.com/docs/figma', kind: 'reference', note: 'Figma documentation & kits (link-only)' },

  // Mobile UI Pattern Vaults, Icons & DESIGN.md Registries
  { category: 'Pattern Vaults, Icons & DESIGN.md', name: 'Mobbin', url: 'https://mobbin.com/pricing', kind: 'reference', note: 'Commercial UI pattern vault (link-only)' },
  { category: 'Pattern Vaults, Icons & DESIGN.md', name: 'Page Flows', url: 'https://pageflows.com/ios/screens/', kind: 'reference', note: 'Commercial flow vault (link-only)' },
  { category: 'Pattern Vaults, Icons & DESIGN.md', name: 'Refero', url: 'https://refero.design/pricing', kind: 'reference', note: 'Commercial design reference vault (link-only)' },
  { category: 'Pattern Vaults, Icons & DESIGN.md', name: 'Apple SF Symbols', url: 'https://developer.apple.com/sf-symbols/', kind: 'reference', note: 'Apple proprietary icon system (link-only)' },
  { category: 'Pattern Vaults, Icons & DESIGN.md', name: 'Google Material Symbols', repo: 'google/material-design-icons', url: 'https://github.com/google/material-design-icons', kind: 'github' },
  { category: 'Pattern Vaults, Icons & DESIGN.md', name: 'Lucide Icons', repo: 'lucide-icons/lucide', url: 'https://github.com/lucide-icons/lucide', kind: 'github' },
  { category: 'Pattern Vaults, Icons & DESIGN.md', name: 'Phosphor Icons Homepage', repo: 'phosphor-icons/homepage', url: 'https://github.com/phosphor-icons/homepage', kind: 'github' },
  { category: 'Pattern Vaults, Icons & DESIGN.md', name: 'Phosphor Icons Swift', repo: 'phosphor-icons/swift', url: 'https://github.com/phosphor-icons/swift', kind: 'github' },
  { category: 'Pattern Vaults, Icons & DESIGN.md', name: 'Phosphor Icons Flutter', repo: 'phosphor-icons/flutter', url: 'https://github.com/phosphor-icons/flutter', kind: 'github' },
  { category: 'Pattern Vaults, Icons & DESIGN.md', name: 'Hugeicons', url: 'https://hugeicons.com/', kind: 'reference', note: 'Already staged via hugeicons/hugeicons in vendor-sources/icons' },
  { category: 'Pattern Vaults, Icons & DESIGN.md', name: 'Awesome iOS DESIGN.md', repo: 'meliwat/awesome-ios-design-md', url: 'https://github.com/meliwat/awesome-ios-design-md', kind: 'github' },
  { category: 'Pattern Vaults, Icons & DESIGN.md', name: 'VoltAgent awesome-design-md', repo: 'VoltAgent/awesome-design-md', url: 'https://github.com/VoltAgent/awesome-design-md', kind: 'github' },
];

function findLocalStaged(repo) {
  if (!repo || !fs.existsSync(VENDOR)) return null;
  const folder = repo.replace('/', '__').toLowerCase();
  for (const group of fs.readdirSync(VENDOR)) {
    const gPath = path.join(VENDOR, group);
    if (!fs.statSync(gPath).isDirectory()) continue;
    for (const entry of fs.readdirSync(gPath)) {
      if (entry.toLowerCase() === folder) return `vendor-sources/${group}/${entry}`;
    }
  }
  return null;
}

async function fetchRepo(repo) {
  const res = await fetch(`https://api.github.com/repos/${repo}`, {
    headers: {
      'User-Agent': 'flawik-mobile-audit',
      Accept: 'application/vnd.github+json',
    },
  });
  if (res.status === 404) return { error: '404 Not Found' };
  if (res.status === 403) {
    const reset = res.headers.get('x-ratelimit-reset');
    return { error: `403 Rate Limited (reset: ${reset})` };
  }
  if (!res.ok) return { error: `HTTP ${res.status}` };
  const d = await res.json();
  return {
    fullName: d.full_name,
    stars: d.stargazers_count,
    license: d.license?.spdx_id || 'NONE',
    language: d.language || '—',
    defaultBranch: d.default_branch,
    pushedAt: d.pushed_at ? d.pushed_at.slice(0, 10) : '—',
    archived: Boolean(d.archived),
    description: (d.description || '').replace(/\s+/g, ' ').trim(),
    homepage: d.homepage || '',
  };
}

async function runPool(items, limit, fn) {
  const results = new Array(items.length);
  let i = 0;
  async function worker() {
    while (i < items.length) {
      const idx = i++;
      results[idx] = await fn(items[idx], idx);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}

async function main() {
  const started = Date.now();
  const audited = await runPool(SOURCES, 6, async (src) => {
    const stagedPath = findLocalStaged(src.repo);
    if (src.kind !== 'github') {
      return {
        ...src,
        status: 'link-only',
        allowedForCode: false,
        stagedPath,
        license: src.note || 'Proprietary / Design Asset',
        stars: null,
        language: 'Design / Docs',
      };
    }
    const meta = await fetchRepo(src.repo);
    if (meta.error) {
      return {
        ...src,
        status: 'error',
        error: meta.error,
        allowedForCode: false,
        stagedPath,
        license: 'UNKNOWN',
        stars: null,
        language: '—',
      };
    }
    const allowedForCode = ALLOWED_SPDX.has(meta.license) && !meta.archived;
    return {
      ...src,
      ...meta,
      stagedPath,
      allowedForCode,
      status: stagedPath ? 'staged' : allowedForCode ? 'approved-to-stage' : 'link-only',
    };
  });

  fs.mkdirSync(path.dirname(OUT_JSON), { recursive: true });
  const summary = {
    generatedAt: new Date().toISOString(),
    total: audited.length,
    github: audited.filter((a) => a.kind === 'github').length,
    staged: audited.filter((a) => a.status === 'staged').length,
    approvedToStage: audited.filter((a) => a.status === 'approved-to-stage').length,
    linkOnly: audited.filter((a) => a.status === 'link-only').length,
    errors: audited.filter((a) => a.status === 'error').length,
    policy: 'MIT, ISC, CC0-1.0, OFL-1.1, Apache-2.0, BSD-2-Clause, BSD-3-Clause, CC-BY-4.0, Unlicense, 0BSD',
  };

  fs.writeFileSync(OUT_JSON, JSON.stringify({ summary, sources: audited }, null, 2) + '\n');

  const lines = [
    '# Flawik Mobile Sources & License Audit',
    '',
    `Generated: ${summary.generatedAt} (${((Date.now() - started) / 1000).toFixed(1)}s)`,
    '',
    `- **Total sources audited:** ${summary.total}`,
    `- **GitHub repositories:** ${summary.github}`,
    `- **Already staged in \`vendor-sources/\`:** ${summary.staged}`,
    `- **Approved permissive (ready to acquire):** ${summary.approvedToStage}`,
    `- **Link-only (proprietary, Figma, commercial, or non-approved license):** ${summary.linkOnly}`,
    `- **Errors / unreachable:** ${summary.errors}`,
    `- **Approved SPDX policy:** \`${summary.policy}\``,
    '',
  ];

  const categories = [...new Set(audited.map((a) => a.category))];
  for (const cat of categories) {
    const rows = audited.filter((a) => a.category === cat);
    lines.push(`## ${cat} (${rows.length})`, '');
    lines.push('| Name | Repo / Link | Stars | License | Lang | Status |');
    lines.push('|---|---|---:|---|---|---|');
    for (const r of rows) {
      const target = r.repo ? `[\`${r.repo}\`](${r.url})` : `[link](${r.url})`;
      const stars = typeof r.stars === 'number' ? r.stars.toLocaleString('en-US') : '—';
      const status = r.status === 'staged'
        ? `staged (\`${r.stagedPath}\`)`
        : r.status === 'error'
          ? `error (${r.error})`
          : r.status;
      lines.push(`| ${r.name} | ${target} | ${stars} | \`${r.license}\` | ${r.language} | ${status} |`);
    }
    lines.push('');
  }

  fs.writeFileSync(OUT_MD, lines.join('\n'));
  console.log(JSON.stringify(summary, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
