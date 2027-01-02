---
name: Flawik
description: Monochrome-first open-source UI element foundry, WebGL2 liquid glass engine, icon explorer, and DESIGN.md studio.
colors:
  neutral-1000: "#000000"
  neutral-950: "#0A0A0A"
  neutral-900: "#171717"
  neutral-800: "#262626"
  neutral-700: "#404040"
  neutral-600: "#525252"
  neutral-500: "#737373"
  neutral-400: "#A3A3A3"
  neutral-300: "#D4D4D4"
  neutral-200: "#E5E5E5"
  neutral-100: "#F5F5F5"
  neutral-50: "#FAFAFA"
  neutral-0: "#FFFFFF"
  dark-surface: "#121212"
  dark-elevated: "#1A1A1A"
  dark-border-strong: "#3A3A3A"
  stage-light: "#EAEAEA"
  stage-dark: "#181818"
  component-accent-light: "#007AFF"
  component-accent-dark: "#4DA3FF"
  component-accent-fill: "#0071EB"
  obsidian-bg: "#07080a"
  obsidian-card: "#0e1014"
  obsidian-raised: "#14171d"
  pearl-bg: "#f4f7fc"
typography:
  display:
    fontFamily: "'SF Pro', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "'SF Pro', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "2.125rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "'SF Pro', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body:
    fontFamily: "'SF Pro', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: "0em"
  label:
    fontFamily: "'SF Pro', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "-0.01em"
  mono:
    fontFamily: "'Geist Mono', monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  xs: "4px"
  sm: "6px"
  md: "8px"
  lg: "10px"
  xl: "14px"
  2xl: "16px"
  3xl: "24px"
  pill: "999px"
spacing:
  shell-pad: "16px"
  shell-max: "944px"
  section-gap: "64px"
  rhythm: "clamp(56px, 7vw, 108px)"
components:
  button-primary:
    backgroundColor: "{colors.component-accent-fill}"
    textColor: "{colors.neutral-0}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "44px"
  button-ink:
    backgroundColor: "{colors.neutral-950}"
    textColor: "{colors.neutral-0}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  button-ghost:
    backgroundColor: "{colors.neutral-0}"
    textColor: "{colors.neutral-950}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  nav-pill:
    backgroundColor: "{colors.obsidian-card}"
    textColor: "{colors.neutral-0}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: "54px"
  card-obsidian:
    backgroundColor: "{colors.obsidian-card}"
    textColor: "{colors.neutral-50}"
    rounded: "{rounded.2xl}"
    padding: "20px"
  chip-active:
    backgroundColor: "{colors.component-accent-fill}"
    textColor: "{colors.neutral-0}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "6px 14px"
---

# Design System: Flawik

## Overview
**Creative North Star: "The Optical Instrument Room"**

Flawik keeps its workspace shell monochrome and disciplined so interactive components, optical WebGL2 liquid glass, icons, and measured brand specimens carry all visual weight. Every surface sits on an exact neutral ramp (`R = G = B` inside the docs shell and workspaces), interrupted only by a single functional blue (`#007AFF` light, `#4DA3FF` dark, `#0071EB` fill under white text) that signals active state, focus, progress, or primary action.

The public landing page (`src/styles/flawik-home.css`, `.flw-home`) extends the same restraint into an obsidian spotlight showcase (`#07080a` / `#0e1014` dark, `#f4f7fc` pearl light) with liquid-glass motion curves, pointer-tilting marks, and a Bayer-dithered valley footer. An older light-locked `.rw-gallery` token scope remains allowlisted in `src/styles/gallery.css`.

**Key Characteristics:**
- Pure neutral chrome (`R = G = B`) across `/components`, `/icons`, and `/styles` enforced by `npm run check:colour`.
- One blue accent for semantic meaning only — never decorative secondary hues inside UI widgets.
- SF Pro Regular as site default and SF Pro Semibold strictly for headings, labels, buttons, and emphasis.
- Optical physics and crisp hairlines instead of heavy drop shadows or tinted halos.

## Colors
Flawik uses monochrome neutral steps paired with a single calibrated blue accent, plus documented tinted obsidian/pearl neutrals scoped strictly to the landing page.

