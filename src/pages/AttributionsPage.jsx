import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Moon, Scale, Sun } from 'lucide-react';
import { applyMeta, attributionsMeta } from '../lib/pageMeta';
import { getSiteTheme, setSiteTheme, SITE_THEME_EVENT } from '../lib/siteTheme';
import { FlawikMark } from '../components/brand/FlawikMark';
import {
  COMPONENT_COUNT,
  ICON_COUNT,
  ICON_SET_COUNT,
} from '../lib/catalogStats';
import { prefetchComponentsWorkspace, prefetchIconsWorkspace } from '../components/icons/iconCache';
import { prefetchStylesWorkspace } from '../components/styles/stylesCache';

const REPOS = [
  {
    name: 'Rewamp-UI',
    role: 'UI Elements foundation & showcase architecture',
    author: 'Palak (palakonweb)',
    license: 'MIT License',
    url: 'https://github.com/palakonweb/Rewamp-UI',
    licenseUrl: 'https://opensource.org/licenses/MIT',
    notes:
      'Flawik was cloned from and built upon the MIT-licensed Rewamp-UI React component showcase, component registry, documentation shell, and CLI structure. The original MIT copyright notice is preserved in LICENSE.',
  },
  {
    name: 'icons-d2',
    role: 'Multi-platform icon engine, animated motions & native packages',
    author: 'icons-d2 contributors (godwin159)',
    license: 'MIT License (code)',
    url: 'https://github.com/godwin159/icons-d2',
    licenseUrl: 'https://opensource.org/licenses/MIT',
    notes:
      'Flawik vendors the complete icons-d2 repository under icons-d2/ for Android Vector Drawables, SwiftPM targets, Flutter widgets, Web Animations API icon motions, Precision line refinement, and MCP primitives.',
  },
  {
    name: 'BoardUI',
    role: 'AI status, streaming log, rim loader, segmented control & OTP patterns',
    author: 'Mertcan Dundar Esmergul (BoardUI)',
    license: 'MIT License',
    url: 'https://github.com/BoardUI/boardui',
    licenseUrl: 'https://opensource.org/licenses/MIT',
    notes:
      'Agent Thinking, Composer Loader, Agent Stream Log, Segmented Control, and OTP Pin Input were adapted from MIT-licensed BoardUI components into Flawik’s standalone React + Framer Motion stack. Original MIT notice is preserved in THIRD-PARTY-NOTICES.md.',
  },
  {
    name: 'UI Layouts',
    role: 'Spotlight cards, animated beams, marquee, scramble text, rolling counter & shimmer button',
    author: 'UI LAYOUT',
    license: 'MIT License',
    url: 'https://github.com/ui-layouts/uilayouts',
    licenseUrl: 'https://opensource.org/licenses/MIT',
    notes:
      'Spotlight Cards, Animated Beam, Infinite Marquee, Scramble Text, Rolling Counter, Shimmer Button, Flip Countdown, 3D Tilt Card, Noise Effect, Dot Grid Blocks, Magnetic Button, Border Beam Button, Cursor Trail, Clip-Path Reveal, Timeline Reveal, and Blur Vignette were adapted from MIT-licensed UI Layouts patterns into Flawik’s monochrome + blue token system. Original MIT notice is preserved in THIRD-PARTY-NOTICES.md.',
  },
  {
    name: 'Uiverse Galaxy & SpinKit',
    author: 'Uiverse contributors & Tobias Ahlin',
    license: 'MIT License',
    url: 'https://github.com/uiverse-io/galaxy',
    licenseUrl: 'https://opensource.org/licenses/MIT',
    notes:
      '3,144 curated pure self-contained HTML & CSS interactive UI elements (Buttons, Loaders, Cards, Toggle Switches, Inputs, Checkboxes, Forms, Patterns, Radio Buttons, Tooltips, Notifications) served live inside /components with sandboxed zero-JS previews.',
  },
  {
    name: 'Liquid Glass UI',
    role: 'Verbatim WebGL2 refraction engine, controls & 38 exact interactive glass components',
    author: 'Bilal Gürşen (bilalgursen)',
    license: 'MIT License',
    url: 'https://github.com/bilalgursen/liquid-glass',
    licenseUrl: 'https://opensource.org/licenses/MIT',
    notes:
      'Flawik vendors the MIT-licensed WebGL2 liquid-glass engine, canvas controls, and interactive component primitives from liquidglass.onemorethink.dev under src/components/liquid-glass/. Includes embedded MIT notices for frosted material shading (unzoid/liquid-glass, Glass HQ, ktiays) and rolling counter reference (Transitions.dev).',
  },
  {
    name: 'UI SDK (@ui-sdk/core, @ui-sdk/react)',
    role: 'Accessible headless behavior primitives powering Liquid Glass UI',
    author: 'Vercel Labs (vercel-labs/ui)',
    license: 'Apache-2.0',
    url: 'https://github.com/vercel-labs/ui',
    licenseUrl: 'https://www.apache.org/licenses/LICENSE-2.0',
    notes:
      'Runtime headless primitives for dialogs, alert dialogs, menus, popovers, selects, sliders, switches, checkboxes, tabs, carousels, date inputs, toasts, and accordions used by the vendored Liquid Glass UI components.',
  },
  {
    name: 'Liquid Glass, Motion UI, Shaders, App Widgets & Animated Icons',
    role: `${COMPONENT_COUNT} live interactive React & WebGL components`,
    author: 'StarKnightt, rdev, bilalgursen, liquefy-ui, enabled404, ruucm, ibelick, magicuidesign, nolly-studio, kokonut-labs, danielpetho, paper-design, kibo-ui, codse, educlopez, michellesijiama, fuma-nama, serafimcloud, pqoqubbw & Avijit07x',
    license: 'MIT / Apache-2.0',
    url: 'https://github.com/ibelick/motion-primitives',
    licenseUrl: 'https://opensource.org/licenses/MIT',
    notes:
      'Live React components adapted from Magic UI, Motion Primitives, Cult UI, Kokonut UI, Fancy Components (danielpetho/fancy, MIT), Paper Shaders (@paper-design/shaders-react, Apache-2.0), Kibo UI, Animata (codse/animata, MIT), SmoothUI (educlopez/smoothui, MIT), Atomic Motion UI, Fumadocs UI, 21st, startercn, Shader Gradient, pqoqubbw/icons, and AnimateIcons into Flawik’s monochrome + blue token system. React Bits and Aceternity UI entries are clean-room Flawik MIT equivalents with zero copied restricted source code.',
  },
  {
    name: 'Sitepeel DESIGN.md Library',
    role: '409 measured design systems, color tokens & DESIGN.md files (/styles)',
    author: 'Sitepeel (sitepeel.dev)',
    license: 'CC BY 4.0',
    url: 'https://github.com/Josephbadigar/design-md',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    notes:
      '409 live-measured DESIGN.md style guides powering Flawik’s /styles page with live previews, color/typography/radius/spacing tokens, CSS variables, and downloadable DESIGN.md files. Brand names and trademarks belong to their respective owners.',
  },
  {
    name: 'Mobile Design Systems Hub (/mobile)',
    role: 'iOS, Android, React Native, Flutter excerpts, W3C DTCG tokens & 800 mobile DESIGN.md specs',
    author: 'meliwat, Transmission, Pow, PopupView, Inferno, Exyte, Compose Unstyled, Haze, AndroidLiquidGlass, Reorderable, Calendar, MaterialKolor, True Sheet, Callstack, Burnt, Zeego, Wolt & upstream contributors',
    license: 'MIT / Apache-2.0 / BSD-2/3-Clause',
    url: 'https://github.com/meliwat/awesome-ios-design-md',
    licenseUrl: 'https://opensource.org/licenses/MIT',
    notes:
      'Every excerpt displayed in /mobile records exact repository, file path, GitHub source URL, and SPDX license. Commercial, proprietary, GPL, and unlicensed sources remain link-only references. See THIRD-PARTY-NOTICES.md and docs/MOBILE-SOURCES-AUDIT.md.',
  },
];

