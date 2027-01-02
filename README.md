<div align="center">

<img src="public/logos/flawik-mark.svg" alt="Flawik" width="58" height="58" />

# Flawik

**Open-source UI elements, real WebGL2 liquid glass, 55,417 icons, and 409 measured `DESIGN.md` systems — copy the source, own the code.**

[![License: MIT](https://img.shields.io/badge/License-MIT-0071EB.svg)](LICENSE)
[![React 19](https://img.shields.io/badge/React-19-0A0A0A.svg)](package.json)
[![Vite 7](https://img.shields.io/badge/Vite-7-0A0A0A.svg)](vite.config.js)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-0A0A0A.svg)](src/index.css)
[![MCP Server](https://img.shields.io/badge/MCP-19_tools_%7C_3_prompts-0A0A0A.svg)](mcp/)
[![CI](https://github.com/SubhransuNayak007/flawik-ui/actions/workflows/ci.yml/badge.svg)](https://github.com/SubhransuNayak007/flawik-ui/actions/workflows/ci.yml)

[Workspaces](#workspaces) · [Liquid Glass](#featured-real-webgl2-liquid-glass) · [DESIGN.md Studio](#featured-designmd-studio) · [Icons](#icons-explorer) · [CLI](#cli-usage) · [MCP Server](#mcp-server-for-ai-agents) · [Architecture](#architecture) · [Contributing](CONTRIBUTING.md)

<br />

<img src="docs/assets/preview-landing.png" alt="Flawik landing showcase featuring live interactive UI controls and workspace index" width="100%" />

</div>

---

## Why Flawik

Flawik is a monochrome-first UI platform built on **React 19**, **Vite 7**, **Tailwind CSS v4**, **Framer Motion**, **Three.js**, and **WebGL2**. Everything runs with pure neutral surfaces (`R = G = B`) and a single blue accent (`#007AFF` on light, `#4DA3FF` on dark, `#0071EB` fill under white text).

- **Zero lock-in** — copy clean, standalone JSX/TSX/CSS source or install via the bundled CLI.
- **Physics & optics, not fake blur** — vendored real WebGL2 ray-bent Liquid Glass alongside Framer Motion, Canvas 2D, and Three.js components.
- **AI-agent native** — every component ships with a build-from-scratch recipe, every brand system exports an agent-ready prompt and `DESIGN.md`, and the bundled MCP server exposes all four catalogs directly to coding agents.
- **Enforced craft** — automated monochrome checks, SVG sanitization, registry integrity tests, ESLint, and GitHub Actions CI run on every change.

---

## Catalog at a Glance

All numbers below are auto-generated directly from [`src/lib/catalogStats.js`](src/lib/catalogStats.js) and the sharded manifests under `public/`.

| Catalog | Count | Scope | Route |
| --- | ---: | --- | --- |
| **Animated React Components** | **2,100** | 12 categories · Framer Motion, Canvas 2D, Three.js, WebGL2 | [`/components`](src/pages/ComponentsPage.jsx) |
| **Pure HTML & CSS Elements** | **3,144** | 11 categories · zero-JS sandboxed buttons, loaders, cards, forms | [`/components`](src/pages/ComponentsPage.jsx) |
| **Total Live UI Elements** | **5,244** | Interactive previews, dark/light toggle, code & AI prompt | [`/components`](src/pages/ComponentsPage.jsx) |
| **Icons** | **55,417** | 24 open-source sets · 48 styles · **1,969 animated pack icons + 10 Solar WAAPI motions** | [`/icons`](src/pages/IconsPage.jsx) |
| **Measured Brand Styles** | **409** | 14 categories · real `DESIGN.md`, WCAG matrix, sandboxes & compare | [`/styles`](src/pages/StylesPage.jsx) |

---

## Workspaces

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/assets/preview-components.png" alt="Flawik /components workspace showing live WebGL2 Liquid Glass lens and interactive cards" />
      <p><strong><code>/components</code> — UI Elements</strong><br />Browse all 2,100 animated React components and 3,144 pure HTML/CSS elements with live interactive previews, light/dark themes, copy-paste usage, CLI commands, and build-from-scratch AI prompts.</p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/assets/preview-icons.png" alt="Flawik /icons workspace displaying Solar icon set with size, stroke, and color controls" />
      <p><strong><code>/icons</code> &amp; <code>/icons/animated</code> — Icon Explorer</strong><br />Virtualized search across 55,417 icons (24 sets, 48 styles) with live size, stroke width, color controls, Shift+Click SVG copy, and multi-platform export snippets.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/assets/preview-styles-grid.png" alt="Flawik /styles catalog showing measured websites with proportional 6-color palette bars" />
      <p><strong><code>/styles</code> — Design Styles Gallery</strong><br />Refero-style catalog of 409 live-measured websites with real screenshots, proportional 6-color click-to-copy palette bars, token counts, sort controls, theme filters, and a sticky compare tray.</p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/assets/preview-styles-compare.png" alt="Flawik side-by-side comparison view comparing Stripe and Linear design systems" />
      <p><strong><code>/styles</code> — Side-by-Side Comparison</strong><br />Pin any two brands to compare website screenshots, proportional palettes, interactive token sandboxes, WCAG 2.1 contrast ratios, corner radii, and spacing scales side-by-side.</p>
    </td>
  </tr>
</table>

---

## Featured: Real WebGL2 Liquid Glass

Under [`src/components/liquid-glass/`](src/components/liquid-glass), Flawik vendors the MIT-licensed WebGL2 optical refraction engine from [`bilalgursen/liquid-glass`](https://github.com/bilalgursen/liquid-glass) ([liquidglass.onemorethink.dev](https://liquidglass.onemorethink.dev/)), paired with accessible headless primitives from `@ui-sdk/core` and `@ui-sdk/react` (Apache-2.0):

- **38 exact live WebGL2 demos** covering buttons, groups, gooey action buttons, tabs + drum-rolled counters, tab bars, cylindrical `GlassDateReel` wheels, chromatic-rim `GlassCard`, bare-mirror `GlassSlideToConfirm`, accordions, dialogs, alerts, menus, dropdowns, popovers, inputs, search, select, toasts, carousels (horizontal & vertical), switches, checkboxes, range sliders, lenses, layers, popups, and page theme sweep.
- **Automatic dual-theme rendering** adapting seamlessly between light (`#ececee` stage) and dark (`#18181c` stage) surfaces via `--glass-surface`.
- **59 total components** inside the `Liquid Glass` category when combined with complementary glass cards, docks, status chips, and shader demos.

---

## Featured: `DESIGN.md` Studio

Every one of the **409 brand entries** in [`public/styles-data/`](public/styles-data) contains real measured data — screenshots, named color roles, typography specs, corner radii, spacing scales, measured component states (including hover tokens), CSS custom properties, and full `DESIGN.md` specifications.

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/assets/preview-styles-dark.png" alt="Linear dark mode DESIGN.md detail view showing measured specimen and 6-tab inspector" />
      <p><strong>6-Tab Deep Inspector (Dark &amp; Light)</strong><br />Step through brands with <code>&larr;</code> / <code>&rarr;</code> keys (<code>2 / 409</code>) with instant adjacent-brand prefetching.</p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/assets/preview-design-md.png" alt="Structured editorial DESIGN.md reader with section jump rail and inline token pills" />
      <p><strong>Structured <code>DESIGN.md</code> Reader</strong><br />Section jump rail, inline code pills, safe external links, and instant <code>Formatted</code> / <code>Raw</code> toggle — zero <code>dangerouslySetInnerHTML</code>.</p>
    </td>
  </tr>
</table>

| Tab | What It Shows |
| --- | --- |
| **Overview** | Live interactive `BrandSpecimenSandbox` (real measured button/hover/input/toggle tokens), corner radii, spacing scale bars, and `curl -o DESIGN.md <url>` fetch command |
| **Colors & WCAG** | Calculated **WCAG 2.1 contrast matrix** (`AAA`, `AA`, `AA Large`, `Low`) for foreground/background pairs + semantically grouped swatches (`Surfaces`, `Text`, `Accents`, `Borders`, `Other`) |
| **Typography** | Editable live specimen input rendering every measured font role with size, weight, line-height, and letter-spacing metadata |
| **Components** | Live interactive preview and resolved property table (`{typography.*}`, `{rounded.*}` refs) for measured buttons, hover states, inputs, and links |
| **Export** | One-click Copy & Download for **CSS Variables**, **Tailwind v4 `@theme`**, **W3C Design Tokens JSON**, and **AI Agent Prompt** |
| **DESIGN.md** | Editorial formatted reader with jump rail + raw markdown view |

<details>
<summary><strong>Browse all 14 Design Style categories (409 brands)</strong></summary>

| Category | Brands | Category | Brands |
| --- | ---: | --- | ---: |
| Developer tools | 91 | E-commerce and brands | 17 |
| Design tools and site builders | 62 | Marketing and analytics | 17 |
| SaaS and productivity | 55 | Inspiration | 15 |
| UI and animation libraries | 47 | Agencies and studios | 6 |
| AI | 33 | Hardware and devices | 4 |
| Fintech and payments | 32 | Security and privacy | 4 |
| Media and consumer apps | 23 | Automotive | 3 |

</details>

---

## Component & Element Breakdown

<details>
<summary><strong>582 Animated React Components (12 categories)</strong></summary>

| Category | Slug | Count |
| --- | --- | ---: |
| App & Docs UI | `app-widgets` | 220 |
| Cards | `cards` | 75 |
| Liquid Glass | `liquid-glass` | 59 |
| Animated Backgrounds | `bgs` | 44 |
| UI for AI | `ai-ui` | 37 |
| Buttons | `buttons` | 37 |
| Text & Motion | `text-effects` | 34 |
| Navbars | `navbars` | 27 |
| Charts | `charts` | 24 |
| Toggles | `toggles` | 13 |
| Loaders | `loaders` | 7 |
| Search Bars | `search-bars` | 5 |

</details>

<details>
<summary><strong>3,144 Pure HTML &amp; CSS Elements (11 categories)</strong></summary>

| Category | Count | Category | Count |
| --- | ---: | --- | ---: |
| Buttons | 1,030 | Forms | 119 |
| Loaders | 668 | Patterns | 86 |
| Cards | 540 | Radio Buttons | 83 |
| Toggle Switches | 223 | Tooltips | 42 |
| Inputs | 183 | Notifications | 21 |
| Checkboxes | 149 | | |

</details>

---

## Icons Explorer

Virtualized search over **55,417 icons** across **24 sets** and **48 styles**, including **1,969 animated pack icons + 10 Solar WAAPI motions** (`1,979` total animated entries, `1,492` unique icon names). Every icon preview lets you adjust size, stroke width, and color live and copy sanitized SVG or platform-ready code.

<details>
<summary><strong>View all 24 icon sets, styles, animated counts, and licenses</strong></summary>

| Icon Set | Total | Styles | Animated | License |
| --- | ---: | ---: | ---: | --- |
| Solar | 10,157 | 7 | 10 | CC-BY-4.0 |
| Phosphor Icons | 9,072 | 6 | 0 | MIT |
| Tabler Icons | 7,096 | 2 | 0 | MIT |
| Hugeicons | 6,143 | 1 | 0 | MIT |
| Simple Icons | 3,480 | 1 | 0 | CC0-1.0 |
| Lucide | 2,215 | 1 | 0 | ISC |
| Bootstrap Icons | 2,078 | 1 | 0 | MIT |
| Vadivam | 2,070 | 1 | 0 | MIT |
| Iconoir | 1,671 | 2 | 0 | MIT |
| Ionicons | 1,357 | 3 | 0 | MIT |
| Heroicons | 1,288 | 4 | 0 | MIT |
| SVGL Brands | 1,144 | 1 | 0 | MIT |
| Pixelarticons | 1,036 | 3 | 0 | MIT |
| withicons Sticker | 1,000 | 1 | 0 | MIT |
| AnimateIcons Lucide | 999 | 1 | 999 | See [`LICENSE-ICONS.md`](LICENSE-ICONS.md) |
| GitHub Octicons | 784 | 2 | 0 | MIT |
| Majesticons | 760 | 2 | 0 | MIT |
| Flag Icons | 534 | 2 | 0 | MIT |
| AnimateIcons Huge | 501 | 1 | 501 | See [`LICENSE-ICONS.md`](LICENSE-ICONS.md) |
| Eva Icons | 490 | 2 | 0 | MIT |
| Lucide Animated | 469 | 1 | 469 | See [`LICENSE-ICONS.md`](LICENSE-ICONS.md) |
| Akar Icons | 454 | 1 | 0 | MIT |
| Radix Icons | 332 | 1 | 0 | MIT |
| Feather | 287 | 1 | 0 | MIT |

</details>

---

## Quick Start

**Requirements:** Node.js `>=18` (`>=20.3` for the bundled MCP server).

```bash
git clone https://github.com/SubhransuNayak007/flawik-ui.git
cd flawik-ui
npm install --legacy-peer-deps
npm run dev
```

> `--legacy-peer-deps` is recommended because `@ui-sdk/react` ships peer ranges against earlier beta React declarations.

### NPM Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite 7 development server |
| `npm run build` | Generate `catalogStats.js` + per-style icon previews, then build `dist/` |
| `npm run preview` | Serve the production `dist/` build locally |
| `npm run lint` | Run ESLint across `src/`, `cli/`, and `scripts/` |
| `npm run registry` | Regenerate `registry/*.json` from `src/components/docsRegistry.js` |
| `npm run icons` | Rebuild `public/icons-data/` shards from `icons-d2/` |
| `npm run styles` | Rebuild `public/styles-data/` manifests and brand JSON files |
| `npm run check:colour` | Enforce pure greyscale chrome + single blue accent (`AGENTS.md`) |
| `npm run test:security` | Verify registry manifests, SVG safety, and icon shard integrity |
| `npm run sanitize:icons` | Run SVG sanitizer across icon packs |
| `npm run share-images` | Generate Open Graph share previews |
| `npm run clips` / `clips:upload` | Record and upload component preview clips to Cloudflare R2 |
| `npm run mcp:build` / `mcp:test` | Build data + TypeScript MCP server in `mcp/` and run smoke tests |

---

## CLI Usage

The bundled [`flawik` CLI](cli/) (`v0.1.1`) copies component source files, sibling stylesheets, and dependency instructions directly into your repository:

```bash
# Add a single component
npx flawik add glass-date-reel

# Add multiple components at once
npx flawik add segmented-control liquid-todo growth-chart

# Add the entire catalog
npx flawik add --all
```

Works with `pnpm dlx flawik add <slug>`, `bunx flawik add <slug>`, and `yarn dlx flawik add <slug>`.

---

## MCP Server for AI Agents

Flawik includes a unified **Model Context Protocol (MCP) server** in [`mcp/`](mcp/) covering React components, HTML/CSS elements, `DESIGN.md` style guides, and icons.

### Build & Smoke Test

```bash
npm run mcp:build
npm run mcp:test
```

### Run (stdio or HTTP)

```bash
npm --prefix mcp start        # stdio transport (for editors & agents)
npm --prefix mcp run start:http
```

### Exposed MCP Tools & Prompts

| Tool / Prompt | Catalog | Description |
| --- | --- | --- |
| `flawik_overview` | All | Live counts and category summary across all four catalogs |
| `flawik_list_components` | React UI | List/filter React components by category with pagination |
| `flawik_search_components` | React UI | Keyword search over all React components |
| `flawik_get_component` | React UI | Full docs, props, usage, build-from-scratch prompt, and source code |
| `flawik_list_element_categories` | HTML/CSS | List all 11 pure HTML/CSS element categories |
| `flawik_search_elements` | HTML/CSS | Keyword/category search across 3,144 HTML/CSS elements |
| `flawik_get_element` | HTML/CSS | Fetch standalone HTML + CSS markup for an element |
| `flawik_list_style_categories` | Styles | List all 14 `DESIGN.md` brand style categories |
| `flawik_search_styles` | Styles | Search 409 brands by name, host, font, theme, or category |
| `flawik_get_style` | Styles | Retrieve measured tokens, CSS variables, and raw `DESIGN.md` |
| `flawik_list_icon_sets` | Icons | List all 24 icon sets, styles, and licenses |
| `flawik_search_icons` | Icons | Search 55,417 icons (with `animated_only` filter) |
| `flawik_get_icon` | Icons | Fetch sanitized SVG + platform snippets with consistent `strokeWidth` |
| `flawik_list_icon_animations` | Icons | Browse animated icon motions across supported packs |
| `flawik_build_component` | Prompt | Guided workflow to inspect and build a Flawik component cleanly |
| `flawik_apply_style` | Prompt | Guided workflow to apply a brand's `DESIGN.md` tokens to a UI |
| `flawik_pick_icon` | Prompt | Guided workflow to select consistent icons with license preservation |

---

## Architecture

```text
flawik-ui/
├── src/
│   ├── pages/                    Routed pages (Landing, Components, Icons, Styles, Attributions)
│   ├── components/
│   │   ├── liquid-glass/         Vendored MIT WebGL2 engine, controls & 38 exact live demos
│   │   ├── ui/                   582 animated React components + one *Showcase.jsx each
│   │   ├── ui/backgrounds/       Canvas 2D & WebGL shader backgrounds
│   │   ├── dashboard/            /components shell, sidebar, search & inspector
│   │   ├── icons/                /icons virtualized grid, live tuner & SVG sanitizer
│   │   ├── styles/               DESIGN.md gallery, WCAG matrix, sandboxes, compare & reader
│   │   ├── landing/              Hero showcase, LiveElementsPlayground, AgentDemo & DitherFooter
│   │   ├── docsRegistry.js       Source of truth: categories, slugs & lazy imports
│   │   ├── componentDocs.js      Per-component hints, touch hints, descriptions & props
│   │   ├── componentRecipes.js   Build-from-scratch AI implementation recipes
│   │   └── componentUsage.js     Copy-paste JSX/TSX usage snippets
│   ├── lib/                      Generated catalogStats.js, siteTheme & pageMeta helpers
│   └── styles/                   Global tokens, home theme & scoped landing CSS
├── public/
│   ├── icons-data/               Sharded JSON packs (55,417 icons · 24 sets · 48 styles)
│   ├── elements-data/            Sharded HTML/CSS elements (3,144 elements · 11 categories)
│   ├── styles-data/              409 measured DESIGN.md brand guides & tokens
│   └── logos/                    Flawik marks & favicons
├── registry/                     Generated per-component JSON manifests for the CLI
├── cli/                          Bundled flawik CLI package (v0.1.1)
├── mcp/                          Bundled TypeScript MCP server (stdio & HTTP)
├── icons-d2/                     Vendored multi-platform icon tooling
├── scripts/                      Registry, monochrome, security, perf, style & icon generators
├── docs/assets/                  Real build screenshots used in this README
├── api/clip.js                   Optional Vercel serverless route for R2 preview clips
└── .github/                      CI workflow, PR template & structured Issue Forms
```

---

## Design System & Quality Gates

Every pull request is validated locally and in GitHub Actions (`.github/workflows/ci.yml`):

1. **Typography** — `SF Pro` (`Regular` for body copy, `Semibold` for headings, nav, labels, and buttons).
2. **Monochrome + One Blue** — pure neutral greyscale chrome (`R = G = B`) plus a single blue accent (`#007AFF` light, `#4DA3FF` dark, `#0071EB` fill under white text), strictly enforced by `npm run check:colour`.
3. **Security & Sanitization** — zero unsafe HTML injection in `DESIGN.md` rendering, SVG sanitization before DOM rendering, and full manifest validation via `npm run test:security`.
4. **Accessibility & Motion** — instant `:focus-visible` outlines, semantic ARIA roles/labels, keyboard navigation (`←` / `→` in `/styles`), and `prefers-reduced-motion` support.
5. **CI Pipeline** — on every push to `main` and every pull request, GitHub Actions runs:
   - `npm ci --legacy-peer-deps`
   - `npm run registry`
   - `npm run check:colour`
   - `npm run test:security`
   - `npm run build`

Full engineering and design rules live in [`AGENTS.md`](AGENTS.md).

---

## Deployment

- **Vercel** — configured via [`vercel.json`](vercel.json) with SPA rewrites, immutable asset caching, and optional Cloudflare R2 clip serving through [`api/clip.js`](api/clip.js) (see [`.env.example`](.env.example)).
- **Cloudflare Workers** — static SPA deployment via [`wrangler.jsonc`](wrangler.jsonc):
  ```bash
  npm run build && npx wrangler deploy
  ```
- **Fallback behavior** — live interactive React/WebGL2 components render automatically when preview clips are not configured.

---

## Contributing, Security & Community

- Read [`CONTRIBUTING.md`](CONTRIBUTING.md) for local setup, PR checklist, and conventions.
- Review our [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md).
- Report vulnerabilities privately following [`SECURITY.md`](SECURITY.md).
- Track release highlights in [`CHANGELOG.md`](CHANGELOG.md).

---

## License & Attributions

| Asset | License | Reference |
| --- | --- | --- |
| **Flawik source code** | MIT | [`LICENSE`](LICENSE) |
| **WebGL2 Liquid Glass engine** | MIT | [`bilalgursen/liquid-glass`](https://github.com/bilalgursen/liquid-glass) |
| **Headless UI primitives** | Apache-2.0 | `@ui-sdk/core` & `@ui-sdk/react` |
| **Icons (55,417 across 24 sets)** | MIT, ISC, CC0-1.0, CC-BY-4.0 (Solar) | [`LICENSE-ICONS.md`](LICENSE-ICONS.md) |
| **Measured `DESIGN.md` styles (409 brands)** | CC BY 4.0 | [Sitepeel](https://sitepeel.dev) / [`Josephbadigar/design-md`](https://github.com/Josephbadigar/design-md) |
| **All third-party notices** | Various OSI/CC | [`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md) & `/attributions` |

<div align="center">

<sub>Built with care by Flawik · Pure neutral chrome, one blue accent, zero lock-in.</sub>

</div>
