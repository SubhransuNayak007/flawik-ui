#!/usr/bin/env node
/**
 * Builds Flawik's lazy-loaded `/mobile` workspace dataset from:
 *  1. Verified license audit (`docs/mobile-sources-audit.json`) — all 106 sources
 *  2. 55+ verbatim upstream code excerpts from staged permissive repos in `vendor-sources/`
 *  3. All 200 mobile app `DESIGN.md` specs (800 files: Overview, SwiftUI, Android, Expo)
 *     from MIT-licensed `meliwat/awesome-ios-design-md`
 *  4. 6 W3C DTCG mobile token sets (including real neutral scale values read from
 *     MIT-licensed `radix-ui/colors`)
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const VENDOR = path.join(ROOT, 'vendor-sources');
const AUDIT_PATH = path.join(ROOT, 'docs', 'mobile-sources-audit.json');
const OUT_DIR = path.join(ROOT, 'public', 'mobile-data');
const PATTERNS_DIR = path.join(OUT_DIR, 'patterns');
const GUIDES_DIR = path.join(OUT_DIR, 'guides');
const TOKENS_DIR = path.join(OUT_DIR, 'tokens');

function readExcerpt(relPath, maxLines = Infinity) {
  const full = path.join(VENDOR, relPath);
  if (!fs.existsSync(full)) return null;
  const raw = fs.readFileSync(full, 'utf8').replace(/\r\n/g, '\n');
  if (!Number.isFinite(maxLines)) return raw;
  const lines = raw.split('\n');
  const sliced = lines.slice(0, maxLines).join('\n');
  return lines.length > maxLines ? `${sliced}\n\n// … (${lines.length - maxLines} more lines in upstream file)` : sliced;
}

const branchCache = new Map();
function detectGitBranch(vendorRel, fallback = 'main') {
  const parts = vendorRel.split('/');
  if (parts.length < 2) return fallback;
  const repoDir = path.join(VENDOR, parts[0], parts[1]);
  if (branchCache.has(repoDir)) return branchCache.get(repoDir);
  let branch = fallback;
  try {
    if (fs.existsSync(path.join(repoDir, '.git'))) {
      branch = execFileSync('git', ['-C', repoDir, 'symbolic-ref', '--short', 'HEAD'], { encoding: 'utf8' }).trim() || fallback;
    }
  } catch {
    branch = fallback;
  }
  branchCache.set(repoDir, branch);
  return branch;
}

function makeSnippet({ platform, repo, license, branch = 'main', vendorRel, repoFile, maxLines = Infinity }) {
  const code = readExcerpt(vendorRel, maxLines);
  if (!code) {
    console.warn(`  [warn] missing excerpt: ${vendorRel}`);
    return null;
  }
  const realBranch = detectGitBranch(vendorRel, branch);
  const encodedPath = repoFile.split('/').map(encodeURIComponent).join('/');
  return {
    platform,
    repo,
    license,
    filePath: repoFile,
    url: `https://github.com/${repo}/blob/${realBranch}/${encodedPath}`,
    code,
  };
}

function readRadixGray(mode = 'light') {
  const file = path.join(VENDOR, 'tokens', 'radix-ui__colors', 'src', `${mode}.ts`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, 'utf8');
  const m = raw.match(new RegExp(`export const ${mode === 'light' ? 'gray' : 'grayDark'} = \\{([\\s\\S]*?)\\};`));
  if (!m) return null;
  const map = {};
  for (const row of m[1].matchAll(/gray(\d+):\s*"(#[0-9a-fA-F]{6})"/g)) {
    map[row[1]] = row[2];
  }
  return Object.keys(map).length >= 12 ? map : null;
}

const PATTERN_DEFS = [
  {
    slug: 'liquid-glass-sheet',
    twinId: 'liquid-glass-sheet',
    title: 'Liquid Glass Sheet & Tab Bar',
    category: 'Navigation & Sheets',
    defaultPlatform: 'ios',
    summary: 'Detent-snapping translucent modal sheets paired with a floating Liquid Glass tab bar across SwiftUI, Jetpack Compose, React Native, and Flutter.',
    tags: ['iOS', 'Android', 'React Native', 'Flutter', 'Liquid Glass'],
    sources: [
      { platform: 'SwiftUI (Transmission)', repo: 'nathantannar4/Transmission', license: 'BSD-2-Clause', vendorRel: 'ios/nathantannar4__Transmission/Sources/Transmission/Sources/Transitions/PresentationLink Transitions/SheetPresentationLinkTransition.swift', repoFile: 'Sources/Transmission/Sources/Transitions/PresentationLink Transitions/SheetPresentationLinkTransition.swift' },
      { platform: 'Compose (Unstyled)', repo: 'composablehorizons/compose-unstyled', license: 'MIT', vendorRel: 'android/composablehorizons__compose-unstyled/composeunstyled-bottom-sheet/src/commonMain/kotlin/com/composeunstyled/BottomSheet.kt', repoFile: 'composeunstyled-bottom-sheet/src/commonMain/kotlin/com/composeunstyled/BottomSheet.kt' },
      { platform: 'RN True Sheet', repo: 'lodev09/react-native-true-sheet', license: 'MIT', vendorRel: 'mobile/lodev09__react-native-true-sheet/src/TrueSheet.tsx', repoFile: 'src/TrueSheet.tsx' },
      { platform: 'RN Liquid Glass', repo: 'callstack/liquid-glass', license: 'MIT', vendorRel: 'mobile/callstack__liquid-glass/src/LiquidGlassView.ios.tsx', repoFile: 'src/LiquidGlassView.ios.tsx' },
      { platform: 'Flutter (Wolt Sheet)', repo: 'woltapp/wolt_modal_sheet', license: 'MIT', vendorRel: 'flutter/woltapp__wolt_modal_sheet/lib/src/wolt_modal_sheet.dart', repoFile: 'lib/src/wolt_modal_sheet.dart' },
      { platform: 'RN ActionSheet (Wix)', repo: 'wix/react-native-ui-lib', license: 'MIT', vendorRel: 'systems/wix__react-native-ui-lib/packages/react-native-ui-lib/src/components/actionSheet/index.tsx', repoFile: 'packages/react-native-ui-lib/src/components/actionSheet/index.tsx' },
    ],
  },
  {
    slug: 'm3-expressive-controls',
    twinId: 'm3-expressive-controls',
    title: 'Controls, Switch & Expressive FAB',
    category: 'Controls & Input',
    defaultPlatform: 'android',
    summary: 'Adaptive switches, segmented bars, sliders, buttons, and corner-morphing action menus across Compose, MDC-Android, SwiftUI, React Native, and Flutter.',
    tags: ['iOS', 'Android', 'Flutter', 'Compose', 'Haptics'],
    sources: [
      { platform: 'Compose Switch', repo: 'composablehorizons/compose-unstyled', license: 'MIT', vendorRel: 'android/composablehorizons__compose-unstyled/composeunstyled-toggle-switch/src/commonMain/kotlin/com/composeunstyled/ToggleSwitch.kt', repoFile: 'composeunstyled-toggle-switch/src/commonMain/kotlin/com/composeunstyled/ToggleSwitch.kt' },
      { platform: 'Compose Slider', repo: 'composablehorizons/compose-unstyled', license: 'MIT', vendorRel: 'android/composablehorizons__compose-unstyled/composeunstyled-slider/src/commonMain/kotlin/com/composeunstyled/Slider.kt', repoFile: 'composeunstyled-slider/src/commonMain/kotlin/com/composeunstyled/Slider.kt' },
      { platform: 'Compose Calf Switch', repo: 'MohamedRejeb/Calf', license: 'Apache-2.0', vendorRel: 'android/MohamedRejeb__Calf/calf-ui/src/commonMain/kotlin/com/mohamedrejeb/calf/ui/toggle/AdaptiveSwitch.kt', repoFile: 'calf-ui/src/commonMain/kotlin/com/mohamedrejeb/calf/ui/toggle/AdaptiveSwitch.kt' },
      { platform: 'MDC-Android Button', repo: 'material-components/material-components-android', license: 'Apache-2.0', branch: 'master', vendorRel: 'android/material-components__material-components-android/lib/java/com/google/android/material/button/MaterialButton.java', repoFile: 'lib/java/com/google/android/material/button/MaterialButton.java' },
      { platform: 'Flutter (shadcn)', repo: 'nank1ro/flutter-shadcn-ui', license: 'MIT', vendorRel: 'flutter/nank1ro__flutter-shadcn-ui/lib/src/components/switch.dart', repoFile: 'lib/src/components/switch.dart' },
      { platform: 'Flutter (SBB Switch)', repo: 'SchweizerischeBundesbahnen/design_system_flutter', license: 'MIT', vendorRel: 'systems/SchweizerischeBundesbahnen__design_system_flutter/lib/src/switch/sbb_switch.dart', repoFile: 'lib/src/switch/sbb_switch.dart' },
      { platform: 'Flutter (Forui)', repo: 'duobaseio/forui', license: 'MIT', vendorRel: 'flutter/duobaseio__forui/forui/lib/src/widgets/button/button.dart', repoFile: 'forui/lib/src/widgets/button/button.dart' },
    ],
  },
  {
    slug: 'progressive-blur-backdrop',
    twinId: 'progressive-blur-backdrop',
    title: 'Progressive Blur & Refraction',
    category: 'Shaders & Glass',
    defaultPlatform: 'ios',
    summary: 'Hardware-accelerated Gaussian blurs, SDF glass backdrops, and optical shaders across Metal, Android AGSL, Skia, UIKit, and Flutter.',
    tags: ['Liquid Glass', 'Metal', 'AGSL', 'Shaders', 'Flutter'],
    sources: [
      { platform: 'SwiftUI Metal (Inferno)', repo: 'twostraws/Inferno', license: 'MIT', vendorRel: 'ios/twostraws__Inferno/Sources/Inferno/Shaders/Blur/VariableGaussianBlur.metal', repoFile: 'Sources/Inferno/Shaders/Blur/VariableGaussianBlur.metal' },
      { platform: 'SwiftUIX Blur', repo: 'SwiftUIX/SwiftUIX', license: 'MIT', branch: 'master', vendorRel: 'ios/SwiftUIX__SwiftUIX/Sources/SwiftUIX/Intramodular/Drawing & Graphics/Visual Effects/VisualEffectBlurView.swift', repoFile: 'Sources/SwiftUIX/Intramodular/Drawing & Graphics/Visual Effects/VisualEffectBlurView.swift' },
      { platform: 'Compose (Haze)', repo: 'chrisbanes/haze', license: 'Apache-2.0', vendorRel: 'android/chrisbanes__haze/haze/src/androidMain/kotlin/dev/chrisbanes/haze/HazeEffect.android.kt', repoFile: 'haze/src/androidMain/kotlin/dev/chrisbanes/haze/HazeEffect.android.kt' },
      { platform: 'Android AGSL Glass', repo: 'Kyant0/AndroidLiquidGlass', license: 'Apache-2.0', vendorRel: 'android/Kyant0__AndroidLiquidGlass/app/src/androidMain/kotlin/com/kyant/backdrop/catalog/utils/SdfShader.android.kt', repoFile: 'app/src/androidMain/kotlin/com/kyant/backdrop/catalog/utils/SdfShader.android.kt' },
      { platform: 'Compose (Cloudy)', repo: 'skydoves/Cloudy', license: 'Apache-2.0', vendorRel: 'android/skydoves__Cloudy/cloudy/src/commonMain/kotlin/com/skydoves/cloudy/Cloudy.kt', repoFile: 'cloudy/src/commonMain/kotlin/com/skydoves/cloudy/Cloudy.kt' },
      { platform: 'RN Skia BackdropBlur', repo: 'wcandillon/react-native-skia', license: 'MIT', vendorRel: 'mobile/wcandillon__react-native-skia/packages/skia/src/renderer/components/backdrop/BackdropBlur.tsx', repoFile: 'packages/skia/src/renderer/components/backdrop/BackdropBlur.tsx' },
      { platform: 'Flutter Glass', repo: 'sdegenaar/liquid_glass_widgets', license: 'MIT', vendorRel: 'flutter/sdegenaar__liquid_glass_widgets/lib/constants/glass_defaults.dart', repoFile: 'lib/constants/glass_defaults.dart' },
      { platform: 'Flutter Liquid Glass', repo: 'whynotmake-it/flutter_liquid_glass', license: 'Apache-2.0', vendorRel: 'flutter/whynotmake-it__flutter_liquid_glass/packages/apple_liquid_glass/lib/apple_liquid_glass.dart', repoFile: 'packages/apple_liquid_glass/lib/apple_liquid_glass.dart' },
    ],
  },
  {
    slug: 'toast-adaptive-dialog',
    twinId: 'toast-adaptive-dialog',
    title: 'Toasts, Popups & Adaptive Dialogs',
    category: 'Feedback & Overlays',
    defaultPlatform: 'ios',
    summary: 'Native top-pill notifications, Material snackbars, context popups, and platform-adaptive confirmation dialogs.',
    tags: ['iOS', 'Android', 'React Native', 'Overlays'],
    sources: [
      { platform: 'SwiftUI PopupView', repo: 'exyte/PopupView', license: 'MIT', branch: 'master', vendorRel: 'ios/exyte__PopupView/Sources/PopupView/PublicAPI.swift', repoFile: 'Sources/PopupView/PublicAPI.swift' },
      { platform: 'Compose Dialog', repo: 'composablehorizons/compose-unstyled', license: 'MIT', vendorRel: 'android/composablehorizons__compose-unstyled/composeunstyled-dialog/src/commonMain/kotlin/com/composeunstyled/Dialog.kt', repoFile: 'composeunstyled-dialog/src/commonMain/kotlin/com/composeunstyled/Dialog.kt' },
      { platform: 'Compose Fluent Popup', repo: 'microsoft/fluentui-android', license: 'MIT', branch: 'master', vendorRel: 'systems/microsoft__fluentui-android/fluentui_core/src/main/java/com/microsoft/fluentui/compose/ModalPopup.kt', repoFile: 'fluentui_core/src/main/java/com/microsoft/fluentui/compose/ModalPopup.kt' },
      { platform: 'RN Burnt (iOS)', repo: 'nandorojo/burnt', license: 'MIT', branch: 'master', vendorRel: 'mobile/nandorojo__burnt/src/BurntModule.ios.tsx', repoFile: 'src/BurntModule.ios.tsx' },
      { platform: 'RN HeroUI Alert', repo: 'heroui-inc/heroui-native', license: 'Apache-2.0', vendorRel: 'mobile/heroui-inc__heroui-native/src/components/alert/alert.tsx', repoFile: 'src/components/alert/alert.tsx' },
    ],
  },
  {
    slug: 'calendar-metric-chart',
    twinId: 'calendar-metric-chart',
    title: 'Calendar Strip & Metric Chart',
    category: 'Data & Scheduling',
    defaultPlatform: 'ios',
    summary: 'Synchronized week/month calendar selection paired with crisp numeric typography and responsive Cartesian bar charts.',
    tags: ['Android', 'Compose', 'Flutter', 'Charts', 'Calendar'],
    sources: [
      { platform: 'Compose Calendar', repo: 'kizitonwose/Calendar', license: 'MIT', vendorRel: 'android/kizitonwose__Calendar/compose/src/main/java/com/kizitonwose/calendar/compose/Calendar.kt', repoFile: 'compose/src/main/java/com/kizitonwose/calendar/compose/Calendar.kt' },
      { platform: 'Compose Chart (Vico)', repo: 'patrykandpatrick/vico', license: 'Apache-2.0', vendorRel: 'android/patrykandpatrick__vico/vico/compose/src/commonMain/kotlin/com/patrykandpatrick/vico/compose/cartesian/CartesianChart.kt', repoFile: 'vico/compose/src/commonMain/kotlin/com/patrykandpatrick/vico/compose/cartesian/CartesianChart.kt' },
      { platform: 'Flutter (FL Chart)', repo: 'imaNNeo/fl_chart', license: 'MIT', vendorRel: 'flutter/imaNNeo__fl_chart/lib/src/chart/bar_chart/bar_chart.dart', repoFile: 'lib/src/chart/bar_chart/bar_chart.dart' },
      { platform: 'Flutter Adaptive Info', repo: 'berkaycatak/adaptive_platform_ui', license: 'MIT', vendorRel: 'flutter/berkaycatak__adaptive_platform_ui/lib/src/platform/platform_info.dart', repoFile: 'lib/src/platform/platform_info.dart' },
    ],
  },
  {
    slug: 'reorderable-list',
    twinId: 'reorderable-list',
    title: 'Drag-to-Reorder List & Queue',
    category: 'Gestures & Lists',
    defaultPlatform: 'android',
    summary: 'Touch-friendly drag handles, haptic detent feedback, and smooth reordering across Compose LazyColumn and SwiftUI Lists.',
    tags: ['Android', 'Compose', 'Gestures', 'iOS'],
    sources: [
      { platform: 'Compose Reorderable', repo: 'Calvin-LL/Reorderable', license: 'Apache-2.0', vendorRel: 'android/Calvin-LL__Reorderable/reorderable/src/commonMain/kotlin/sh/calvin/reorderable/ReorderableLazyList.kt', repoFile: 'reorderable/src/commonMain/kotlin/sh/calvin/reorderable/ReorderableLazyList.kt' },
      { platform: 'Drag Gesture Detector', repo: 'Calvin-LL/Reorderable', license: 'Apache-2.0', vendorRel: 'android/Calvin-LL__Reorderable/reorderable/src/commonMain/kotlin/sh/calvin/reorderable/DragGestureDetector.kt', repoFile: 'reorderable/src/commonMain/kotlin/sh/calvin/reorderable/DragGestureDetector.kt' },
      { platform: 'SwiftUI Introspect', repo: 'siteline/swiftui-introspect', license: 'MIT', vendorRel: 'ios/siteline__swiftui-introspect/Sources/Introspect.swift', repoFile: 'Sources/Introspect.swift' },
    ],
  },
  {
    slug: 'chat-thread',
    twinId: 'chat-thread',
    title: 'Messaging Thread & Composer',
    category: 'Screens & Flows',
    defaultPlatform: 'ios',
    summary: 'Production mobile message bubbles, grouped timestamps, reactions, and pill composer layout inspired by Exyte Chat.',
    tags: ['iOS', 'SwiftUI', 'Messaging', 'Screens'],
    sources: [
      { platform: 'SwiftUI ChatMessageView', repo: 'exyte/chat', license: 'MIT', vendorRel: 'systems/exyte__chat/Sources/ExyteChat/Views/MessageView/ChatMessageView.swift', repoFile: 'Sources/ExyteChat/Views/MessageView/ChatMessageView.swift' },
      { platform: 'SwiftUI Reactions', repo: 'exyte/chat', license: 'MIT', vendorRel: 'systems/exyte__chat/Sources/ExyteChat/Views/MessageView/MessageReactionView.swift', repoFile: 'Sources/ExyteChat/Views/MessageView/MessageReactionView.swift' },
      { platform: 'SwiftUI Status', repo: 'exyte/chat', license: 'MIT', vendorRel: 'systems/exyte__chat/Sources/ExyteChat/Views/MessageView/MessageStatusView.swift', repoFile: 'Sources/ExyteChat/Views/MessageView/MessageStatusView.swift' },
    ],
  },
  {
    slug: 'image-zoom-gallery',
    twinId: 'image-zoom-gallery',
    title: 'Async Image & Zoom Gallery',
    category: 'Media & Zoom',
    defaultPlatform: 'ios',
    summary: 'Progressive image caching and double-tap/pinch zoom viewers powered by NukeUI (SwiftUI) and Telephoto (Compose).',
    tags: ['iOS', 'Android', 'Media', 'Gestures'],
    sources: [
      { platform: 'SwiftUI (NukeUI)', repo: 'kean/Nuke', license: 'MIT', vendorRel: 'ios/kean__Nuke/Sources/NukeUI/FetchImage.swift', repoFile: 'Sources/NukeUI/FetchImage.swift' },
      { platform: 'Compose (Telephoto)', repo: 'saket/telephoto', license: 'Apache-2.0', vendorRel: 'android/saket__telephoto/zoomable/src/commonMain/kotlin/me/saket/telephoto/zoomable/DoubleClickToZoomListener.kt', repoFile: 'zoomable/src/commonMain/kotlin/me/saket/telephoto/zoomable/DoubleClickToZoomListener.kt' },
      { platform: 'Compose DynamicZoom', repo: 'saket/telephoto', license: 'Apache-2.0', vendorRel: 'android/saket__telephoto/zoomable/src/commonMain/kotlin/me/saket/telephoto/zoomable/DynamicZoomSpec.kt', repoFile: 'zoomable/src/commonMain/kotlin/me/saket/telephoto/zoomable/DynamicZoomSpec.kt' },
    ],
  },
  {
    slug: 'particle-feedback',
    twinId: 'particle-feedback',
    title: 'Haptics, Particles & Change Effects',
    category: 'Motion & Haptics',
    defaultPlatform: 'ios',
    summary: 'Tactile spring bursts, emitter views, Rive state-machine widgets, and native haptic triggers across iOS, React Native, and Flutter.',
    tags: ['iOS', 'Flutter', 'React Native', 'Motion', 'Haptics'],
    sources: [
      { platform: 'SwiftUI (Pow Haptic)', repo: 'EmergeTools/Pow', license: 'MIT', vendorRel: 'ios/EmergeTools__Pow/Sources/Pow/Effects/HapticFeedbackEffect.swift', repoFile: 'Sources/Pow/Effects/HapticFeedbackEffect.swift' },
      { platform: 'SwiftUI (Vortex)', repo: 'twostraws/Vortex', license: 'MIT', vendorRel: 'ios/twostraws__Vortex/Sources/Vortex/Views/VortexView.swift', repoFile: 'Sources/Vortex/Views/VortexView.swift' },
      { platform: 'RN Haptic Feedback', repo: 'mkuczera/react-native-haptic-feedback', license: 'MIT', branch: 'master', vendorRel: 'mobile/mkuczera__react-native-haptic-feedback/src/hapticFeedback.ts', repoFile: 'src/hapticFeedback.ts' },
      { platform: 'Flutter (Rive)', repo: 'rive-app/rive-flutter', license: 'MIT', branch: 'master', vendorRel: 'flutter/rive-app__rive-flutter/lib/src/widgets/rive_widget.dart', repoFile: 'lib/src/widgets/rive_widget.dart' },
      { platform: 'Flutter (Mix Animation)', repo: 'btwld/mix', license: 'BSD-3-Clause', vendorRel: 'flutter/btwld__mix/packages/mix/lib/src/animation/animation_config.dart', repoFile: 'packages/mix/lib/src/animation/animation_config.dart' },
    ],
  },
  {
    slug: 'context-menu-popover',
    twinId: 'context-menu-popover',
    title: 'Native Context Menu & Popover',
    category: 'Feedback & Overlays',
    defaultPlatform: 'ios',
    summary: 'Platform-native pull-down and long-press context menus using Zeego, SwiftUI symbols, and Expo UI wrappers.',
    tags: ['iOS', 'Android', 'React Native', 'Expo', 'Menus'],
    sources: [
      { platform: 'RN Zeego (iOS)', repo: 'nandorojo/zeego', license: 'MIT', branch: 'master', vendorRel: 'mobile/nandorojo__zeego/packages/zeego/src/context-menu/context-menu.ios.tsx', repoFile: 'packages/zeego/src/context-menu/context-menu.ios.tsx' },
      { platform: 'RN Zeego (Android)', repo: 'nandorojo/zeego', license: 'MIT', branch: 'master', vendorRel: 'mobile/nandorojo__zeego/packages/zeego/src/context-menu/context-menu.android.tsx', repoFile: 'packages/zeego/src/context-menu/context-menu.android.tsx' },
      { platform: 'Expo UI Context', repo: 'expo/expo', license: 'MIT', vendorRel: 'mobile/expo__expo/packages/expo-ui/src/NativeTreeContext.tsx', repoFile: 'packages/expo-ui/src/NativeTreeContext.tsx' },
      { platform: 'SwiftUI Phosphor', repo: 'phosphor-icons/swift', license: 'MIT', vendorRel: 'icons/phosphor-icons__swift/Sources/PhosphorSwift/PhosphorSwift.swift', repoFile: 'Sources/PhosphorSwift/PhosphorSwift.swift' },
      { platform: 'Flutter Phosphor', repo: 'phosphor-icons/flutter', license: 'MIT', vendorRel: 'icons/phosphor-icons__flutter/lib/src/phosphor_icon.dart', repoFile: 'lib/src/phosphor_icon.dart' },
    ],
  },
  {
    slug: 'pull-to-refresh-feed',
    twinId: 'pull-to-refresh-feed',
    title: 'Feed Template & Pull-to-Refresh',
    category: 'Screens & Flows',
    defaultPlatform: 'android',
    summary: 'Production social and news feed layouts combining topic chips, pull-to-refresh physics, and accessible card rows.',
    tags: ['Android', 'React Native', 'Templates', 'Screens'],
    sources: [
      { platform: 'Compose (Now in Android)', repo: 'android/nowinandroid', license: 'Apache-2.0', vendorRel: 'templates/android__nowinandroid/core/ui/src/main/kotlin/com/google/samples/apps/nowinandroid/core/ui/NewsFeed.kt', repoFile: 'core/ui/src/main/kotlin/com/google/samples/apps/nowinandroid/core/ui/NewsFeed.kt' },
      { platform: 'RN (Bluesky Post)', repo: 'bluesky-social/social-app', license: 'MIT', vendorRel: 'templates/bluesky-social__social-app/bskyembed/src/components/post.tsx', repoFile: 'bskyembed/src/components/post.tsx' },
      { platform: 'Ant Design Mobile', repo: 'ant-design/ant-design-mobile', license: 'MIT', branch: 'master', vendorRel: 'systems/ant-design__ant-design-mobile/src/components/pull-to-refresh/pull-to-refresh.tsx', repoFile: 'src/components/pull-to-refresh/pull-to-refresh.tsx' },
    ],
  },
  {
    slug: 'onboarding-stepper',
    twinId: 'onboarding-stepper',
    title: 'Onboarding Flow & Starter Kit',
    category: 'Screens & Flows',
    defaultPlatform: 'ios',
    summary: 'Multi-step mobile onboarding carousel and production button/auth starter primitives from Wonderous, Ignite, Obytes, and RN Reusables.',
    tags: ['Flutter', 'React Native', 'Templates', 'Onboarding'],
    sources: [
      { platform: 'Flutter (Wonderous)', repo: 'gskinnerteam/flutter-wonderous-app', license: 'MIT', vendorRel: 'templates/gskinnerteam__flutter-wonderous-app/lib/ui/screens/intro/intro_screen.dart', repoFile: 'lib/ui/screens/intro/intro_screen.dart' },
      { platform: 'RN (Ignite Button)', repo: 'infinitered/ignite', license: 'MIT', branch: 'master', vendorRel: 'templates/infinitered__ignite/boilerplate/app/components/Button.tsx', repoFile: 'boilerplate/app/components/Button.tsx' },
      { platform: 'RN (Obytes Button)', repo: 'obytes/react-native-template-obytes', license: 'MIT', branch: 'master', vendorRel: 'templates/obytes__react-native-template-obytes/src/components/ui/button.tsx', repoFile: 'src/components/ui/button.tsx' },
      { platform: 'RN Reusables SignIn', repo: 'founded-labs/react-native-reusables', license: 'MIT', vendorRel: 'mobile/founded-labs__react-native-reusables/packages/registry/src/blocks/sign-in-form.tsx', repoFile: 'packages/registry/src/blocks/sign-in-form.tsx' },
    ],
  },
  {
    slug: 'settings-screen',
    twinId: 'settings-screen',
    title: 'Grouped Settings & Design System Buttons',
    category: 'Design Systems',
    defaultPlatform: 'ios',
    summary: 'Production enterprise mobile design system rows, buttons, and theme primitives from OUDS, Fluent UI, Spark, SBB, and Backpack.',
    tags: ['iOS', 'Android', 'Design Systems', 'Enterprise'],
    sources: [
      { platform: 'SwiftUI (OUDS Button)', repo: 'Orange-OpenSource/ouds-ios', license: 'MIT', branch: 'develop', vendorRel: 'systems/Orange-OpenSource__ouds-ios/OUDS/Core/Components/Sources/Actions/Button/OUDSButton.swift', repoFile: 'OUDS/Core/Components/Sources/Actions/Button/OUDSButton.swift' },
      { platform: 'Compose (OUDS Button)', repo: 'Orange-OpenSource/ouds-android', license: 'MIT', branch: 'develop', vendorRel: 'systems/Orange-OpenSource__ouds-android/core/src/main/java/com/orange/ouds/core/component/OudsButton.kt', repoFile: 'core/src/main/java/com/orange/ouds/core/component/OudsButton.kt' },
      { platform: 'SwiftUI (Fluent Button)', repo: 'microsoft/fluentui-apple', license: 'MIT', vendorRel: 'systems/microsoft__fluentui-apple/Sources/FluentUI_iOS/Components/Button/Button.swift', repoFile: 'Sources/FluentUI_iOS/Components/Button/Button.swift' },
      { platform: 'SwiftUI (SBB Button)', repo: 'SchweizerischeBundesbahnen/mobile-ios-design-swiftui', license: 'MIT', vendorRel: 'systems/SchweizerischeBundesbahnen__mobile-ios-design-swiftui/SBBDesignSystemMobileSwiftUI/Styles/SBBButtonSize.swift', repoFile: 'SBBDesignSystemMobileSwiftUI/Styles/SBBButtonSize.swift' },
      { platform: 'SwiftUI (Spark Style)', repo: 'leboncoin/spark-ios', license: 'MIT', vendorRel: 'systems/leboncoin__spark-ios/Modules/Common/Sources/Core/SwiftUI/View/PressedButtonStyle.swift', repoFile: 'Modules/Common/Sources/Core/SwiftUI/View/PressedButtonStyle.swift' },
    ],
  },
  {
    slug: 'color-token-engine',
    twinId: 'color-token-engine',
    title: 'Color Science & Token Engine',
    category: 'Design Tokens',
    defaultPlatform: 'android',
    summary: 'Dynamic tonal schemes, APCA/WCAG contrast calculations, and cross-platform token pipelines powering mobile themes.',
    tags: ['Tokens', 'Color Science', 'WCAG', 'APCA'],
    sources: [
      { platform: 'Material Color Utils', repo: 'material-foundation/material-color-utilities', license: 'Apache-2.0', vendorRel: 'tokens/material-foundation__material-color-utilities/typescript/scheme/scheme_expressive.ts', repoFile: 'typescript/scheme/scheme_expressive.ts' },
      { platform: 'MaterialKolor Contrast', repo: 'jordond/materialkolor', license: 'MIT', vendorRel: 'android/jordond__materialkolor/material-kolor-core/src/commonMain/kotlin/com/materialkolor/Contrast.kt', repoFile: 'material-kolor-core/src/commonMain/kotlin/com/materialkolor/Contrast.kt' },
      { platform: 'Color.js Contrast', repo: 'color-js/color.js', license: 'MIT', vendorRel: 'tokens/color-js__color.js/src/contrast.js', repoFile: 'src/contrast.js' },
      { platform: 'Adobe Leonardo', repo: 'adobe/leonardo', license: 'Apache-2.0', vendorRel: 'tokens/adobe__leonardo/packages/contrast-colors/index.js', repoFile: 'packages/contrast-colors/index.js' },
      { platform: 'Style Dictionary', repo: 'style-dictionary/style-dictionary', license: 'Apache-2.0', vendorRel: 'tokens/style-dictionary__style-dictionary/lib/StyleDictionary.js', repoFile: 'lib/StyleDictionary.js' },
      { platform: 'Shopify Restyle Theme', repo: 'shopify/restyle', license: 'MIT', vendorRel: 'systems/shopify__restyle/src/createTheme.ts', repoFile: 'src/createTheme.ts' },
      { platform: 'Flutter FlexColorScheme', repo: 'rydmike/flex_color_scheme', license: 'BSD-3-Clause', branch: 'master', vendorRel: 'flutter/rydmike__flex_color_scheme/lib/src/flex_adaptive.dart', repoFile: 'lib/src/flex_adaptive.dart' },
    ],
  },
  {
    slug: 'search-filter-sheet',
    twinId: 'search-filter-sheet',
    title: 'Search Bar, Chips & Filter Rows',
    category: 'Design Systems',
    defaultPlatform: 'android',
    summary: 'Cross-platform mobile search inputs, selectable filter chips, and action buttons from Backpack, Spark, and React Native Paper.',
    tags: ['Android', 'React Native', 'Search', 'Chips'],
    sources: [
      { platform: 'Compose (Backpack Btn)', repo: 'skyscanner/backpack-android', license: 'Apache-2.0', vendorRel: 'systems/skyscanner__backpack-android/Backpack/src/main/java/net/skyscanner/backpack/button/BpkButton.kt', repoFile: 'Backpack/src/main/java/net/skyscanner/backpack/button/BpkButton.kt' },
      { platform: 'Compose (Spark Chip)', repo: 'leboncoin/spark-android', license: 'MIT', vendorRel: 'systems/leboncoin__spark-android/spark/src/main/kotlin/com/adevinta/spark/components/chips/Chip.kt', repoFile: 'spark/src/main/kotlin/com/adevinta/spark/components/chips/Chip.kt' },
      { platform: 'RN Paper Button', repo: 'callstack/react-native-paper', license: 'MIT', vendorRel: 'systems/callstack__react-native-paper/src/components/Button/Button.tsx', repoFile: 'src/components/Button/Button.tsx' },
      { platform: 'Tamagui Loading Btn', repo: 'tamagui/tamagui', license: 'MIT', vendorRel: 'mobile/tamagui__tamagui/code/bento/src/animation/buttons/ButtonLoading.tsx', repoFile: 'code/bento/src/animation/buttons/ButtonLoading.tsx' },
    ],
  },
];

function buildTokenSets() {
  const radixLight = readRadixGray('light');
  const radixDark = readRadixGray('dark');

  const sets = [
    {
      id: 'ios-liquid-glass',
      name: 'iOS 27 Liquid Glass',
      platform: 'iOS / SwiftUI',
      description: 'Reference design tokens aligned with Apple HIG optical surfaces, SF Pro Dynamic Type scale, continuous squircle radii, and Flawik’s monochrome + #007AFF accent system.',
      colors: {
        light: {
          background: { hex: '#FFFFFF', role: 'System canvas' },
          surface: { hex: '#F5F5F5', role: 'Grouped card fill' },
          elevated: { hex: '#FAFAFA', role: 'Sheet surface' },
          border: { hex: '#E5E5E5', role: 'Hairline separator' },
          'text-primary': { hex: '#0A0A0A', role: 'Primary label' },
          'text-secondary': { hex: '#525252', role: 'Secondary label' },
          'text-subtle': { hex: '#737373', role: 'Tertiary / caption' },
          primary: { hex: '#007AFF', role: 'Tint / active state' },
          'on-primary': { hex: '#FFFFFF', role: 'Label on blue fill' },
        },
        dark: {
          background: { hex: '#0A0A0A', role: 'System canvas' },
          surface: { hex: '#171717', role: 'Grouped card fill' },
          elevated: { hex: '#262626', role: 'Sheet surface' },
          border: { hex: '#262626', role: 'Hairline separator' },
          'text-primary': { hex: '#FFFFFF', role: 'Primary label' },
          'text-secondary': { hex: '#A3A3A3', role: 'Secondary label' },
          'text-subtle': { hex: '#737373', role: 'Tertiary / caption' },
          primary: { hex: '#4DA3FF', role: 'Tint / active state' },
          'on-primary': { hex: '#0A0A0A', role: 'Label on tint' },
        },
      },
      typography: [
        { role: 'Large Title', size: '34px', lineHeight: '41px', weight: 600, tracking: '-0.02em' },
        { role: 'Title 1', size: '28px', lineHeight: '34px', weight: 600, tracking: '-0.015em' },
        { role: 'Title 2', size: '22px', lineHeight: '28px', weight: 600, tracking: '-0.01em' },
        { role: 'Headline', size: '17px', lineHeight: '22px', weight: 600, tracking: '-0.01em' },
        { role: 'Body', size: '17px', lineHeight: '22px', weight: 400, tracking: '0em' },
        { role: 'Subheadline', size: '15px', lineHeight: '20px', weight: 400, tracking: '0em' },
        { role: 'Caption 1', size: '12px', lineHeight: '16px', weight: 400, tracking: '0em' },
      ],
      radii: { chip: '12px', control: '14px', card: '20px', sheet: '32px', capsule: '999px', bezel: '44px' },
      spacing: { xs: '4px', sm: '8px', md: '16px', lg: '20px', xl: '28px' },
      motion: {
        sheetSpring: 'response: 0.36, dampingFraction: 0.86',
        controlTap: 'response: 0.24, dampingFraction: 0.78',
        tabSlide: 'stiffness: 500, damping: 36',
      },
    },
    {
      id: 'material-3-expressive',
      name: 'Material 3 Expressive',
      platform: 'Android / Jetpack Compose',
      description: 'Reference Material 3 Expressive shape, type, and tonal contrast tokens mapped into Flawik’s pure grey ramp plus #0071EB primary fill for high legibility.',
      colors: {
        light: {
          background: { hex: '#FFFFFF', role: 'Surface' },
          surface: { hex: '#F5F5F5', role: 'Surface container' },
          elevated: { hex: '#FAFAFA', role: 'Surface container high' },
          border: { hex: '#D4D4D4', role: 'Outline variant' },
          'text-primary': { hex: '#0A0A0A', role: 'On surface' },
          'text-secondary': { hex: '#404040', role: 'On surface variant' },
          'text-subtle': { hex: '#737373', role: 'Supporting text' },
          primary: { hex: '#0071EB', role: 'Primary fill' },
          'on-primary': { hex: '#FFFFFF', role: 'On primary' },
        },
        dark: {
          background: { hex: '#0A0A0A', role: 'Surface' },
          surface: { hex: '#171717', role: 'Surface container' },
          elevated: { hex: '#262626', role: 'Surface container high' },
          border: { hex: '#404040', role: 'Outline variant' },
          'text-primary': { hex: '#FFFFFF', role: 'On surface' },
          'text-secondary': { hex: '#D4D4D4', role: 'On surface variant' },
          'text-subtle': { hex: '#A3A3A3', role: 'Supporting text' },
          primary: { hex: '#4DA3FF', role: 'Primary fill' },
          'on-primary': { hex: '#0A0A0A', role: 'On primary' },
        },
      },
      typography: [
        { role: 'Display Small', size: '36px', lineHeight: '44px', weight: 600, tracking: '-0.02em' },
        { role: 'Headline Medium', size: '28px', lineHeight: '36px', weight: 600, tracking: '-0.01em' },
        { role: 'Title Large', size: '22px', lineHeight: '28px', weight: 600, tracking: '0em' },
        { role: 'Title Medium', size: '16px', lineHeight: '24px', weight: 600, tracking: '0.01em' },
        { role: 'Body Large', size: '16px', lineHeight: '24px', weight: 400, tracking: '0em' },
        { role: 'Label Large', size: '14px', lineHeight: '20px', weight: 600, tracking: '0.01em' },
        { role: 'Label Small', size: '11px', lineHeight: '16px', weight: 600, tracking: '0.02em' },
      ],
      radii: { extraSmall: '4px', small: '8px', medium: '12px', large: '16px', extraLarge: '28px', full: '999px' },
      spacing: { xs: '4px', sm: '8px', md: '16px', lg: '24px', xl: '32px' },
      motion: {
        expressiveFast: 'spring(stiffness = 600f, dampingRatio = 0.72f)',
        expressiveDefault: 'spring(stiffness = 380f, dampingRatio = 0.80f)',
        standardEffects: 'cubic-bezier(0.2, 0.0, 0.0, 1.0)',
      },
    },
    {
      id: 'cross-platform-core',
      name: 'Cross-Platform Core',
      platform: 'W3C DTCG / RN / Flutter',
      description: 'Shared semantic token foundation bridging React web, React Native (Tamagui/Reusables/NativeWind), Flutter, SwiftUI, and Jetpack Compose with W3C DTCG 2025.10 syntax.',
      colors: {
        light: {
          background: { hex: '#FFFFFF', role: 'bg' },
          surface: { hex: '#FAFAFA', role: 'surface' },
          elevated: { hex: '#F5F5F5', role: 'sunken' },
          border: { hex: '#E5E5E5', role: 'border' },
          'text-primary': { hex: '#0A0A0A', role: 'text.primary' },
          'text-secondary': { hex: '#525252', role: 'text.secondary' },
          'text-subtle': { hex: '#737373', role: 'text.subtle' },
          primary: { hex: '#007AFF', role: 'accent' },
          'on-primary': { hex: '#FFFFFF', role: 'accent.contrast' },
        },
        dark: {
          background: { hex: '#0A0A0A', role: 'bg' },
          surface: { hex: '#171717', role: 'surface' },
          elevated: { hex: '#262626', role: 'sunken' },
          border: { hex: '#262626', role: 'border' },
          'text-primary': { hex: '#FFFFFF', role: 'text.primary' },
          'text-secondary': { hex: '#A3A3A3', role: 'text.secondary' },
          'text-subtle': { hex: '#737373', role: 'text.subtle' },
          primary: { hex: '#4DA3FF', role: 'accent' },
          'on-primary': { hex: '#0A0A0A', role: 'accent.contrast' },
        },
      },
      typography: [
        { role: 'Heading XL', size: '32px', lineHeight: '38px', weight: 600, tracking: '-0.02em' },
        { role: 'Heading LG', size: '24px', lineHeight: '30px', weight: 600, tracking: '-0.015em' },
        { role: 'Heading SM', size: '18px', lineHeight: '24px', weight: 600, tracking: '-0.01em' },
        { role: 'Body', size: '15px', lineHeight: '22px', weight: 400, tracking: '0em' },
        { role: 'Body Compact', size: '13px', lineHeight: '18px', weight: 400, tracking: '0em' },
        { role: 'Label', size: '12px', lineHeight: '16px', weight: 600, tracking: '0em' },
      ],
      radii: { sm: '8px', md: '12px', lg: '16px', xl: '24px', pill: '999px' },
      spacing: { 1: '4px', 2: '8px', 3: '12px', 4: '16px', 6: '24px', 8: '32px' },
      motion: {
        springSnappy: 'stiffness: 480, damping: 34, mass: 0.9',
        easeOut: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  ];

  if (radixLight && radixDark) {
    sets.push({
      id: 'radix-gray-scale',
      name: 'Radix Colors Gray (Upstream)',
      platform: 'radix-ui/colors (MIT)',
      description: 'Extracted directly from staged radix-ui/colors/src/light.ts and dark.ts — 12-step pure neutral scale paired with Flawik’s accessible blue accent.',
      colors: {
        light: {
          background: { hex: radixLight['1'], role: 'gray1 (App bg)' },
          surface: { hex: radixLight['2'], role: 'gray2 (Subtle bg)' },
          elevated: { hex: radixLight['3'], role: 'gray3 (UI bg)' },
          border: { hex: radixLight['6'], role: 'gray6 (Subtle border)' },
          'border-strong': { hex: radixLight['8'], role: 'gray8 (Strong border)' },
          'text-subtle': { hex: radixLight['10'], role: 'gray10 (Subtle text)' },
          'text-secondary': { hex: radixLight['11'], role: 'gray11 (Low contrast)' },
          'text-primary': { hex: radixLight['12'], role: 'gray12 (High contrast)' },
          primary: { hex: '#007AFF', role: 'Flawik accent' },
          'on-primary': { hex: '#FFFFFF', role: 'On accent' },
        },
        dark: {
          background: { hex: radixDark['1'], role: 'grayDark1 (App bg)' },
          surface: { hex: radixDark['2'], role: 'grayDark2 (Subtle bg)' },
          elevated: { hex: radixDark['3'], role: 'grayDark3 (UI bg)' },
          border: { hex: radixDark['6'], role: 'grayDark6 (Subtle border)' },
          'border-strong': { hex: radixDark['8'], role: 'grayDark8 (Strong border)' },
          'text-subtle': { hex: radixDark['10'], role: 'grayDark10 (Subtle text)' },
          'text-secondary': { hex: radixDark['11'], role: 'grayDark11 (Low contrast)' },
          'text-primary': { hex: radixDark['12'], role: 'grayDark12 (High contrast)' },
          primary: { hex: '#4DA3FF', role: 'Flawik accent dark' },
          'on-primary': { hex: '#0A0A0A', role: 'On accent' },
        },
      },
      typography: [
        { role: 'Step 12 Primary', size: '24px', lineHeight: '30px', weight: 600, tracking: '-0.015em' },
        { role: 'Step 11 Secondary', size: '16px', lineHeight: '24px', weight: 400, tracking: '0em' },
        { role: 'Step 10 Subtle', size: '13px', lineHeight: '18px', weight: 400, tracking: '0em' },
      ],
      radii: { sm: '6px', md: '10px', lg: '14px', full: '999px' },
      spacing: { xs: '4px', sm: '8px', md: '16px', lg: '24px' },
      motion: { hover: '120ms ease-out' },
    });
  }

  return sets;
}

function prettyName(slug) {
  return slug
    .split('-')
    .map((p) => (p.length <= 2 ? p.toUpperCase() : p.charAt(0).toUpperCase() + p.slice(1)))
    .join(' ');
}

function cleanGuideName(rawTitle, appSlug) {
  if (!rawTitle) return prettyName(appSlug);
  const cleaned = rawTitle
    .replace(/^Design\s+System\s+Inspiration\s+(?:of|for)\s+/i, '')
    .replace(/\s*\((?:iOS|Android|Mobile|App|Expo|React Native|macOS|iPadOS)\)\s*$/i, '')
    .replace(/\s+Design\s+System.*$/i, '')
    .replace(/\s+DESIGN\.md.*$/i, '')
    .replace(/\s*[-–—]\s*(?:iOS|Android).*$/i, '')
    .trim();
  return cleaned || prettyName(appSlug);
}

function isDarkHex(hex) {
  if (!hex || !/^#[0-9a-fA-F]{6}$/.test(hex)) return null;
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const lin = (c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  const lum = 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  return lum < 0.35;
}

function extractHexFromLine(md, patterns) {
  for (const re of patterns) {
    const m = md.match(re);
    if (m && m[1]) return m[1].toUpperCase();
  }
  return null;
}

function extractGuideMeta(md, hexMatches) {
  const norm = String(md || '').replace(/\r\n/g, '\n');

  // Section 1 summary sentence
  const s1Match = norm.match(/##\s*1\.\s*Visual Theme[^\n]*\n+([\s\S]*?)(?=\n##\s|$)/i);
  const s1 = s1Match ? s1Match[1] : norm;
  const firstPara = s1
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .find((p) => p.length > 40 && !p.startsWith('#') && !p.startsWith('**Key') && !p.startsWith('- '));
  const summary = firstPara
    ? firstPara
        .replace(/`([^`]+)`/g, '$1')
        .replace(/\*\*([^*]+)\*\*/g, '$1')
        .replace(/\*([^*]+)\*/g, '$1')
        .replace(/\s+/g, ' ')
        .split(/(?<=[.!?])\s+/)[0]
        .slice(0, 155)
    : '';

  // Primary font
  const fontMatch =
    norm.match(/\*\*Primary\*\*:\s*`?([^`\n(,;]+?)(?:\s*\(|`|\n|,|;)/i) ||
    norm.match(/Font Family[\s\S]{0,120}\*\*([A-Za-z][A-Za-z0-9 ._-]+)\*\*/i);
  const font = fontMatch ? fontMatch[1].trim().replace(/^[`'"]+|[`'"]+$/g, '').slice(0, 32) : 'SF Pro';

  // Bottom tabs
  const tabMatch =
    norm.match(/(?:Bottom tabs?|Tab bar(?:\s+items?)?|Navigation tabs?)\s*:\s*([^\n]+)/i);
  let tabs = [];
  if (tabMatch) {
    tabs = tabMatch[1]
      .split(/—|–|\s-\s/)[0]
      .split(/[,/·•|]/)
      .map((t) => t.replace(/\(.*?\)/g, '').replace(/[`*_"]/g, '').replace(/\d+\s+tabs?/gi, '').trim())
      .filter((t) => t.length >= 2 && t.length <= 14 && !/^(with|the|and|center|active|fixed|icon|label|pill|floating)/i.test(t))
      .slice(0, 5);
  }
  if (tabs.length < 3) tabs = ['Home', 'Explore', 'Saved', 'Profile'];

  // Extract semantic palette from Section 2
  const s2Match = norm.match(/##\s*2\.\s*Color Palette[^\n]*\n+([\s\S]*?)(?=\n##\s|$)/i);
  const s2 = s2Match ? s2Match[1] : norm;
  const s2Hexes = [...new Set((s2.match(/#[0-9a-fA-F]{6}\b/g) || []).map((h) => h.toUpperCase()))];
  const primarySection = (s2.match(/###\s*(?:Primary|Brand|Accent)[^\n]*\n([\s\S]*?)(?=\n###\s|$)/i) || [])[1] || s2;
  const surfaceSection = (s2.match(/###\s*(?:Canvas|Surface|Background|Neutral)[^\n]*\n([\s\S]*?)(?=\n###\s|$)/i) || [])[1] || s2;
  const textSection = (s2.match(/###\s*(?:Text|Ink|Foreground)[^\n]*\n([\s\S]*?)(?=\n###\s|$)/i) || [])[1] || s2;

  const canvas =
    extractHexFromLine(surfaceSection, [
      /\*\*(?:Canvas|Background|Primary Canvas|App Background|Page Background|Base Canvas|Light Canvas)[^*]*\*\*[^#\n]*(#[0-9a-fA-F]{6})/i,
      /\b(?:canvas|background)\b[^#\n]{0,36}(#[0-9a-fA-F]{6})/i,
    ]) ||
    s2Hexes.find((h) => h === '#FFFFFF' || h === '#000000') ||
    hexMatches[0] ||
    '#FFFFFF';

  const dark =
    /dark-first|dark cockpit|near-black canvas|pure black canvas|midnight canvas|obsidian canvas/i.test(norm.slice(0, 2200))
      ? true
      : /light-first|white canvas|warm cream canvas|daylight-first|bright canvas/i.test(norm.slice(0, 2200))
        ? false
        : Boolean(isDarkHex(canvas));

  const resolvedCanvas = dark
    ? (isDarkHex(canvas) ? canvas : s2Hexes.find((h) => isDarkHex(h)) || '#0A0A0C')
    : (!isDarkHex(canvas) ? canvas : s2Hexes.find((h) => !isDarkHex(h)) || '#FFFFFF');

  const rawSurface =
    extractHexFromLine(surfaceSection, [
      /\*\*(?:Surface\s*1|Card Surface|Card|Elevated Surface|Surface|Secondary Surface)[^*]*\*\*[^#\n]*(#[0-9a-fA-F]{6})/i,
    ]) || '';
  const surface =
    (rawSurface && rawSurface !== resolvedCanvas && isDarkHex(rawSurface) === dark ? rawSurface : null) ||
    s2Hexes.find((h) => h !== resolvedCanvas && isDarkHex(h) === dark) ||
    (dark ? '#17171C' : '#F4F4F6');

  const rawBorder =
    extractHexFromLine(surfaceSection, [
      /\*\*(?:Divider|Border|Border Subtle|Hairline|Outline)[^*]*\*\*[^#\n]*(#[0-9a-fA-F]{6})/i,
    ]) || '';
  const border =
    (rawBorder && isDarkHex(rawBorder) === dark ? rawBorder : null) ||
    (dark ? '#2A2A32' : '#E5E5EA');

  const accent =
    extractHexFromLine(primarySection, [
      /\*\*(?:Brand Primary|Primary|Brand|Accent|Gradient Start|Signature)[^*]*\*\*[^#\n]*(#[0-9a-fA-F]{6})/i,
      /(#[0-9a-fA-F]{6})/i,
    ]) ||
    hexMatches.find((h) => h !== '#000000' && h !== '#FFFFFF' && h !== resolvedCanvas) ||
    (dark ? '#4DA3FF' : '#007AFF');

  const accentEnd =
    extractHexFromLine(primarySection, [
      /\*\*(?:Gradient End|Secondary Accent|Brand Secondary|Pressed)[^*]*\*\*[^#\n]*(#[0-9a-fA-F]{6})/i,
      /→\s*(#[0-9a-fA-F]{6})/i,
    ]) || accent;

  const text =
    extractHexFromLine(textSection, [
      /\*\*(?:Text Primary|Primary Text|Ink|On Surface|Headings?)[^*]*\*\*[^#\n]*(#[0-9a-fA-F]{6})/i,
    ]) || (dark ? '#FFFFFF' : '#0A0A0A');

  const muted =
    extractHexFromLine(textSection, [
      /\*\*(?:Text Secondary|Secondary Text|Muted|Subtitle|Meta)[^*]*\*\*[^#\n]*(#[0-9a-fA-F]{6})/i,
    ]) || (dark ? '#A1A1AA' : '#52525B');

  const orderedSwatches = [...new Set([
    resolvedCanvas,
    surface,
    accent,
    accentEnd,
    ...s2Hexes,
    ...hexMatches,
  ])].slice(0, 6);

  return {
    theme: dark ? 'dark' : 'light',
    font,
    summary,
    tabs,
    palette: {
      canvas: resolvedCanvas,
      surface,
      border,
      accent,
      accentEnd,
      text: isDarkHex(text) === dark ? (dark ? '#FFFFFF' : '#0A0A0A') : text,
      muted,
    },
    swatches: orderedSwatches,
  };
}

function buildGuides() {
  const root = path.join(VENDOR, 'tokens', 'meliwat__awesome-ios-design-md', 'design-md');
  if (!fs.existsSync(root)) return [];
  const mediaPath = path.join(ROOT, 'docs', 'mobile-app-media.json');
  const appMedia = fs.existsSync(mediaPath)
    ? (JSON.parse(fs.readFileSync(mediaPath, 'utf8')).apps || {})
    : {};
  const guides = [];
  for (const cat of fs.readdirSync(root).sort()) {
    const catDir = path.join(root, cat);
    if (!fs.statSync(catDir).isDirectory()) continue;
    for (const app of fs.readdirSync(catDir).sort()) {
      const appDir = path.join(catDir, app);
      if (!fs.statSync(appDir).isDirectory()) continue;
      const files = {
        overview: path.join(appDir, 'DESIGN.md'),
        swiftui: path.join(appDir, 'DESIGN-swiftui.md'),
        android: path.join(appDir, 'DESIGN-android.md'),
        expo: path.join(appDir, 'DESIGN-expo.md'),
      };
      const contents = {};
      const variants = [];
      for (const [k, fp] of Object.entries(files)) {
        if (fs.existsSync(fp)) {
          contents[k] = fs.readFileSync(fp, 'utf8').replace(/\r\n/g, '\n');
          variants.push(k);
        }
      }
      if (!variants.length) continue;

      const slug = `${cat}-${app}`.toLowerCase().replace(/[^a-z0-9-]/g, '-');
      const titleMatch = (contents.overview || '').match(/^#\s+(.+)$/m);
      const displayName = cleanGuideName(titleMatch ? titleMatch[1] : '', app);

      const hexMatches = [...new Set(((contents.overview || '').match(/#[0-9a-fA-F]{6}\b/g) || []).map((h) => h.toUpperCase()).slice(0, 8))];
      const meta = extractGuideMeta(contents.overview || '', hexMatches);
      const image = `/mobile-data/guide-images/${slug}.jpg`;
      const realMedia = appMedia[slug] || null;
      const appIcon = realMedia?.icon || null;
      const appScreenshots = Array.isArray(realMedia?.screenshots) ? realMedia.screenshots.slice(0, 5) : [];
      const appStoreUrl = realMedia?.appStoreUrl || null;
      const appArtist = realMedia?.artist || null;

      const payload = {
        slug,
        name: displayName,
        category: prettyName(cat),
        repo: 'meliwat/awesome-ios-design-md',
        license: 'MIT',
        sourceUrl: `https://github.com/meliwat/awesome-ios-design-md/tree/main/design-md/${cat}/${app}`,
        variants,
        image,
        appIcon,
        appScreenshots,
        appStoreUrl,
        appArtist,
        ...meta,
        contents,
      };
      fs.writeFileSync(path.join(GUIDES_DIR, `${slug}.json`), JSON.stringify(payload));
      guides.push({
        slug,
        name: displayName,
        category: prettyName(cat),
        variants,
        image,
        appIcon,
        appScreenshots: appScreenshots.slice(0, 3),
        appStoreUrl,
        theme: meta.theme,
        font: meta.font,
        summary: meta.summary,
        tabs: meta.tabs,
        palette: meta.palette,
        swatches: meta.swatches,
      });
    }
  }
  return guides;
}

function main() {
  fs.rmSync(PATTERNS_DIR, { recursive: true, force: true });
  fs.rmSync(GUIDES_DIR, { recursive: true, force: true });
  fs.rmSync(TOKENS_DIR, { recursive: true, force: true });
  fs.mkdirSync(PATTERNS_DIR, { recursive: true });
  fs.mkdirSync(GUIDES_DIR, { recursive: true });
  fs.mkdirSync(TOKENS_DIR, { recursive: true });

  // 1. Patterns with verbatim upstream source excerpts
  const patternSummaries = [];
  const excerptCountByRepo = new Map();
  let snippetCount = 0;

  for (const def of PATTERN_DEFS) {
    const snippets = def.sources.map(makeSnippet).filter(Boolean);
    snippetCount += snippets.length;
    for (const s of snippets) {
      excerptCountByRepo.set(s.repo, (excerptCountByRepo.get(s.repo) || 0) + 1);
    }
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
    patternSummaries.push({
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
  }

  // 2. Token sets (including live-parsed radix-ui/colors!)
  const tokenSets = buildTokenSets();
  const tokenSummaries = [];
  for (const set of tokenSets) {
    fs.writeFileSync(path.join(TOKENS_DIR, `${set.id}.json`), JSON.stringify(set));
    tokenSummaries.push({
      id: set.id,
      name: set.name,
      platform: set.platform,
      colorCount: Object.keys(set.colors.light).length,
      typeCount: set.typography.length,
    });
  }
  excerptCountByRepo.set('radix-ui/colors', 1);

  // 3. 200 mobile app DESIGN.md guides (800 files)
  const guides = buildGuides();
  const guideCategories = [...new Set(guides.map((g) => g.category))];
  excerptCountByRepo.set('meliwat/awesome-ios-design-md', guides.reduce((s, g) => s + g.variants.length, 0));

  // 4. All 106 audited sources (refresh staged path dynamically from disk)
  const audit = JSON.parse(fs.readFileSync(AUDIT_PATH, 'utf8'));
  const findStaged = (repo) => {
    if (!repo || !fs.existsSync(VENDOR)) return null;
    const key = repo.replace('/', '__').toLowerCase();
    for (const grp of fs.readdirSync(VENDOR)) {
      const gp = path.join(VENDOR, grp);
      if (!fs.statSync(gp).isDirectory()) continue;
      for (const entry of fs.readdirSync(gp)) {
        if (entry.toLowerCase() === key && fs.existsSync(path.join(gp, entry, '.git'))) {
          return `vendor-sources/${grp}/${entry}`;
        }
      }
    }
    return null;
  };
  const enrichedSources = audit.sources.map((s) => {
    const stagedPath = findStaged(s.repo);
    return {
      name: s.name,
      category: s.category,
      repo: s.repo || null,
      url: s.url,
      stars: s.stars ?? null,
      license: s.license,
      language: s.language || '—',
      status: stagedPath ? 'staged' : s.status,
      allowedForCode: Boolean(s.allowedForCode),
      excerptCount: s.repo ? excerptCountByRepo.get(s.repo) || 0 : 0,
      description: s.description || s.note || '',
    };
  });
  const stagedLocally = enrichedSources.filter((s) => s.status === 'staged').length;
  const manifest = {
    generatedAt: new Date().toISOString(),
    counts: {
      totalSources: audit.summary.total,
      githubRepos: audit.summary.github,
      approvedPermissive: audit.summary.approvedToStage + audit.summary.staged,
      stagedLocally,
      linkOnly: audit.summary.linkOnly,
      patterns: patternSummaries.length,
      snippets: snippetCount,
      uniqueExcerptRepos: excerptCountByRepo.size,
      guides: guides.length,
      guideFiles: guides.reduce((s, g) => s + g.variants.length, 0),
      tokenSets: tokenSummaries.length,
    },
    patterns: patternSummaries,
    tokenSets: tokenSummaries,
    tokens: tokenSets,
    guideCategories,
    guides,
    sourceCategories: [...new Set(audit.sources.map((s) => s.category))],
    sources: enrichedSources,
  };

  fs.writeFileSync(path.join(OUT_DIR, 'manifest.json'), JSON.stringify(manifest));
  console.log(JSON.stringify(manifest.counts, null, 2));
}

main();
