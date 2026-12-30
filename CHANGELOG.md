# Changelog

All notable changes to Flawik are documented in this file.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added
- **Exact WebGL2 Liquid Glass UI**: Vendored the verbatim MIT WebGL2 optical refraction engine, canvas controls, and 38 interactive demos from `bilalgursen/liquid-glass` (`liquidglass.onemorethink.dev`) under `src/components/liquid-glass/`, powered by `@ui-sdk/core` and `@ui-sdk/react` (Apache-2.0).
- **Landing Page `LiveElementsPlayground`**: Added an interactive, lazy-mounted showcase inspired by `liquidglass.onemorethink.dev/docs/date-reel` featuring `Liquid Glass` (Date Reel, Action Button, Tabs & Counter, Live Card, Controls & Slide), `Motion & Charts`, and `UI for AI` rooms in both light and dark modes.
- **Expanded React Catalog (`582` components)**: Brought `motion-primitives` (`33/33`), `magicui` (`79/79`), and `cosscom/ui` (`54/54`) to 100% coverage and expanded `kokonutui`, `cult-ui`, `animata`, `smoothui`, and `21st` standalone UI widgets.
- **Refero-Style `/styles` Workspace**: Integrated 409 measured `DESIGN.md` brand style guides with live color, typography, radius, and spacing tokens plus CSS variable exports.
- **Repository Standards & CI**: Added GitHub Actions CI (`.github/workflows/ci.yml`), issue templates, PR template, `SECURITY.md`, `CODE_OF_CONDUCT.md`, and complete third-party license notices.

### Changed
- Updated `README.md`, `CONTRIBUTING.md`, `THIRD-PARTY-NOTICES.md`, and `/attributions` with accurate catalog counts (`582` React components, `3,144` HTML/CSS elements, `55,417` icons including `1,969` animated icons, `409` design styles) and explicit MIT / Apache-2.0 / CC BY 4.0 credits.
- Fixed `.flw-home .box-content` sizing so WebGL2 `GlassActionButton` labels never clip on the landing page.
- Improved `GlassCardDemo` responsive breakpoint (`@min-[520px]`) and `GlassSurfaceProvider` legibility across all three material modes.
- Neutralized tinted drop-shadow hexes inside `src/components/ui/GlassStatus.css` to pure neutral black-alpha values.
- Restored `AtomicStickerPeel` implementation matching its registered showcase entry.