const ICON_SETS = [
  {
    name: 'Solar',
    author: '480 Design',
    license: 'CC BY 4.0',
    attributionRequired: true,
    url: 'https://www.figma.com/community/file/1166831539721848736',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    notes:
      'Modified by icons-d2 (Precision refinement): line styles are scaled to 92.5% around the center of the 24×24 canvas with round joins, keeping native stroke weights, and a derived Line Dual style marks secondary paths for dual-color styling. Source data via Iconify (@iconify-json/solar).',
  },
  {
    name: 'Pixelarticons',
    author: 'Gerrit Halfmann',
    license: 'MIT License',
    attributionRequired: false,
    url: 'https://github.com/halfmage/pixelarticons',
    licenseUrl: 'https://github.com/halfmage/pixelarticons/blob/master/LICENSE',
    notes:
      'Pixel-grid icon artwork (Regular, Sharp, Solid) sourced via Iconify (@iconify-json/pixelarticons). Full MIT copyright notice is preserved in LICENSE-ICONS.md.',
  },
  {
    name: 'withicons Sticker',
    author: 'Evergrow (with icons contributors)',
    license: 'MIT License',
    attributionRequired: false,
    url: 'https://github.com/withevergrow/withicons',
    licenseUrl: 'https://github.com/withevergrow/withicons/blob/main/LICENSE',
    notes:
      'Multicolor sticker icon artwork sourced via Iconify (@iconify-json/withicons-sticker). Author stylesheet class hooks are stripped; native colors are preserved. Full MIT notice is in LICENSE-ICONS.md.',
  },
  {
    name: 'Vadivam',
    author: 'Praveen Juge',
    license: 'MIT License',
    attributionRequired: false,
    url: 'https://github.com/praveenjuge/vadivam',
    licenseUrl: 'https://github.com/praveenjuge/vadivam/blob/main/LICENSE',
    notes:
      'Round-cap 2px outline icon artwork sourced via Iconify (@iconify-json/vadivam). Full MIT copyright notice is preserved in LICENSE-ICONS.md.',
  },
  {
    name: 'Lucide, Heroicons, Tabler, Phosphor & Hugeicons',
    author: 'Upstream open-source contributors',
    license: 'ISC / MIT',
    attributionRequired: false,
    url: 'https://github.com/lucide-icons/lucide',
    licenseUrl: 'https://opensource.org/licenses/MIT',
    notes:
      '25,814 static icons (Lucide 2,215 ISC, Heroicons 1,288 MIT, Tabler 7,096 MIT, Phosphor 9,072 MIT, Hugeicons 6,143 MIT).',
  },
  {
    name: 'Feather, Bootstrap, Iconoir, Ionicons, Octicons, Majesticons, Eva, Akar & Radix',
    author: 'Upstream open-source contributors',
    license: 'MIT License',
    attributionRequired: false,
    url: 'https://github.com/iconoir-icons/iconoir',
    licenseUrl: 'https://opensource.org/licenses/MIT',
    notes:
      '8,213 additional MIT icons across 9 sets (Feather 287, Bootstrap Icons 2,078, Iconoir 1,671, Ionicons 1,357, Octicons 784, Majesticons 760, Eva Icons 490, Akar Icons 454, Radix Icons 332).',
  },
  {
    name: 'SVGL Brands, Simple Icons & Flag Icons',
    author: 'pheralb, Simple Icons & lipis contributors',
    license: 'MIT / CC0-1.0',
    attributionRequired: false,
    url: 'https://github.com/pheralb/svgl',
    licenseUrl: 'https://github.com/simple-icons/simple-icons/blob/develop/LICENSE.md',
    notes:
      '1,144 multicolor brand logos (SVGL, MIT), 3,480 monochrome brand marks (Simple Icons, CC0-1.0), and 534 multicolor country flags (Flag Icons, MIT). Trademarks belong to their respective owners.',
  },
  {
    name: 'Lucide Animated & AnimateIcons',
    author: 'pqoqubbw & Avijit07x contributors',
    license: 'MIT License',
    attributionRequired: false,
    url: 'https://github.com/pqoqubbw/icons',
    licenseUrl: 'https://opensource.org/licenses/MIT',
    notes:
      '1,969 motion-ready animated icons across Lucide Animated (469, MIT), AnimateIcons Lucide (999, MIT), and AnimateIcons Huge (501, MIT), surfaced under /icons/animated alongside Solar WAAPI motions.',
  },
];

