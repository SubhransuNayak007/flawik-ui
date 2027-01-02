# Flawik MCP Server (`flawik-mcp-server`)

Unified [Model Context Protocol](https://modelcontextprotocol.io) server (TypeScript SDK **v2**, `@modelcontextprotocol/server` + `zod/v4`) exposing **everything in Flawik**:

- **React UI Components (2,100)** — metadata, props, usage snippets, build-from-scratch AI prompts, dependency lists, and source code across 12 categories (from `registry/`, `docsRegistry.js`, `componentDocs.js`, `componentRecipes.js`, `componentPrompts.js`, `componentUsage.js`).
- **Community HTML/CSS Elements (3,144)** — standalone HTML + CSS widgets across 11 categories (buttons, loaders, cards, toggles, inputs, checkboxes, forms, patterns, radios, tooltips, notifications).
- **Design Styles & `DESIGN.md` (409 brands)** — measured colors, typography, spacing, radii, component tokens, `:root` CSS variables, and raw `DESIGN.md` guides across 14 categories (CC BY 4.0, credit: Sitepeel / `sitepeel.dev`).
- **Icons (55,417)** — 24 sets / 48 styles, with concept-expanded ranked search (`email` finds `letter`, `mail`, `inbox`), multi-platform code generation (11 platforms), and 1,969 animated pack icons + 10 Solar WAAPI motions (`469` Lucide Animated + `999` AnimateIcons Lucide + `501` AnimateIcons Huge + `10` Solar WAAPI = `1,492` unique animated names).

All data is read locally with mtime-based auto-reload caching — **no network, no account, fast cold start**. Edits to `public/*-data/` reload automatically on the next tool call; rebuild `mcp/data/components.json` after editing React components with `npm run mcp:build`.

## Build & Verify

From the repo root (`d:\ui`):

```bash
npm run mcp:build
npm run mcp:test
```

Or inside `mcp/`:

```bash
npm install
npm run build
npm run smoke
```

## Connect an MCP Client

### Claude Code

```bash
claude mcp add flawik -- node d:/ui/mcp/dist/index.js
```

### Cursor / Claude Desktop / Windsurf

```json
{
  "mcpServers": {
    "flawik": {
      "command": "node",
      "args": ["d:/ui/mcp/dist/index.js"]
    }
  }
}
```

### Optional: Streamable HTTP (stateless, localhost only)

```bash
TRANSPORT=http PORT=3100 node d:/ui/mcp/dist/index.js
```

Connect at `http://127.0.0.1:3100/mcp` (DNS rebinding Host/Origin checks enabled by default). Set `ALLOWED_HOSTS` when binding beyond localhost.

## Tools

| Tool | Description |
| --- | --- |
| `flawik_overview` | Exact counts & summaries across components, HTML/CSS elements, icons, and animations. |
| `flawik_list_components` | Paginated browse of React UI components with optional `category` filter. |
| `flawik_search_components` | Ranked search across component title, slug, category, docs, props, and dependencies. |
| `flawik_get_component` | Full docs, interaction, props, usage, build-from-scratch prompt, deps, and source files (`source_file` fetches any single large file). |
| `flawik_list_element_categories` | All 11 HTML/CSS element categories with counts. |
| `flawik_search_elements` | Ranked search across 3,144+ HTML/CSS elements with category filter and pagination. |
| `flawik_get_element` | Full standalone HTML, CSS, author, tags, and license for one element. |
| `flawik_list_style_categories` | All 14 design style categories with exact counts and CC BY 4.0 credit info. |
| `flawik_search_styles` | Search 409 brand design systems (Stripe, Linear, Vercel, etc.) by name, host, font, category, or theme. |
| `flawik_get_style` | Fetch tokens, `:root` CSS variables, and raw `DESIGN.md` for one brand (`section`: `all`, `design_md`, `css_vars`, `tokens`). |
| `flawik_list_icon_sets` | All 24 icon sets (48 styles), stroke defaults, multicolor flags, and license credits. |
| `flawik_search_icons` | Concept-expanded ranked search across 55,417+ icons, grouped by shape. |
| `flawik_get_icon` | SVG + ready-to-paste code for `svg`, `react`, `react-native`, `vue`, `svelte`, `angular`, `astro`, `swift`, `flutter`, `android`, `html-sprite`, plus license credit. |
| `flawik_list_icon_animations` | All 10 WAAPI micro-animations for Solar Linear icons + `playMotion`/`bakeMotion` usage. |
| `flawik_list_mobile_patterns` | List interactive iOS, Android, React Native, and Flutter mobile web-twin patterns. |
| `flawik_get_mobile_pattern` | Fetch a mobile pattern with native excerpts, tags, and license provenance. |
| `flawik_get_mobile_tokens` | Retrieve W3C DTCG mobile design token sets. |
| `flawik_search_mobile_guides` | Search 200 mobile app DESIGN.md guides across iOS, Android, and Expo. |
| `flawik_get_mobile_guide` | Fetch a mobile guide overview, SwiftUI, Android, or Expo markdown spec. |

## Resources & Prompts

- `flawik://overview` — catalog summary JSON
- `flawik://components/{slug}` — component JSON
- `flawik://elements/{slug}` — HTML/CSS element JSON
- `flawik://styles/{host}` — brand design system JSON
- `flawik://styles/{host}/DESIGN.md` — raw `DESIGN.md` markdown
- `flawik://icons/{set}/{name}` — icon SVG & credit JSON
- `flawik_build_component` — prompt with slug autocomplete
- `flawik_apply_style` — prompt with brand host autocomplete
- `flawik_pick_icon` — prompt enforcing consistent stroke widths and license credits
