# Flawik Mobile Design Systems Hub — Design Spec

Date: 2027-01-01
Status: Approved by owner (Option 1 + 1A license policy + 2A `/mobile` workspace)

## 1. Intent & Why

Flawik (`d:\ui`) is a React 19 + Vite + Tailwind v4 copy-paste UI library with 1,041 React components, 55,417 icons, 3,144 HTML elements, and 409 brand `DESIGN.md` styles. The owner wants Flawik to become a peak-depth mobile design systems reference covering **iOS Native (SwiftUI, UIKit & Liquid Glass)**, **Android Native (Jetpack Compose & Material 3 Expressive)**, **React Native & Expo**, **Flutter**, **Cross-Platform Design Tokens & Color Engines**, **Production Open-Source Mobile Design Systems**, **Mobile App Templates & Reference Apps**, **Figma/Penpot UI Kits**, and **Pattern Vaults, Icons & DESIGN.md Registries** (~106 curated sources).

## 2. Goals, Non-Goals & Anti-Goals

### Goals
- Complete, verified license & metadata audit across all 106 requested sources (`docs/MOBILE-SOURCES-AUDIT.md` + `docs/mobile-sources-audit.json`).
- Acquire **real upstream code excerpts, W3C DTCG design tokens, and `DESIGN.md` specs** from approved permissive open-source repositories — never fabricate upstream code or metrics.
- Build a dedicated **`/mobile` 4th workspace** alongside Elements (`/components`), Icons (`/icons`), and Styles (`/styles`), powered by lazy-loaded static JSON (`public/mobile-data/`).
- Pair key mobile patterns with **interactive React web twins** inside realistic phone frames (iOS / Android toggle, light/dark toggle) alongside **copyable native source tabs** (SwiftUI, Jetpack Compose, React Native, Flutter, CSS / W3C DTCG Tokens).
- Ship an interactive **W3C DTCG Mobile Design Token Explorer** comparing iOS HIG / Liquid Glass and Material 3 Expressive tokens (color roles, typography scales, corner radii, spacing, elevation/spring physics) with WCAG 2.1 contrast readouts and one-click export (CSS `@theme`, DTCG JSON, SwiftUI, Compose).
- Full license compliance in `THIRD-PARTY-NOTICES.md` and `src/pages/AttributionsPage.jsx`.

### Non-Goals
- Running Swift, Kotlin, or Dart compilers inside the browser.
- Scraping or redistributing commercial, proprietary, or Figma-only assets (Apple binary downloads, Mobbin, Page Flows, Refero, Untitled UI, Supernova, closed Figma files remain link-only references).
- Modifying or discarding unrelated uncommitted `Lw*` component WIP already present in the working tree.

### Anti-Goals
- Violating Flawik's monochrome chrome + single blue accent (`#007AFF` / `#4DA3FF` / `#0071EB`) or SF Pro typography rules (`npm run check:colour` must exit 0).
- Shipping bloated eager bundles (all detail payloads and interactive twins must be lazy-loaded).
- Writing fake/placeholder SwiftUI or Compose code when claiming it comes from an upstream repo — every upstream snippet records exact source repo, file path, and SPDX license.

## 3. Approved Policies & Constraints

- **License policy (1A):** Permissive OSI & open content licenses allowed for staging and code/token inclusion with attribution: `MIT`, `ISC`, `CC0-1.0`, `OFL-1.1`, `Apache-2.0`, `BSD-2-Clause`, `BSD-3-Clause`, `CC-BY-4.0`, `Unlicense`, `0BSD`. Unlicensed, proprietary, commercial, NC, or copyleft sources are cataloged as `link-only` references.
- **Typography & color:** SF Pro Regular / Semibold; monochrome chrome; `#007AFF` (light) / `#4DA3FF` (dark) / `#0071EB` (fill) single accent.
- **Sample copy:** Library- or cat-themed sample content per `AGENTS.md`.
- **Accessibility & motion:** Instant `:focus-visible`, `prefers-reduced-motion: reduce`, `overflow-x: clip`, WCAG contrast badges using Flawik's existing luminance math.

