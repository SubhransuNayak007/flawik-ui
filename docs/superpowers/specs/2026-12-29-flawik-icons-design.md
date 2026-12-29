# Flawik Icons (`icons-d2`) Integration & Separated Workspace Design

**Date:** 2026-12-29
**Status:** Draft (pending user approval)

## Intent & Why

Flawik is a UI component showcasing website where every element ships with code and Markdown instructions (with animations and working interactions). We are adding [icons-d2](https://github.com/godwin159/icons-d2) (14,263 icons across 4 sets / 12 styles + 10 WAAPI animated icons + multi-platform targets) so Flawik offers two clearly separated, first-class spaces under one brand:

1. **UI Elements** (`/components`) — the 50 interactive animated React components
2. **Icons** (`/icons`) — the 14,263 multi-style, animated, multi-platform icon library

The user also plans to build **Android, Swift, Flutter, and a unified Flawik MCP** next (where the MCP serves both Flawik UI elements and icons). Keeping the complete `icons-d2` codebase inside this workspace makes every native target and the reusable MCP primitives immediately available.

## Goals

- Copy the complete `icons-d2` repository (all `packages/` including `android`, `swift`, `flutter`, `icons`, `react-native`, `vue`, `svelte`, `angular`, `svg`, `animated`, and `mcp`, plus `scripts/`, `docs/`, `Package.swift`, `jitpack.yml`, `LICENSE`, `LICENSE-ICONS.md`) into `icons-d2/`.
- Provide a fast, separated `/icons` workspace in the Flawik web app that never mixes 14k icons into the `/components` sidebar or slows down the main Vite bundle.
- Support browsing, searching, filtering (set, style, category, animated-only), live customization (size, stroke width, color), WAAPI hover/click animation preview for the 10 animated Solar Linear icons, SVG download, and multi-platform copy snippets (`SVG`, `React TSX`, `Vue`, `Svelte`, `Angular`, `SwiftUI`, `Flutter`, `Android`, `Baked Anim`, and `Markdown`).
- Preserve Flawik's monochrome chrome (`#007AFF` accent only) while letting multicolor `withicons Sticker` icons display their native palettes.
- Preserve all required icon licenses and attribution (Solar CC BY 4.0 with Precision refinement notice; MIT notices for Pixelarticons, withicons Sticker, and Vadivam).
- Keep the architecture ready for the upcoming **unified Flawik MCP** (UI Elements + Icons).

## Non-Goals (This Phase)

- Publishing `@icons-d2/*` or native packages to npm, pub, JitPack, or SwiftPM.
- Rewriting or extending `icons-d2/packages/mcp` to serve UI elements yet (that will be implemented when instructed next).
- Running full native Android/Swift/Flutter builds in CI right now.
- Replacing Flawik's existing butterfly logo or OG image (separate task).

## Anti-Goals

- Importing all 14,263 icon components directly into the Vite JS bundle (would crush load/build times).
- Cramming icons into `docsRegistry.js` alongside the 50 UI components.
- Stripping Solar's CC BY 4.0 attribution or the MIT notices from `icons-d2`.
- Recoloring multicolor `withicons Sticker` icons with monochrome CSS filters.

## Constraints

- **Monochrome Guard (`scripts/check-monochrome.mjs`)**: Scans `src/` only. Chrome in `src/components/icons/` and `src/pages/IconsPage.jsx` must use pure greys + semantic tokens + `var(--component-accent)`. Multicolor Sticker SVGs are rendered from runtime JSON data, not hardcoded hex in `src/`.
- **Bundle & Render Performance**: 14,263 icons must be fetched as sharded static JSON under `public/icons-data/` (per set/style) and rendered with a windowed/virtualized grid so only visible rows mount DOM nodes.
- **No Fake Metrics**: Exact icon counts come from the generated manifest (`14,263` total or whatever the installed `@iconify-json/*` versions yield).
- **Attribution**: Solar artwork requires CC BY 4.0 attribution mentioning 480 Design and `icons-d2`'s Precision modifications (`refine.mjs`). Display in the Icons workspace footer/drawer and keep `icons-d2/LICENSE-ICONS.md` intact.

## Approaches Considered

| Approach | Description | Trade-offs | Decision |
| --- | --- | --- | --- |
| **1. Web-native Icon Engine** | Copy only `scripts/lib/*`, `create-icon.ts`, `animated/src/*`, and install `@iconify-json/*`. | Fast and tiny repo, but omits Android, Swift, Flutter, and MCP source code. | Rejected — user needs Android, Swift, Flutter, and MCP. |
| **2. Full Multi-Platform Vendor + Separated `/icons` Workspace** | Vendor the full `icons-d2/` codebase (including Android, Swift, Flutter, MCP) alongside Flawik's `src/`, generate lightweight per-set/style JSON shards into `public/icons-data/` for the web UI, and add a dedicated `/icons` workspace with top-level **UI Elements \| Icons** switching. | Adds ~14.5k native files under `icons-d2/`, so we keep Vite/ESLint scoped cleanly away from `icons-d2/packages/android`. Gives the user every platform + reusable MCP core right now and keeps the web app blazing fast. | **Selected** |
| **3. Icons as a category in `/components`** | Add icons inside `docsRegistry.js`. | Crowds the 50-component browser and fails to create a separated space. | Rejected |

## Design & Architecture

### 1. Repository Layout

```text
d:\ui\
├── icons-d2\                     # Full icons-d2 codebase (Android, Swift, Flutter, MCP, scripts, docs, licenses)
│   ├── packages\
│   │   ├── android\              # 14,272 Vector Drawables + Compose/Views
│   │   ├── swift\                # SwiftPM targets (SolarIcons, Pixelarticons, StickerIcons, VadivamIcons)
│   │   ├── flutter\              # Flutter icons_d2 package
│   │   ├── icons\                # React runtime & generator output
│   │   ├── animated\             # 10 WAAPI motions + bakeMotion()
│   │   ├── mcp\                  # Reusable MCP server primitives (ready to unify with Flawik registry/)
│   │   └── ...                   # vue, svelte, angular, react-native, svg
│   ├── scripts\                  # generate-icons.mjs, lib/refine.mjs, targets/*
│   ├── docs\
│   ├── LICENSE
│   └── LICENSE-ICONS.md
├── public\
│   └── icons-data\               # Generated by `npm run icons` (fast runtime shards for /icons)
│       ├── manifest.json         # Sets, styles, counts, categories, licenses, animated names
│       └── <set>-<style>.json    # Compact icon tuples: [name, base, category, aliases, body]
├── scripts\
│   ├── generate-web-icons.mjs    # Reads icons-d2/scripts/lib/icon-sets.mjs → writes public/icons-data/
│   └── ...                       # Existing Flawik scripts (check-monochrome, vite-seo, etc.)
├── src\
│   ├── pages\
│   │   ├── LandingPage.jsx
│   │   ├── ComponentsPage.jsx    # Existing UI Elements workspace
│   │   └── IconsPage.jsx         # New separated Icons workspace
│   ├── components\
│   │   ├── dashboard\
│   │   │   └── FlawikShowcase.jsx # Gains clean UI Elements | Icons switcher in sidebar/header
│   │   ├── icons\
│   │   │   ├── IconsWorkspace.jsx # Main /icons shell (mirrors FlawikShowcase chrome & theme)
│   │   │   ├── IconsSidebar.jsx   # Left rail: Search, Sets, Animated (10), Categories
│   │   │   ├── IconsGrid.jsx      # Windowed/virtualized responsive grid + WAAPI hover play
│   │   │   ├── IconInspector.jsx  # Right drawer: preview, controls, multi-platform Copy tabs, .svg download
│   │   │   ├── iconSnippets.js    # Generates SVG, React TSX, Vue, Svelte, Angular, SwiftUI, Flutter, Android, Markdown
│   │   │   └── iconMotion.js      # Ported WAAPI motions + bakeMotion helper from icons-d2/packages/animated
│   │   └── landing\
│   │       └── PillNav.jsx        # Updates links: UI Elements (/components), Icons (/icons), Docs
```

### 2. Navigation & Field Separation

- **Landing (`PillNav.jsx`)**: `flawik` · `Gallery` · `UI Elements` (`/components`) · `Icons` (`/icons`) · `Docs` (`/components/documentation`).
- **Workspace Switcher**: Inside both `FlawikShowcase` (UI Elements) and `IconsWorkspace` (Icons), place a compact monochrome segmented pill right under the brand row:
  ```text
  [ UI Elements ]  [ Icons ]
  ```
  - Clicking **UI Elements** navigates to `/components`.
  - Clicking **Icons** navigates to `/icons`.
  - Both share the same `flawik-theme` (light/dark) and monochrome visual language, so they feel like one product with two clean workspaces.
- **Routes (`App.jsx`)**:
  - `/icons` → `IconsPage` (defaults to Solar Linear)
  - `/icons/:set` → `IconsPage` preselected to `solar`, `pixelarticons`, `withicons-sticker`, `vadivam`, or `animated`
- **ESLint / Build Isolation**: Ensure `eslint.config.js` ignores `icons-d2/` so linting Flawik's web app stays fast and clean. Keep `scripts/check-monochrome.mjs` scoped to `src/`.

### 3. Icons Workspace UX

- **Left Rail (`IconsSidebar.jsx`)**:
  - Search input (`Search 14,263 icons…`) matching icon `name`, `base`, `category`, and `aliases`.
  - **Sets** with live counts: `Solar`, `Vadivam`, `Pixelarticons`, `Sticker`.
  - **Special filter**: `Animated` (the 10 Solar Linear icons with WAAPI motion).
  - **Categories** for the active set (with counts).
  - Compact **Attribution** link opening license details (Solar CC BY 4.0 + MIT notices).
- **Top Control Bar**:
  - **Style pills** for the active set (e.g. Solar: `Linear`, `Line Duotone`, `Line Dual`, `Broken`, `Outline`, `Bold`, `Bold Duotone`; Pixel: `Regular`, `Sharp`, `Solid`).
  - Live **Size** slider (`16`–`48px`), **Stroke** slider (`0.75`–`3`, enabled only on stroked styles), **Color** control (Ink, Flawik Blue `#007AFF`, custom input — disabled on multicolor Sticker).
  - Theme toggle (light/dark, synced via `siteTheme.js`).
- **Grid (`IconsGrid.jsx`)**:
  - Virtualized by row using scroll offset + `ResizeObserver` so even Solar Linear (~1,450 icons) or All Styles renders smoothly at 60fps.
  - Each tile shows the icon, optional subtle name on hover/below, and a small motion indicator for the 10 animated icons (hover/focus triggers `playMotion()`).
- **Right Inspector Drawer (`IconInspector.jsx`)**:
  - Mirrors `FlawikShowcase`'s drawer chrome.
  - Large preview box (toggleable light/dark/grid backdrop) + **Replay Motion** button when animated.
  - **Copy tabs**: `SVG`, `React`, `Vue`, `Svelte`, `Angular`, `SwiftUI`, `Flutter`, `Android`, `Animated` (only when icon has motion — shows WAAPI + baked CSS SVG), and `Markdown` (compact usage + specs + license notice for AI/docs).
  - **Download `.svg`** button.
  - Clear license credit line per set (CC BY 4.0 for Solar, MIT for Pixelarticons / Sticker / Vadivam).

### 4. Data Pipeline (`npm run icons`)

- Add `@iconify-json/solar`, `@iconify-json/pixelarticons`, `@iconify-json/withicons-sticker`, and `@iconify-json/vadivam` to `d:\ui`'s `devDependencies` (exact versions from `icons-d2/package.json`) so `scripts/generate-web-icons.mjs` runs cleanly with `npm` without requiring nested `pnpm install` inside `icons-d2/`.
- `scripts/generate-web-icons.mjs` imports `loadSets()` from `icons-d2/scripts/lib/icon-sets.mjs`, applying `icons-d2`'s exact **Precision** refinement and `line-dual` derivation, then writes `public/icons-data/manifest.json` and `public/icons-data/<set>-<style>.json`.
- Also copy `icons-d2/LICENSE-ICONS.md` to root `LICENSE-ICONS.md` (or link cleanly from root `README.md` and `IconsWorkspace`).

### 5. Future-Ready Unified MCP Architecture (Not Implemented Yet)

When instructed next, the unified **Flawik MCP** can live in `mcp/` (or extend `icons-d2/packages/mcp`) and import from both:
- `registry/*.json` + `src/components/componentDocs.js` + `src/components/componentPrompts.js` + `src/components/componentUsage.js` (Flawik's 50 UI elements)
- `icons-d2/packages/mcp` + `icons-d2/packages/animated` + generated icon data (14,263 icons + 10 animated motions + multi-platform snippets)

## Calls Made (Confirm or Adjust)

1. **Vendor folder**: Place the full `icons-d2` repo at `d:\ui\icons-d2\` (keeping its internal layout intact so Android, Swift, Flutter, and MCP stay clean and upgradeable).
2. **Generated web shards**: Commit or build `public/icons-data/` via `npm run icons` (we'll generate it now so the live dev server works immediately).
3. **Drawer copy tabs**: Include **SVG, React, Vue, Svelte, Angular, SwiftUI, Flutter, Android, Animated (when available), and Markdown** — matching the user's multi-platform plan.
4. **Workspace switcher**: Put a clean monochrome `[ UI Elements | Icons ]` segmented toggle in both workspaces and separate links in `PillNav`.
5. **Vite SEO & ESLint**: Exclude `icons-d2/` from `eslint.config.js` so Flawik lint stays fast, and add `/icons` to `src/lib/pageMeta.js`.

## What's Left to the Builder

- Exact virtual grid overscan and responsive column count calculations.
- Exact micro-styling of the segmented switcher, inspector drawer, and color picker (following Flawik's tokens in `src/index.css` and `AGENTS.md`).
- Verifying `scripts/check-monochrome.mjs`, `npm run lint`, and `npm run build` pass with zero errors.
