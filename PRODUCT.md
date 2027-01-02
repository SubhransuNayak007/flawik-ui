# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- **Primary users:** Design engineers, frontend developers, and indie founders building React, pure HTML/CSS, and AI-assisted interfaces who want high-craft interactive primitives they own completely instead of locked UI wrapper packages.
- **Secondary users:** AI coding agents consuming Flawik's build-from-scratch recipes, `DESIGN.md` specifications, and MCP server tools.

## Product Purpose
Flawik is an open-source, copy-paste UI foundry combining animated React components (including real WebGL2 optical Liquid Glass), pure zero-JS HTML/CSS elements, a virtualized multi-set icon explorer, and measured `DESIGN.md` brand systems in one monochrome-first workspace. Success means a developer or agent can discover an element, verify it interactively in light and dark mode, copy clean source or install via CLI, and own the code with zero lock-in.

## Positioning
Unlike component registries that lock consumers behind themed npm wrappers or generic Tailwind kits, Flawik pairs **real WebGL2 ray-bent optical Liquid Glass**, **pure monochrome-plus-one-blue discipline** (enforced in CI), **four unified catalogs** (React, HTML/CSS, Icons, measured `DESIGN.md` styles), and **AI-agent-native build-from-scratch recipes + MCP tooling**.

## Operating Context
- Web application built on React 19, Vite 7, Tailwind CSS v4, Framer Motion 12, Three.js, and WebGL2, deployed on Vercel / Cloudflare Workers.
- Accompanied by the bundled `flawik` CLI (`npx flawik add <slug>`) and TypeScript MCP server (`mcp/`, 14 tools and 3 prompts over stdio or HTTP).
- Live routes: `/` (Landing), `/components` (UI Elements), `/icons` & `/icons/animated` (Icon Explorer), `/styles` (`DESIGN.md` Studio + Compare), `/mobile`, and `/attributions`.

## Capabilities and Constraints
- **Live catalog counts** (auto-generated in `src/lib/catalogStats.js`; single source of truth):
  - `2,100` animated React components across `12` categories (`app-widgets`: 963, `bgs`: 260, `cards`: 222, `text-effects`: 170, `buttons`: 92, `navbars`: 89, `liquid-glass`: 87, `charts`: 61, `ai-ui`: 54, `toggles`: 50, `loaders`: 26, `search-bars`: 26)
  - `3,144` pure HTML & CSS elements across `11` categories (`5,244` total live UI elements)
  - `55,417` icons across `24` open-source sets and `48` styles (`1,969` animated pack icons + `10` Solar WAAPI motions; `1,492` unique animated names)
  - `409` measured brand `DESIGN.md` systems across `14` categories
- **Release status:** Verify `flawik` (CLI) and `flawik-mcp-server` (MCP) npm registry publication before publishing external install links (`npm view` returned 404 on 2027-01-02).
- **Technical constraints:** Strict monochrome chrome check (`npm run check:colour`), SVG sanitization and registry integrity (`npm run test:security`), zero `dangerouslySetInnerHTML` for `DESIGN.md` rendering, and MIT license for Flawik source (with third-party icon/data attributions preserved in `LICENSE-ICONS.md` and `THIRD-PARTY-NOTICES.md`).

## Brand Commitments
- **Name & wordmark:** `Flawik` (plain text wordmark in UI chrome; butterfly mark in `public/logos/flawik-mark.svg` reserved for favicon/splash/logo marks).
- **Typeface:** `SF Pro` (`Regular` 400 body, `Semibold` 600 headings/labels/buttons), `Geist Mono` for code/CLI.
- **Demo copy convention (per `AGENTS.md`):** Component sample text stays focused on the library or cats — no office, travel, or finance filler.
- **Assets:** `public/logos/` (11 SVG/PNG logo & icon marks), `docs/assets/` (7 live workspace screenshots), `public/clips/bento/` (9 looping MP4 component clips).

## Evidence on Hand
- Live codebase and runnable Vite dev server (`npm run dev`).
- Verified catalog manifest stats in `src/lib/catalogStats.js`.
- Verified workspace screenshots in `docs/assets/preview-*.png` and looping MP4 clips in `public/clips/bento/*.mp4`.
- Automated CI checks in `.github/workflows/ci.yml` (`registry`, `check:colour`, `test:security`, `build`).
- **Absences (do not fabricate):** No customer testimonials, user counts, download metrics, revenue figures, or external press logos are committed in the repository.

## Product Principles
1. **Source ownership over abstraction** — every component exports plain, standalone source files and build-from-scratch prompts.
2. **Restrained chrome so the work speaks** — monochrome pure-neutral interface shell with one blue accent carrying semantic meaning.
3. **Physics and optics over decorative tricks** — real WebGL2 refraction, damped springs, and optical sizing rather than fake blur or gimmicks.
4. **Honest, verified data** — catalog metrics always derive directly from manifests and `catalogStats.js`.

## Accessibility & Inclusion
- Instant `:focus-visible` outlines, semantic ARIA roles/labels, keyboard navigation (`←`/`→` across `/styles` brands), and `prefers-reduced-motion: reduce` support across CSS animations and transitions.
- `#0071EB` fill used specifically under white text to clear WCAG 4.5:1 contrast.