const STACK = [
  { name: 'React & React Router', note: 'UI runtime and client routing' },
  { name: 'Vite & Tailwind CSS', note: 'Build tooling and token styling' },
  { name: 'Framer Motion', note: 'Spring physics and transitions' },
  { name: 'Three.js', note: 'WebGL shaders and 3D backdrops' },
  { name: 'Lucide', note: 'Interface chrome icons' },
  { name: 'Iconify JSON', note: 'Structured open-source icon datasets' },
];

export function AttributionsPage() {
  const [theme, setTheme] = useState(() => getSiteTheme());

  useEffect(() => {
    applyMeta(attributionsMeta());
    const onChange = (e) => setTheme(e.detail?.theme || getSiteTheme());
    window.addEventListener(SITE_THEME_EVENT, onChange);
    return () => window.removeEventListener(SITE_THEME_EVENT, onChange);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setSiteTheme(next);
    setTheme(next);
  };

  return (
    <main className="rw-icons min-h-[100dvh] w-full bg-[var(--bg)] font-sans text-[var(--text-primary)]">
      {/* Sticky minimal top bar */}
      <header className="sticky top-0 z-20 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[920px] items-center justify-between gap-2.5 py-3 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:gap-4 sm:px-8 sm:py-3.5">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              to="/"
              className="flex shrink-0 items-center gap-2 text-[16px] font-black lowercase tracking-[-0.04em] text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
            >
              <FlawikMark size={21} className="shrink-0 text-[var(--text-primary)]" />
              flawik
            </Link>
            <span className="hidden h-4 w-px bg-[var(--border)] sm:block" aria-hidden="true" />
            <span className="hidden truncate text-[13px] font-medium text-[var(--text-secondary)] sm:inline">
              Attributions
            </span>
          </div>

          <nav aria-label="Primary" className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <Link
              to="/components"
              onPointerEnter={prefetchComponentsWorkspace}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-[12px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)] sm:px-3"
            >
              <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="sm:hidden">UI</span>
              <span className="hidden sm:inline">UI Elements</span>
            </Link>
            <Link
              to="/icons"
              onPointerEnter={prefetchIconsWorkspace}
              className="inline-flex min-h-[36px] items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-[12px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)] sm:px-3"
            >
              Icons
            </Link>
            <Link
              to="/styles"
              onPointerEnter={prefetchStylesWorkspace}
              className="inline-flex min-h-[36px] items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-[12px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)] sm:px-3"
            >
              Styles
            </Link>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
              className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
            >
              {theme === 'light' ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
            </button>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-[920px] py-12 pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] sm:px-8 sm:py-16">
        {/* Intro */}
        <section className="max-w-[64ch]">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--elevated)] px-3 py-1 text-[12px] font-medium text-[var(--text-secondary)]">
            <Scale className="h-3.5 w-3.5 text-[var(--component-accent,#007aff)]" aria-hidden="true" />
            <span>Open-source credits & licenses</span>
          </div>
          <h1 className="text-[32px] font-semibold leading-[1.12] tracking-[-0.03em] text-[var(--text-primary)] sm:text-[42px]">
            Attributions & inspiration
          </h1>
          <p className="mt-4 text-[16px] leading-[1.65] text-[var(--text-secondary)]">
            Flawik brings together open-source UI components, interactive motion patterns, and multi-platform icon sets under one clean showcase. This page documents every upstream repository, author, modification, and license.
          </p>
        </section>

        {/* Upstream repositories */}
        <section className="mt-14">
          <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
            Source repositories
          </h2>
          <p className="mt-1.5 text-[14px] text-[var(--text-secondary)]">
            The core codebases cloned and adapted for Flawik.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {REPOS.map((repo) => (
              <article
                key={repo.name}
                className="flex flex-col rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[0_6px_20px_-14px_rgba(0,0,0,0.16)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-[16px] font-semibold text-[var(--text-primary)]">
                      {repo.name}
                    </h3>
                    <p className="mt-0.5 text-[12.5px] text-[var(--text-subtle)]">{repo.role}</p>
                  </div>
                  <span className="shrink-0 rounded-full border border-[var(--border)] bg-[var(--sunken)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                    {repo.license}
                  </span>
                </div>
                <p className="mb-4 mt-3.5 text-[13.5px] leading-[1.6] text-[var(--text-secondary)]">
                  {repo.notes}
                </p>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3.5 text-[12px] text-[var(--text-subtle)]">
                  <span>{repo.author}</span>
                  <div className="flex items-center gap-3">
                    <a
                      href={repo.licenseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
                    >
                      License
                    </a>
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[var(--component-accent,#007aff)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
                    >
                      <span>Repository</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Icon sets */}
        <section className="mt-14">
          <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
            Icon sets & artwork licenses
          </h2>
          <p className="mt-1.5 text-[14px] text-[var(--text-secondary)]">
            Every icon shown in Flawik comes from {ICON_SET_COUNT} verified open-source collections ({ICON_COUNT.toLocaleString()} icons total).
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {ICON_SETS.map((set) => (
              <article
                key={set.name}
                className="flex flex-col rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[0_6px_20px_-14px_rgba(0,0,0,0.16)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-[16px] font-semibold text-[var(--text-primary)]">
                      {set.name}
                    </h3>
                    <p className="mt-0.5 text-[12.5px] text-[var(--text-subtle)]">
                      by {set.author}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-[var(--border)] bg-[var(--sunken)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                    {set.license}
                  </span>
                </div>
                <p className="mb-4 mt-3.5 text-[13.5px] leading-[1.6] text-[var(--text-secondary)]">
                  {set.notes}
                </p>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3.5 text-[12px] text-[var(--text-subtle)]">
                  <span>
                    {set.attributionRequired ? 'Attribution required' : 'Keep MIT notice'}
                  </span>
                  <div className="flex items-center gap-3">
                    <a
                      href={set.licenseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
                    >
                      License
                    </a>
                    <a
                      href={set.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[var(--component-accent,#007aff)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
                    >
                      <span>Source</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Core stack */}
        <section className="mt-14">
          <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
            Built with open source
          </h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {STACK.map((item) => (
              <div
                key={item.name}
                className="rounded-2xl border border-[var(--border)] bg-[var(--elevated)] px-4 py-3.5"
              >
                <p className="text-[13.5px] font-semibold text-[var(--text-primary)]">{item.name}</p>
                <p className="mt-0.5 text-[12.5px] text-[var(--text-secondary)]">{item.note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Notice files */}
        <section className="mt-14 rounded-[22px] border border-[var(--border)] bg-[var(--elevated)] p-6">
          <h2 className="text-[16px] font-semibold text-[var(--text-primary)]">
            Full license texts
          </h2>
          <p className="mt-2 text-[13.5px] leading-[1.65] text-[var(--text-secondary)]">
            Complete copyright headers and permission notices are preserved in the repository root inside{' '}
            <code className="font-mono text-[12.5px]">LICENSE</code> (UI component library) and{' '}
            <code className="font-mono text-[12.5px]">LICENSE-ICONS.md</code> (Solar CC BY 4.0 and MIT icon notices), plus{' '}
            <code className="font-mono text-[12.5px]">icons-d2/LICENSE</code>.
          </p>
        </section>
      </div>

      {/* Minimal monochrome footer */}
      <footer className="border-t border-[var(--border)] bg-[var(--bg)]">
        <div className="mx-auto flex max-w-[920px] flex-col items-start justify-between gap-4 pt-8 pb-[max(2rem,env(safe-area-inset-bottom))] pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] sm:flex-row sm:items-center sm:px-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] text-[var(--text-subtle)]">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 font-semibold lowercase tracking-[-0.03em] text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
            >
              <FlawikMark size={16} className="shrink-0 text-[var(--text-primary)]" />
              flawik
            </Link>
            <span>© {new Date().getFullYear()} Flawik</span>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] text-[var(--text-secondary)]">
            <Link
              to="/"
              className="transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
            >
              Home
            </Link>
            <Link
              to="/components"
              className="transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
            >
              UI Elements
            </Link>
            <Link
              to="/icons"
              className="transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
            >
              Icons
            </Link>
            <Link
              to="/styles"
              className="transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
            >
              Styles
            </Link>
            <Link
              to="/components/documentation"
              className="transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
            >
              Documentation
            </Link>
          </nav>
        </div>
      </footer>
    </main>
  );
}

export default AttributionsPage;