## 4. Approaches Considered

1. **Multi-platform `/mobile` 4th workspace + live React web twins (Chosen — 2A):** Dedicated route `/mobile` (plus `/mobile/:tab` and `/mobile/patterns/:slug`) matching Flawik's `public/*-data/` lazy-JSON architecture. Clean separation from React-only `/components` and web-brand `/styles`, zero bloat on existing routes.
2. **Fold into `/components` and `/styles`:** Avoids a new top-level tab, but mixes Swift/Kotlin/Dart source tabs into a React web catalog and increases registry complexity.
3. **Pure research/token vault without interactive UI:** Fast to produce, but misses live preview and copy-paste developer value.

## 5. Architecture

```
vendor-sources/
  ios/                  (staged shallow clones of approved iOS repos)
  android/              (staged shallow clones of approved Android repos)
  mobile/               (already has react-native-reusables, gluestack-ui, tamagui; add key RN/Flutter repos)
  tokens/               (design token / color engine / awesome-ios-design-md repos)
scripts/
  audit-mobile-sources.mjs      — audits all 106 sources & writes docs/MOBILE-SOURCES-AUDIT.md
  generate-mobile-data.mjs      — extracts verified source excerpts, DTCG tokens & catalog JSON -> public/mobile-data/
public/mobile-data/
  manifest.json                 — compact index of sources, patterns, token sets & counts
  patterns/<slug>.json          — full multi-platform code tabs (SwiftUI, Compose, RN, Flutter, Tokens) with exact repo/path/license provenance
  tokens/<set>.json             — W3C DTCG token sets (iOS Liquid Glass, Material 3 Expressive, Cross-Platform)
  guides/<slug>.json            — staged DESIGN.md guides (e.g. from awesome-ios-design-md)
src/
  pages/MobilePage.jsx          — lazy route wrapper for /mobile
  components/mobile/
    mobileCache.js              — promise-deduplicated LRU fetcher mirroring stylesCache.js
    MobileWorkspace.jsx         — sidebar + 4 tabs: Overview/Patterns, Design Tokens, DESIGN.md Guides, Source Vault (all 106)
    MobilePatternDetail.jsx     — interactive phone-frame React web twin + multi-platform code tabs with provenance
    MobileTokenExplorer.jsx     — iOS vs M3 Expressive token comparison, WCAG contrast check, multi-format exporter
    twins/                      — interactive React phone-frame previews (Liquid Glass Sheet & Tab Bar, M3 Expressive Toolbar/FAB/Carousel, Adaptive Dialog & Toast, Pull-to-Refresh & Reorderable List, Calendar & Metric Chart, Haptic Switch & Controls, Biometric/Auth Sheet, Chat Bubble Thread)
```

## 6. Phased Delivery Plan

- **Wave 1 (This execution):** Finish 100% license audit of all 106 sources; shallow-clone key approved permissive repos across iOS, Android, RN, Flutter, Tokens & `awesome-ios-design-md` (respecting disk speed & size); extract real upstream source snippets & DTCG token sets into `public/mobile-data/`; build the full `/mobile` workspace, 8+ interactive phone-frame React web twins, Token Explorer, `DESIGN.md` reader, and complete 106-source vault with search/filter; update routing (`App.jsx`, `WorkspaceSwitch.jsx`, `pageMeta.js`, `THIRD-PARTY-NOTICES.md`); verify `check:colour`, `lint`, and `build`.
- **Wave 2 (Follow-up):** Expand staged native repo coverage to remaining approved repos in `docs/MOBILE-SOURCES-AUDIT.md`, add deeper interactive screen templates (onboarding, feed, settings, checkout) from `nowinandroid`, `IceCubesApp`, `bluesky-social/social-app`, and `flutter-wonderous-app`, and expand automated tests + SEO prerender.
