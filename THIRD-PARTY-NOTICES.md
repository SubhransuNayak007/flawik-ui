# Third-Party Notices

Flawik incorporates or adapts code from the following MIT-licensed projects.
Icon artwork licenses are documented separately in `LICENSE-ICONS.md`.

## BoardUI

- Repository: https://github.com/BoardUI/boardui
- Components adapted: Agent Thinking, Composer Loader, Agent Stream Log, Segmented Control, OTP Pin Input

```text
MIT License

Copyright (c) 2026 Mertcan Dundar Esmergul (BoardUI)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## UI Layouts

- Repository: https://github.com/ui-layouts/uilayouts
- Components adapted: Spotlight Cards, Animated Beam, Infinite Marquee, Scramble Text, Rolling Counter, Shimmer Button, Flip Countdown, 3D Tilt Card, Noise Effect, Dot Grid Blocks, Magnetic Button, Border Beam Button, Cursor Trail, Clip-Path Reveal, Timeline Reveal, Blur Vignette

```text
MIT License

Copyright (c) 2024 UI LAYOUT

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```


## Design Styles & DESIGN.md (`/styles`)

- **Sitepeel DESIGN.md Library** (`https://github.com/Josephbadigar/design-md`, `https://sitepeel.dev`) — **CC BY 4.0** (409 measured `DESIGN.md` style guides across 14 categories; credit required: "Sitepeel (sitepeel.dev)"). Brand names and trademarks belong to their respective owners.

## Exact Vendored WebGL2 Liquid Glass UI & Headless Primitives

### Liquid Glass UI (`bilalgursen/liquid-glass`)

- Repository: https://github.com/bilalgursen/liquid-glass
- Website: https://liquidglass.onemorethink.dev/
- Location: `src/components/liquid-glass/` (engine, canvas controls, components, and 38 live demos)
- License: **MIT License** (Copyright (c) Bilal Gürşen). Also embeds MIT notices inside `glass-surface.tsx` for frosted material shading from `unzoid/liquid-glass` (Copyright (c) 2026 Glass HQ, unzoid, ktiays) and credits `Transitions.dev` in `glass-counter.tsx`.

### UI SDK (`@ui-sdk/core`, `@ui-sdk/react`)

- Repository: https://github.com/vercel-labs/ui
- Homepage: https://ui-sdk.dev
- License: **Apache-2.0** (runtime headless behavior primitives powering the vendored Liquid Glass UI components)

## Liquid Glass, Shaders, Motion Primitives & Animated Icons (Live React Components)

Adapted into Flawik's standalone monochrome + blue token system (`src/components/ui/` — 582 live React components total):
- **Liquid Glass (38 live widgets)**: `bilalgursen/liquid-glass` (MIT), `liquefy-ui/liquefy-ui` (MIT), `rdev/liquid-glass-react` (MIT), `enabled404/prism-liquid-glass` (MIT), `StarKnightt/liquid-glass` (MIT)
- **3D Shaders**: `ruucm/shadergradient` (`@shadergradient/react`, MIT) — Shader Mesh Gradient
- **Motion Primitives**: `ibelick/motion-primitives` (MIT) — Morphing Dialog, Image Comparison, Magnetic Dock, Text Loop, Text Morph, Text Roll, Text Shimmer, Spinning Text, Border Trail, Glow Effect, Animated Group, Transition Panel, Dynamic Toolbar
- **Magic UI**: `magicuidesign/magicui` (MIT) — Orbiting Circles, Meteors, Flickering Grid, Retro Grid, Ripple Field, Typing Animation, Word Rotate, Avatar Circles, Bento Grid, File Tree, Pulsating Button, Animated List
- **Cult UI**: `nolly-studio/cult-ui` (MIT) — Dynamic Island, Choice Poll, Sortable List, Lightboard, Prompt Composer, Fluted Glass
- **Kokonut UI**: `kokonut-labs/kokonutui` (MIT) — Hold Button, Undo Button, Save Button, Signature Pad, Detent Dial, Spoiler Text, Card Stack, Card Flip
- **Kibo UI**: `shadcnblocks/kibo` (MIT) — Kanban Board, Contribution Graph, Mini Calendar, QR Code Card, Dropzone, Choicebox, Tag Picker
- **Animata**: `codse/animata` (MIT) — Shooting Stars, Card Flip
- **SmoothUI**: `educlopez/smoothui` (MIT) — AI Tool Approval, AI Citations
- **Atomic Motion UI**: `michellesijiama/atomicmotion-ui` (MIT) — Agent Ring, Voice Bloom
- **Fumadocs UI**: `fuma-nama/fumadocs` (MIT) — Docs Callout, Docs Steps, Docs Type Table
- **21st & startercn**: `serafimcloud/21st` (MIT), `shadcn-labs/startercn` (MIT) — Pricing Toggle
- **Animated React Icons**: `pqoqubbw/icons` (MIT), `Avijit07x/animateicons` (MIT) — Animated Icon Pack

