# Flawik

A copy-paste React component library — highly interactive, physically-accurate,
Framer Motion-driven components you drop directly into your codebase. No NPM
wrapper package; you own the code.

71 animated React components across 9 categories (UI for AI, backgrounds,
buttons, toggles, charts, loaders, navbars, search bars and cards), plus 3,144
curated pure-MIT HTML & CSS elements at `/components` and 53,448 icons across
21 open-source sets (45 styles) at `/icons`.

Repo: [github.com/your-org/flawik](https://github.com/your-org/flawik) *(replace `your-org` with the production GitHub org; also set `SITE_REPO_URL` in `src/lib/pageMeta.js` to emit `codeRepository` JSON-LD)*

Originally forked from MIT-licensed [Rewamp-UI](https://github.com/palakonweb/Rewamp-UI)
by Palak aka [palakonweb](https://github.com/palakonweb).

## Getting started

Requires Node 18+.

```bash
npm install
npm run dev
```

| Script | What it does |
|---|---|
| `npm run dev` | Vite dev server |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build |
| `npm run lint` | ESLint over `src/`, `cli/` and `scripts/` |
| `npm run registry` | Regenerate `registry/*.json` from the component registry |
| `npm run icons` | Regenerate `public/icons-data/` shards from `icons-d2/` |
| `npm run check:colour` | Monochrome guard (see [AGENTS.md](AGENTS.md)) |
| `npm run clips` | Record the component clips (see [Component clips](#component-clips)) |
| `npm run clips:upload` | Upload the clips to R2 |

## Using components in your own project

Either copy a component's source straight from the `/components` browser in the
app, or use the bundled CLI:

```bash
npx flawik add soft-aurora
npx flawik add liquid-todo growth-chart
npx flawik add --all
```

Or with another package manager's dlx runner:

```bash
pnpm dlx flawik add soft-aurora
bunx flawik add soft-aurora
yarn dlx flawik add soft-aurora
```

Each component's slug is shown on its page in the component browser. The CLI
copies the implementation, any sibling stylesheet, and prints the npm packages
that component needs. It lives in [`cli/`](cli).

## Stack

- React 19 + Vite 7
- Tailwind CSS 4 — theme tokens are CSS variables in `src/index.css`, for
  light/dark support
- Framer Motion for all interaction and animation
- react-router-dom for routing
- three.js for the WebGL components

## Project structure

```
src/
  pages/              routed pages: landing, component browser
  components/
    ui/               the component library itself, plus one Showcase per component
    ui/backgrounds/   canvas and WebGL background components
    dashboard/        the /components browser shell, sidebar and archive grid
    landing/          landing page sections
    docsRegistry.js   the component registry: categories, slugs, lazy imports
    componentDocs.js  per-component props, hints and interaction notes
    componentUsage.js per-component copy-paste usage examples
  lib/                shared helpers (theme, syntax highlighting)
  styles/             page-scoped stylesheets
icons-d2/           vendored multi-platform icon codebase (Android, Swift, Flutter, MCP, animated, web targets)
public/icons-data/  generated per-set/style JSON shards served to /icons
registry/           generated per-component manifests consumed by the CLI
cli/                  the `flawik` CLI package
scripts/              registry generator and the monochrome guard
public/               fonts, logos and image assets
```

Full docs, installation notes and architecture live at `/components/documentation`
in the running app.

## Icons workspace (`/icons`)

Flawik separates **UI Elements** (`/components`) and **Icons** (`/icons`) into two
dedicated workspaces linked by a shared switcher.

The complete [icons-d2](https://github.com/godwin159/icons-d2) repository is vendored
under [`icons-d2/`](icons-d2/) (14,263 icons across Solar, Pixelarticons, withicons
Sticker, and Vadivam, including Android Vector Drawables, SwiftPM targets, Flutter
package, WAAPI animated icons, and reusable MCP primitives). Run `npm run icons` to
regenerate the sharded web JSON in `public/icons-data/`. See [LICENSE-ICONS.md](LICENSE-ICONS.md)
for Solar (CC BY 4.0) and MIT icon attribution notices.

## Deploying

The site is a single-page app plus one serverless function: build it and serve
`dist/`, with every unknown path falling back to `index.html` so the client
router can take it, and `/clips/*` answered by [`api/clip.js`](api/clip.js)
(see [Component clips](#component-clips)).

**Vercel** — [`vercel.json`](vercel.json) carries the configuration: framework
preset, `npm run build` into `dist/`, the `/clips` and SPA rewrites, and long
cache headers on hashed assets. Import the repository at
[vercel.com/new](https://vercel.com/new), then add the R2 variables from
[`.env.example`](.env.example) under **Settings → Environment Variables**
(`R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET`,
`R2_CLIPS_PREFIX`) and deploy. Without them the site still works — every card
falls back to its live component. Locally:

```bash
npx vercel        # preview deployment
npx vercel --prod # production
```

**Cloudflare Workers** — [`wrangler.jsonc`](wrangler.jsonc) serves the static
site there (`npm run build && npx wrangler deploy`). It has no equivalent of
`api/clip.js`, so on that host the cards run their live components.

### Component clips

The landing bento and the `/components` gallery play short recordings of each
component in use, instead of mounting fifty live demos. The videos are not in
git and not in the build:

```bash
npm run clips                        # film everything (installed Chrome + ffmpeg)
npm run clips -- --only bento        # just the six landing cards
npm run clips -- --slug liquid-todo  # one component, wherever it appears
npm run clips:upload                 # send clips/ to R2 (reads .env.local)
```

- [`scripts/record-clips.mjs`](scripts/record-clips.mjs) films each component on
  a dev-only stage ([`capture.html`](capture.html)) and writes MP4s and posters
  to `clips/` (gitignored), plus the list of what exists to
  [`src/components/clips/manifest.json`](src/components/clips/manifest.json),
  which *is* committed.
- [`scripts/upload-clips.mjs`](scripts/upload-clips.mjs) puts them in the R2
  bucket under `R2_CLIPS_PREFIX`, skipping files that have not changed.
- In development the Vite server serves `clips/` at `/clips`; in production
  `api/clip.js` reads them from the private bucket. It only serves keys that
  look like a clip, under the prefix, so nothing else in the bucket is
  reachable.
- A component with no clip, or whose clip fails to load, runs live.

After adding or changing a component: re-film it, upload, and commit the
manifest.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Brand, palette and typography rules are
in [AGENTS.md](AGENTS.md) and apply to every change.

## Support

The library is free and MIT licensed, and stays that way.

## License

[MIT](LICENSE)
