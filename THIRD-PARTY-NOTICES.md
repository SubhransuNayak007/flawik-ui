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