## Lightswind UI (`codingstella/Lightswind-UI-Library`)

- Repository: https://github.com/codingstella/Lightswind-UI-Library
- Website: https://lightswind.com
- License: **MIT License** (Copyright (c) 2024 CodingStella / Lightswind UI)
- Scope: Free MIT components from `src/components/ui/` and `registry/` adapted into Flawik's monochrome + single blue token system (`src/components/ui/Lw*`). Additional components listed on `lightswind.com` without public MIT source in GitHub are original Flawik implementations written from scratch.

```text
MIT License

Copyright (c) 2024 CodingStella

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Live Open-Source HTML & CSS Elements (`/components`)

- **Uiverse Galaxy** (`https://github.com/uiverse-io/galaxy`) — MIT License (3,132 quality-filtered pure self-contained HTML & CSS elements across Buttons, Loaders, Cards, Toggle Switches, Inputs, Checkboxes, Forms, Patterns, Radio Buttons, Tooltips, Notifications)
- **SpinKit** (`https://github.com/tobiasahlin/SpinKit`) — MIT License (12 pure CSS loaders)

## Additional Verified Staged Sources

Full per-repository inventory, verified SPDX licenses, and excluded repositories are documented in `docs/MASTER-CATALOG.md` and `docs/master-catalog.json`.

### Liquid Glass UI (MIT)
- `bilalgursen/liquid-glass` — https://github.com/bilalgursen/liquid-glass (MIT)
- `rdev/liquid-glass-react` — https://github.com/rdev/liquid-glass-react (MIT)
- `liquefy-ui/liquefy-ui` — https://github.com/liquefy-ui/liquefy-ui (MIT)
- `glincker/glinui` — https://github.com/glincker/glinui (MIT, Copyright (c) 2026 Glincker LLC)
- `itsjavi/glasscn-ui` — https://github.com/itsjavi/glasscn-ui (MIT, archived)

### Interactive UI Galleries & Styling (MIT)
- `magicuidesign/magicui`, `uiverse-io/galaxy`, `markmead/hyperui`, `cosscom/ui`, `nolly-studio/cult-ui`, `ibelick/motion-primitives`, `shadcnblocks/kibo`, `codse/animata`, `kokonut-labs/kokonutui`, `educlopez/smoothui`, `michellesijiama/atomicmotion-ui`, `agentgeex/shardkit`, `thedevdojo/pines`, `tobiasahlin/SpinKit`
- `argyleink/open-props`, `megh-bari/pattern-craft`, `shadcnstudio/shadcn-studio`

### Fonts & Typography (MIT / SIL OFL 1.1)
- `fontsource/fontsource` (MIT; individual font packages keep their declared OFL-1.1 / Apache-2.0 / MIT / UFL-1.0 licenses)
- `rsms/inter` (OFL-1.1), `vercel/geist-font` (OFL-1.1), `JetBrains/JetBrainsMono` (OFL-1.1)