### Primary
- **System Signal Blue** (`#007AFF`): Active state, focus ring, slider fill, progress, and selected indicator on light surfaces.
- **Dark Signal Blue** (`#4DA3FF`): Dark-mode equivalent of the same functional blue accent.
- **Contrast Blue Fill** (`#0071EB`): Deeper blue fill used behind `#FFFFFF` labels so buttons and badges clear WCAG 4.5:1 in both themes.

### Neutral
- **App Chrome Ramp (Light → Dark)**: `#FFFFFF` (`--neutral-0`, page/card), `#FAFAFA` (`--neutral-50`, elevated/shell), `#F5F5F5` (`--neutral-100`, sunken track), `#EAEAEA` (`--stage-bg`, glass showcase stage), `#E5E5E5` (`--neutral-200`, hairline border), `#D4D4D4` (`--neutral-300`, interactive border), `#A3A3A3` (`--neutral-400`, dark secondary text), `#737373` (`--neutral-500`, subtle/placeholder), `#525252` (`--neutral-600`, light secondary text), `#404040` (`--neutral-700`, strong secondary), `#262626` (`--neutral-800`, dark border), `#171717` (`--neutral-900`), `#0A0A0A` (`--neutral-950`, primary ink on light / dark ground), `#000000` (`--neutral-1000`, maximum contrast ink / dark sunken).
- **Dark Workspace Steps**: `#121212` (`--surface`), `#1A1A1A` (`--elevated`), `#181818` (`--stage-bg`), `#3A3A3A` (`--border-strong`).
- **Landing Showcase Scope (`.flw-home`)**: `#07080a` (`--fh-bg` obsidian ground), `#0e1014` (`--fh-card`), `#14171d` (`--fh-raised`), `#f4f7fc` (light pearl ground).

### Named Rules
**The Monochrome Chrome Rule.** Every hex, `rgb()`, `hsl()`, or shader `vec3` outside `scripts/check-monochrome.mjs`'s allowlist keeps equal RGB channels (`R = G = B`) except the single blue accent (`hue 202–222`).

**The One-Blue Rule.** Blue marks one active thing per widget — active state, primary action, progress, focus ring, or one chart series — never decorative backgrounds or multi-hue status pills.

**The Scoped Landing Exception Rule.** Obsidian (`#07080a`) and pearl (`#f4f7fc`) landing tokens live strictly inside `.flw-home` and never leak into `/components`, `/icons`, or `/styles`.

## Typography
**Display / Body / Label:** `'SF Pro', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif` — clean geometric-humanist neutrality with crisp optical tracking. **Mono:** `'Geist Mono', monospace` for code, CLI commands, and inline tokens. *(Note: SF Pro resolves natively on Apple platforms and falls back cleanly on Windows/Linux without mixing in Inter or Geist sans. `Outfit` 900 is loaded asynchronously solely for the legacy `.rw-gallery` footer mark.)*

### Hierarchy
- **Display** (600, `clamp(30px, 4.4vw, 44px)`, line-height `1.08`, tracking `-0.025em`): Landing hero headline.
- **Headline** (600, `28px` → `34px` at `>= 640px`, line-height `1.2`, tracking `-0.02em`, `text-wrap: balance`): Reading-view and workspace page `h1`.
- **Title** (600, `19px`, line-height `1.3`, tracking `-0.01em`): Section headings trailing into a 1px hairline (`::after`) inside `.rw-read`.
- **Body** (400, `16px`, line-height `1.7–1.75`): Default prose and UI copy across the entire site.
- **Label** (600, `13.5–14.5px`, line-height `1.35`, tracking `-0.01em`): Nav items, buttons, badges, and tab controls.
- **Mono** (400/500, `14px`, line-height `1.6`): CLI snippets, code cards, inline token references, and `tabular-nums` counters.

## Layout
- Root shell enforces `overflow-x: clip` on both `html` and `body`.
- Landing content container (`.flw-home-shell`) caps cleanly at `944px` centered with `16px` mobile padding expanding on wider screens.
- Section spacing rhythm scales smoothly via `--g-rhythm: clamp(56px, 7vw, 108px)` on the landing page and `64px` top margin for `.rw-read h2` dividers.
- Workspaces (`/components`, `/icons`, `/styles`) pair a persistent left rail sidebar with a fluid content canvas, light/dark toggle, and responsive single-column mobile collapse below `768px`.

## Elevation & Depth
Flawik layers neutral surfaces with crisp 1px hairlines and soft low-alpha black shadows — never colored halos.

