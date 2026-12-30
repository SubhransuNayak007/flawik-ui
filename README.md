<div align="center">

<img src="public/logos/flawik-mark.svg" alt="Flawik" width="56" height="56" />

# Flawik

**Open-source UI elements, real WebGL2 liquid glass, icons, and `DESIGN.md` style systems — copy the source, own the code.**

[![License: MIT](https://img.shields.io/badge/License-MIT-0071EB.svg)](LICENSE)
[![React 19](https://img.shields.io/badge/React-19-0A0A0A.svg)](package.json)
[![Vite 7](https://img.shields.io/badge/Vite-7-0A0A0A.svg)](vite.config.js)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-0A0A0A.svg)](src/index.css)
[![CI](https://img.shields.io/badge/CI-GitHub_Actions-0A0A0A.svg)](.github/workflows/ci.yml)

[Explore `/components`](#workspaces) · [Browse `/icons`](#workspaces) · [Inspect `/styles`](#workspaces) · [CLI Usage](#cli-usage) · [Contributing](CONTRIBUTING.md)

</div>

---

## At a Glance

Flawik is a monochrome-first, pure neutral + single blue accent (`#007AFF` light / `#4DA3FF` dark) UI library built for React 19, Vite 7, and Tailwind CSS v4. No locked wrapper runtime — every component drops straight into your repo as clean, standalone source.

| Catalog | Count | Highlights |
| --- | ---: | --- |
| **Animated React Components** | **582** | Framer Motion, Canvas 2D, Three.js, and **real WebGL2 ray-bent Liquid Glass** |
| **Pure HTML & CSS Elements** | **3,144** | Zero-JS sandboxed buttons, loaders, cards, switches, inputs, and patterns |
| **Total Live UI Elements** | **3,726** | Browsable and interactive inside `/components` |
| **Icons** | **55,417** | 24 open-source sets across 48 styles, including **1,969 animated icons** |
| **Brand Design Systems** | **409** | Measured `DESIGN.md` guides, live tokens, and CSS variables at `/styles` |

---

## Workspaces

| Route | Purpose |
| --- | --- |
| **`/`** | Landing showcase with live interactive hero controls, **WebGL2 `LiveElementsPlayground`** (`Liquid Glass`, `Motion & Charts`, `UI for AI`), Solar style switcher, interactive agent demo, and Bayer-dithered valley footer |
| **`/components`** | Browse all **582 animated React components** + **3,144 HTML/CSS elements**, live previews, dark/light toggle, copy-paste usage, CLI install command, and build-from-scratch AI prompts |
| **`/icons`** & **`/icons/animated`** | Search **55,417 icons** across 24 sets (including Solar, Phosphor, Tabler, Lucide, Hugeicons, Pixelarticons, Vadivam, SVGL, Simple Icons, Flags, `pqoqubbw/icons`, and `AnimateIcons`) with live size, stroke, color controls, and 11-platform snippets |
| **`/styles`** | Refero-style catalog of **409 measured `DESIGN.md` style guides** with live color, typography, radius, and spacing tokens, CSS variable exports, and downloadable `DESIGN.md` specs |
| **`/attributions`** | Full open-source credits and SPDX license notices across every vendored and adapted project |

---

## Featured: Exact WebGL2 Liquid Glass UI

Under [`src/components/liquid-glass/`](src/components/liquid-glass), Flawik vendors the complete MIT-licensed WebGL2 optical refraction engine from [`bilalgursen/liquid-glass`](https://github.com/bilalgursen/liquid-glass) ([liquidglass.onemorethink.dev](https://liquidglass.onemorethink.dev/)), paired with accessible headless primitives from `@ui-sdk/core` and `@ui-sdk/react` (Apache-2.0):

- **38 exact live WebGL2 demos**: `GlassButton`, `GlassButtonGroup`, `GlassActionButton` (gooey SDF droplet merge + wave reveal), `GlassTabs` + `GlassCounter` (drum-rolled readout), `GlassTabBar`, `GlassDateReel` (cylindrical drum wheels), `GlassCard live` (chromatic rim refraction), `GlassSlideToConfirm` (bare mirror mode), `GlassAccordion` / tiles, `GlassDialog` / alert / stack, `GlassDropdownMenu`, `GlassMenu`, `GlassPopover`, `GlassInput`, `GlassSearch`, `GlassSelect`, `GlassToaster`, `GlassCarousel` (horizontal & vertical), `Switch`, `Checkbox`, `RangeSlider`, `GlassSurfaceProvider`, `GlassLens`, `GlassLayer`, `GlassPopup`, and `sweepPage`.
- Works in both light (`#ececee` stage) and dark (`#18181c` stage) themes automatically via `--glass-surface`.

---

## Quick Start

Requires **Node.js 18+**.

```bash
git clone https://github.com/SubhransuNayak007/flawik-ui.git
cd flawik-ui
npm install --legacy-peer-deps
npm run dev
```

| Script | Description |
| --- | --- |
| `npm run dev` | Start Vite dev server |
| `npm run build` | Generate catalog stats + production build into `dist/` |
| `npm run preview` | Serve the production `dist/` bundle locally |
| `npm run registry` | Regenerate `registry/*.json` from `src/components/docsRegistry.js` |
| `npm run icons` | Regenerate `public/icons-data/` shards from `icons-d2/` |
| `npm run styles` | Regenerate `public/styles-data/` from design system specs |
| `npm run check:colour` | Enforce monochrome + single blue accent policy (`AGENTS.md`) |
| `npm run test:security` | Verify registry integrity, clean icon shards, and security guards |
| `npm run lint` | Run ESLint across `src/`, `cli/`, and `scripts/` |
| `npm run mcp:build` / `mcp:test` | Build and smoke-test the bundled MCP server in `mcp/` |
| `npm run clips` / `clips:upload` | Record and upload component preview clips to Cloudflare R2 |

---

## CLI Usage

Copy any component directly into your project with the bundled [`flawik` CLI](cli/):

```bash
npx flawik add glass-date-reel
npx flawik add segmented-control liquid-todo growth-chart
npx flawik add --all
```

Also works with `pnpm dlx flawik add <slug>`, `bunx flawik add <slug>`, and `yarn dlx flawik add <slug>`. Each command copies the implementation, sibling stylesheet, and prints required dependencies.

---

## Architecture

```text
src/
  pages/                  Routed pages (Landing, Components, Icons, Styles, Attributions)
  components/
    liquid-glass/         Vendored MIT WebGL2 engine, controls & 38 exact interactive demos
    ui/                   582 animated React components + one *Showcase.jsx per component
    ui/backgrounds/       Canvas & WebGL background shaders
    dashboard/            /components browser shell, sidebar & search
    icons/                /icons virtualized grid, inspector & SVG sanitizer
    styles/               /styles brand design system gallery & detail view
    landing/              Hero showcase, LiveElementsPlayground, AgentDemo & DitherFooter
    docsRegistry.js       Source of truth: categories, slugs & lazy imports
    componentDocs.js      Per-component hints, descriptions & props
    componentRecipes.js   Build-from-scratch AI implementation recipes
    componentUsage.js     Copy-paste JSX/TSX usage snippets
registry/                 Generated per-component JSON manifests for the CLI
public/icons-data/        Sharded JSON packs (55,417 icons across 24 sets / 48 styles)
public/elements-data/     Sharded HTML & CSS elements (3,144 elements)
public/styles-data/       Measured DESIGN.md style guides (409 systems)
cli/                      Bundled flawik CLI package
mcp/                      Bundled MCP server for AI coding agents
icons-d2/                 Vendored multi-platform icon tooling (Android, Swift, Flutter, WAAPI)
scripts/                  Registry, monochrome, security, perf & icon generators
.github/                  CI workflow, PR template & structured Issue Forms
```

---

## Design System & Quality Gates

Every change in this repository is checked against:

- **Typography**: `SF Pro` (`Regular` body, `Semibold` headings/labels/buttons).
- **Palette**: Pure greyscale (`R = G = B`) chrome plus a single blue interactive accent (`#007AFF` light, `#4DA3FF` dark, `#0071EB` fill under white text), enforced by `npm run check:colour`.
- **Security**: All SVG markup is sanitized before injection, and `npm run test:security` validates every registry manifest and icon shard.
- **Accessibility & Motion**: Instant `:focus-visible` outlines, semantic ARIA roles, and `prefers-reduced-motion` fallbacks across animations and canvas shaders.
- **CI**: GitHub Actions (`.github/workflows/ci.yml`) runs registry generation, monochrome verification, security tests, ESLint, and production build on every push and pull request.

See [AGENTS.md](AGENTS.md) for the complete engineering and design rules.

---

## Deployment

- **Vercel**: Pre-configured via [`vercel.json`](vercel.json) with SPA rewrites, immutable asset caching, and optional R2 clip serving via [`api/clip.js`](api/clip.js) (see [`.env.example`](.env.example)).
- **Cloudflare Workers**: Static SPA deployment via [`wrangler.jsonc`](wrangler.jsonc) (`npm run build && npx wrangler deploy`). Live components automatically serve as fallbacks whenever clips are not configured.

---

## Contributing & Security

- Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.
- Follow our [Code of Conduct](CODE_OF_CONDUCT.md).
- Report security issues privately following [SECURITY.md](SECURITY.md).

---

## License & Attributions

- **Flawik source code**: [MIT License](LICENSE)
- **Icons**: See [LICENSE-ICONS.md](LICENSE-ICONS.md) (MIT, ISC, CC0-1.0, and Solar CC BY 4.0)
- **Third-party code & design systems**: See [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md) and `/attributions` (includes MIT-licensed `bilalgursen/liquid-glass`, Apache-2.0 `@ui-sdk/core` / `@ui-sdk/react`, and CC BY 4.0 Sitepeel `DESIGN.md` library).