### Design Prompts, DESIGN.md & Agent Skills (MIT)
- `VoltAgent/awesome-design-md`, `superdesigndev/superdesign-prompts`, `nextlevelbuilder/ui-ux-pro-max-skill`, `birobirobiro/awesome-shadcn-ui`, `oil-oil/oil-ui`, `carmahhawwari/ui-design-brain`

### Core UI, Multi-Framework, Mobile & Blueprints (MIT)
- `shadcn-ui/ui`, `saadeghi/daisyui`, `chakra-ui/chakra-ui`, `mantinedev/mantine`, `radix-ui/primitives`, `mui/base-ui`, `themesberg/flowbite`, `chakra-ui/ark`
- `unovue/shadcn-vue`, `nuxt/ui`, `unovue/inspira-ui`, `huntabyte/shadcn-svelte`, `skeletonlabs/skeleton`, `huntabyte/bits-ui`, `spartan-ng/spartan`
- `tamagui/tamagui`, `founded-labs/react-native-reusables`, `gluestack/gluestack-ui` (`packages/gluestack-ui` MIT only)
- `fuma-nama/fumadocs`, `shadcn-labs/startercn`, `serafimcloud/21st`, `withastro/starlight`, `shadcn-ui/registry-template-v3`

### Explicitly Excluded (Not Pure MIT / Missing License)
- `LeonardSEO/liquid-glass-react` (LicenseRef-MITNC-1.0 "MIT + NO CLAUDE License")
- `aryankholqi/liquid-glass-showcase` (no license)
- `SalarHoushvand/penguinui-components` (no license)
- `shadcn-ui/registry-template` v4 (no license)
- `Fabi-SPL/uiverse-mcp`, `pbakaus/impeccable`, `jnsahaj/tweakcn` (Apache-2.0)
- `google/fonts` (3.3 GB monorepo; indexed cleanly via `fontsource/fontsource`)

## Mobile Design Systems Hub (`/mobile`) — Approved 2027-01-01

Owner-approved policy for `/mobile` excerpts and staged references: `MIT`, `ISC`, `CC0-1.0`, `OFL-1.1`, `Apache-2.0`, `BSD-2-Clause`, `BSD-3-Clause`, `CC-BY-4.0`, `Unlicense`, `0BSD`.
Full 106-source audit: `docs/MOBILE-SOURCES-AUDIT.md`. Integrity verifier: `node scripts/verify-mobile-data.mjs`.