**Shadow Vocabulary:**
- `--shadow-sm`: `0 1px 3px rgba(0,0,0,0.04), 0 2px 8px rgba(0,0,0,0.03)` — subtle resting lifts.
- `--shadow-md`: `0 4px 16px rgba(0,0,0,0.06), 0 2px 6px rgba(0,0,0,0.04)` — active cards and popovers.
- `--shadow-lg`: `0 10px 40px rgba(0,0,0,0.08), 0 4px 14px rgba(0,0,0,0.05)` — floating toolbars and drawers.
- `--shadow-xl`: `0 20px 60px rgba(0,0,0,0.1), 0 8px 24px rgba(0,0,0,0.06)` — modal overlays.
- `--fh-bevel` (dark `.flw-home`): `0 0 0 1px rgba(0,0,0,0.22), inset 0 1px 0 rgba(255,255,255,0.05), inset 0 0 0 1px rgba(253,253,255,0.035)` — machined inner top edge on dark cards.

**The Low-Alpha Ink Shadow Rule.** All UI elevation uses black or white at low alpha; tinted glows belong exclusively to components whose subject is color or optical refraction.

## Shapes
- Pill geometry (`999px`) defines primary CTAs, sticky glass navigation capsules, active tabs, and status chips.
- Nested container corners step down smoothly: outer hero/sheet frames (`24px`), cards and panels (`16px`–`18px`), inputs and nested tiles (`10px`–`14px`), inline code/chips (`4px`–`8px`).
- All dividers are `1px` hairlines using `--border` (`#E5E5E5` light, `#262626` dark) or low-alpha white on obsidian.

## Components
- **Primary Button (`button-primary`)**: Confident pill CTA in `#0071EB` fill with `#FFFFFF` Semibold label (`44px` height, `0 24px` padding), clearing WCAG 4.5:1. Instant `:focus-visible` `2px` outline in `--component-accent`.
- **Ink / Ghost Buttons (`button-ink`, `button-ghost`)**: Solid monochrome pill (`#0A0A0A` / `#FFFFFF`) or bordered surface pill (`1px solid #D4D4D4`), `48px` height, subtle `translateY(-1px)` hover lift.
- **Sticky Liquid-Glass Nav Capsule (`nav-pill`)**: `54px` height rounded pill with frosted backdrop blur, inner 1px specular rim, character-roll desktop links (`RollNavBar`), and collapsing sheet drawer on mobile (`MobileGlassNav`).
- **Obsidian Feature & Workspace Cards (`card-obsidian`)**: `16px` radius, `#0e1014` ground, machined 1px bevel highlight, housing live sidebar mockups, interactive playgrounds, and CLI runner tabs.
- **Active Chip / Tab (`chip-active`)**: Pill indicator (`999px`) carrying `--component-accent-fill` or monochrome ink depending on workspace vs. widget context.
- **Signature Component — WebGL2 Liquid Glass (`src/components/liquid-glass/`)**: 38 live optical refraction controls (`GlassButton`, `GlassDateReel`, `GlassSlideToConfirm`, `GlassCard`) adapting automatically across `--stage-bg` light (`#EAEAEA`) and dark (`#181818`).

## Do's and Don'ts
### Do:
- **Do** source every color from CSS custom properties (`--bg`, `--surface`, `--border`, `--text-primary`, `--component-accent`, `--component-accent-fill`) and run `npm run check:colour`.
- **Do** use `SF Pro` Regular (`400`) by default and Semibold (`600`) for headings, nav items, labels, and buttons.
- **Do** keep `overflow-x: clip` on `html` and `body`, instant `:focus-visible` outlines, and `prefers-reduced-motion: reduce` fallbacks on all keyframe loops.
- **Do** pull catalog numbers from `src/lib/catalogStats.js` rather than hardcoding stale README figures.

### Don't:
- **Don't** mix Inter, Geist sans, or arbitrary Google Fonts into UI chrome (only `Geist Mono` is allowed for code).
- **Don't** hardcode hex colors inside component code (Canvas/WebGL/shader contexts are the sole documented exception).
- **Don't** communicate success, warning, or error using green/amber/red chrome — use icon, label, and weight instead.
- **Don't** fabricate user metrics, testimonials, logos, or case studies.
- **Don't** introduce secondary hues, purple-to-blue gradients, or tinted glow halos inside UI widgets.