### Excerpted Upstream Sources in `public/mobile-data/` (70 repositories)
- `adobe/leonardo` — `Apache-2.0` (https://github.com/adobe/leonardo)
- `aheze/Popovers` — `MIT` (https://github.com/aheze/Popovers)
- `android/nowinandroid` — `Apache-2.0` (https://github.com/android/nowinandroid)
- `ant-design/ant-design-mobile` — `MIT` (https://github.com/ant-design/ant-design-mobile)
- `berkaycatak/adaptive_platform_ui` — `MIT` (https://github.com/berkaycatak/adaptive_platform_ui)
- `bluesky-social/social-app` — `MIT` (https://github.com/bluesky-social/social-app)
- `btwld/mix` — `BSD-3-Clause` (https://github.com/btwld/mix)
- `callstack/liquid-glass` — `MIT` (https://github.com/callstack/liquid-glass)
- `callstack/react-native-paper` — `MIT` (https://github.com/callstack/react-native-paper)
- `Calvin-LL/Reorderable` — `Apache-2.0` (https://github.com/Calvin-LL/Reorderable)
- `chrisbanes/haze` — `Apache-2.0` (https://github.com/chrisbanes/haze)
- `color-js/color.js` — `MIT` (https://github.com/color-js/color.js)
- `composablehorizons/compose-unstyled` — `MIT` (https://github.com/composablehorizons/compose-unstyled)
- `dominicstop/react-native-ios-context-menu` — `MIT` (https://github.com/dominicstop/react-native-ios-context-menu)
- `duobaseio/forui` — `MIT` (https://github.com/duobaseio/forui)
- `EmergeTools/Pow` — `MIT` (https://github.com/EmergeTools/Pow)
- `expo/expo` — `MIT` (https://github.com/expo/expo)
- `exyte/chat` — `MIT` (https://github.com/exyte/chat)
- `exyte/PopupView` — `MIT` (https://github.com/exyte/PopupView)
- `founded-labs/react-native-reusables` — `MIT` (https://github.com/founded-labs/react-native-reusables)
- `gskinnerteam/flutter-wonderous-app` — `MIT` (https://github.com/gskinnerteam/flutter-wonderous-app)
- `gunnartorfis/sonner-native-toasts` — `MIT` (https://github.com/gunnartorfis/sonner-native-toasts)
- `heroui-inc/heroui-native` — `Apache-2.0` (https://github.com/heroui-inc/heroui-native)
- `imaNNeo/fl_chart` — `MIT` (https://github.com/imaNNeo/fl_chart)
- `infinitered/ignite` — `MIT` (https://github.com/infinitered/ignite)
- `jordond/materialkolor` — `MIT` (https://github.com/jordond/materialkolor)
- `kean/Nuke` — `MIT` (https://github.com/kean/Nuke)
- `kizitonwose/Calendar` — `MIT` (https://github.com/kizitonwose/Calendar)
- `Kyant0/AndroidLiquidGlass` — `Apache-2.0` (https://github.com/Kyant0/AndroidLiquidGlass)
- `leboncoin/spark-android` — `MIT` (https://github.com/leboncoin/spark-android)
- `leboncoin/spark-ios` — `MIT` (https://github.com/leboncoin/spark-ios)
- `lodev09/react-native-true-sheet` — `MIT` (https://github.com/lodev09/react-native-true-sheet)
- `material-components/material-components-android` — `Apache-2.0` (https://github.com/material-components/material-components-android)
- `material-foundation/material-color-utilities` — `Apache-2.0` (https://github.com/material-foundation/material-color-utilities)
- `meliwat/awesome-ios-design-md` — `MIT` (https://github.com/meliwat/awesome-ios-design-md)
- `microsoft/fluentui-android` — `MIT` (https://github.com/microsoft/fluentui-android)
- `microsoft/fluentui-apple` — `MIT` (https://github.com/microsoft/fluentui-apple)
- `mkuczera/react-native-haptic-feedback` — `MIT` (https://github.com/mkuczera/react-native-haptic-feedback)
- `MohamedRejeb/Calf` — `Apache-2.0` (https://github.com/MohamedRejeb/Calf)
- `nandorojo/burnt` — `MIT` (https://github.com/nandorojo/burnt)
- `nandorojo/zeego` — `MIT` (https://github.com/nandorojo/zeego)
- `nank1ro/flutter-shadcn-ui` — `MIT` (https://github.com/nank1ro/flutter-shadcn-ui)
- `nathantannar4/Transmission` — `BSD-2-Clause` (https://github.com/nathantannar4/Transmission)
- `nikstar/VariableBlur` — `MIT` (https://github.com/nikstar/VariableBlur)
- `obytes/react-native-template-obytes` — `MIT` (https://github.com/obytes/react-native-template-obytes)
- `Orange-OpenSource/ouds-android` — `MIT` (https://github.com/Orange-OpenSource/ouds-android)
- `Orange-OpenSource/ouds-ios` — `MIT` (https://github.com/Orange-OpenSource/ouds-ios)
- `patrykandpatrick/vico` — `Apache-2.0` (https://github.com/patrykandpatrick/vico)
- `phosphor-icons/flutter` — `MIT` (https://github.com/phosphor-icons/flutter)
- `phosphor-icons/swift` — `MIT` (https://github.com/phosphor-icons/swift)
- `radix-ui/colors` — `MIT` (https://github.com/radix-ui/colors)
- `rive-app/rive-flutter` — `MIT` (https://github.com/rive-app/rive-flutter)
- `rydmike/flex_color_scheme` — `BSD-3-Clause` (https://github.com/rydmike/flex_color_scheme)
- `saket/telephoto` — `Apache-2.0` (https://github.com/saket/telephoto)
- `SchweizerischeBundesbahnen/design_system_flutter` — `MIT` (https://github.com/SchweizerischeBundesbahnen/design_system_flutter)
- `SchweizerischeBundesbahnen/mobile-ios-design-swiftui` — `MIT` (https://github.com/SchweizerischeBundesbahnen/mobile-ios-design-swiftui)
- `sdegenaar/liquid_glass_widgets` — `MIT` (https://github.com/sdegenaar/liquid_glass_widgets)
- `shopify/restyle` — `MIT` (https://github.com/shopify/restyle)
- `siteline/swiftui-introspect` — `MIT` (https://github.com/siteline/swiftui-introspect)
- `skydoves/Cloudy` — `Apache-2.0` (https://github.com/skydoves/Cloudy)
- `skyscanner/backpack-android` — `Apache-2.0` (https://github.com/skyscanner/backpack-android)
- `style-dictionary/style-dictionary` — `Apache-2.0` (https://github.com/style-dictionary/style-dictionary)
- `SwiftUIX/SwiftUIX` — `MIT` (https://github.com/SwiftUIX/SwiftUIX)
- `tamagui/tamagui` — `MIT` (https://github.com/tamagui/tamagui)
- `twostraws/Inferno` — `MIT` (https://github.com/twostraws/Inferno)
- `twostraws/Vortex` — `MIT` (https://github.com/twostraws/Vortex)
- `wcandillon/react-native-skia` — `MIT` (https://github.com/wcandillon/react-native-skia)
- `whynotmake-it/flutter_liquid_glass` — `Apache-2.0` (https://github.com/whynotmake-it/flutter_liquid_glass)
- `wix/react-native-ui-lib` — `MIT` (https://github.com/wix/react-native-ui-lib)
- `woltapp/wolt_modal_sheet` — `MIT` (https://github.com/woltapp/wolt_modal_sheet)

### Additional Staged Permissive Repositories in `vendor-sources/` (20 repositories)
- `SFSafeSymbols/SFSafeSymbols` (MIT), `gluestack/gluestack-ui` (MIT (packages/gluestack-ui)), `uni-stack/uniwind` (MIT), `nativewind/nativewind` (MIT), `software-mansion/react-native-reanimated` (MIT), `software-mansion/react-native-gesture-handler` (MIT), `sunarya-thito/shadcn_flutter` (BSD-3-Clause), `btwld/remix` (BSD-3-Clause), `terrazzoapp/terrazzo` (MIT), `tokens-studio/figma-plugin` (MIT), `tokens-studio/sd-transforms` (MIT), `tokens-bruecke/figma-plugin` (MIT), `skyscanner/backpack-ios` (Apache-2.0), `pointfreeco/isowords` (MIT), `flutter/samples` (MIT), `uladluch/figma-to-swiftui` (Apache-2.0), `google/material-design-icons` (Apache-2.0), `lucide-icons/lucide` (MIT), `phosphor-icons/homepage` (MIT), `VoltAgent/awesome-design-md` (MIT)

### Link-Only References (20 sources — never copied or scraped)
- Apple Design Resources (iOS 27 & SF Symbols 27), `DnV1eX/LiquidGlassKit` (NO-LICENSE-FILE), Compose Material 3 (1.5.0 Expressive), `design-tokens/community-group` (CUSTOM), `conorluddy/tokextract` (NO-LICENSE-FILE), Supernova, `android/compose-samples` (CUSTOM), `Dimillian/IceCubesApp` (GPL), Apple iOS & iPadOS 27 UI Kit, Google Material 3 Design Kit, `penpot/penpot-files` (NO-LICENSE-FILE), Appetite UI (iOS 26 Components), Apple Liquid Glass Control Center UI Kit, Untitled UI, shadcn/ui Figma Kits, Mobbin, Page Flows, Refero, Apple SF Symbols, Hugeicons
