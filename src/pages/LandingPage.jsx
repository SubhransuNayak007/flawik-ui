import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Boxes,
  Check,
  Code2,
  Copy,
  Layers,
  Palette,
  Search,
  Shapes,
  Sparkles,
} from 'lucide-react';

import '../styles/flawik-home.css';

import {
  CATEGORY_COUNT,
  CATEGORY_COUNTS,
  CATEGORY_NAMES,
  COMPONENT_COUNT,
  HTML_ELEMENT_COUNT,
  ICON_ANIMATED_COUNT,
  ICON_COUNT,
  ICON_SET_COUNT,
  ICON_STYLE_COUNT,
  REPO_URL,
  STYLE_BRAND_COUNT,
} from '../lib/catalogStats';
import { prefetchComponentsWorkspace, prefetchIconsWorkspace } from '../components/icons/iconCache';
import { prefetchStylesWorkspace } from '../components/styles/stylesCache';
import RollNavBar from '../components/landing/RollNavBar';
import MobileGlassNav from '../components/landing/MobileGlassNav';
import HeroFluidFlanks from '../components/landing/HeroFluidFlanks';
import HeroUiShowcase from '../components/landing/HeroUiShowcase';
import LiveElementsPlayground from '../components/landing/LiveElementsPlayground';
import AgentDemo from '../components/landing/AgentDemo';
import { DitherFooter } from '../components/landing/DitherFooter';
import { buildFaq } from '../components/landing/faqData';
import { getSiteTheme, SITE_THEME_EVENT } from '../lib/siteTheme';
import { turnThemeWithSweep, warmThemeTurn } from '../lib/liquidThemeTurn';
import { applyMeta, homeMeta } from '../lib/pageMeta';

const TOTAL_UI_ELEMENTS = COMPONENT_COUNT + HTML_ELEMENT_COUNT;

const catCount = (id) => CATEGORY_COUNTS[id] ?? 0;

const QUICK_FIND_TABS = [
  { id: 'react', label: 'React', count: COMPONENT_COUNT.toLocaleString() },
  { id: 'html', label: 'HTML & CSS', count: HTML_ELEMENT_COUNT.toLocaleString() },
  { id: 'featured', label: 'Featured', count: '10' },
];

const REACT_CATEGORIES = [
  { id: 'app-widgets', label: 'App Widgets', desc: 'Dashboards, planners, toolbars', count: catCount('app-widgets'), to: '/components?cat=app-widgets' },
  { id: 'bgs', label: 'Backgrounds', desc: 'WebGL shaders, auroras, meshes', count: catCount('bgs'), to: '/components?cat=bgs' },
  { id: 'cards', label: 'Cards', desc: 'Tilt, glass, bento, stacked cards', count: catCount('cards'), to: '/components?cat=cards' },
  { id: 'text-effects', label: 'Text Effects', desc: 'Scramble, kinetic, reveal type', count: catCount('text-effects'), to: '/components?cat=text-effects' },
  { id: 'buttons', label: 'Buttons', desc: 'Specular, stateful, tactile actions', count: catCount('buttons'), to: '/components?cat=buttons' },
  { id: 'navbars', label: 'Navbars', desc: 'Rails, docks, pills, sidebars', count: catCount('navbars'), to: '/components?cat=navbars' },
  { id: 'liquid-glass', label: 'Liquid Glass', desc: 'Refractive lenses & optical bars', count: catCount('liquid-glass'), to: '/components?cat=liquid-glass' },
  { id: 'charts', label: 'Charts', desc: 'Clean sparklines & data plots', count: catCount('charts'), to: '/components?cat=charts' },
  { id: 'ai-ui', label: 'UI for AI', desc: 'Streaming chats, traces, orbs', count: catCount('ai-ui'), to: '/components?cat=ai-ui' },
  { id: 'toggles', label: 'Toggles', desc: 'Switches, segments, sliders', count: catCount('toggles'), to: '/components?cat=toggles' },
  { id: 'loaders', label: 'Loaders', desc: 'Minimal spinners & progress cues', count: catCount('loaders'), to: '/components?cat=loaders' },
  { id: 'search-bars', label: 'Search Bars', desc: 'Command palettes & filter inputs', count: catCount('search-bars'), to: '/components?cat=search-bars' },
];

const HTML_CATEGORIES = [
  { id: 'u-buttons', label: 'Buttons', desc: 'Zero-JS hover, press & glow styles', count: '1,030', to: '/components?set=u-buttons' },
  { id: 'u-loaders', label: 'Loaders', desc: 'Pure CSS spinners & skeletons', count: '668', to: '/components?set=u-loaders' },
  { id: 'u-cards', label: 'Cards', desc: 'Layouts, borders & hover frames', count: '540', to: '/components?set=u-cards' },
  { id: 'u-toggles', label: 'Toggles', desc: 'Accessible CSS switch controls', count: '223', to: '/components?set=u-toggles' },
  { id: 'u-inputs', label: 'Inputs', desc: 'Text fields & focus states', count: '183', to: '/components?set=u-inputs' },
  { id: 'u-checkboxes', label: 'Checkboxes', desc: 'Custom tick & bounce styles', count: '149', to: '/components?set=u-checkboxes' },
  { id: 'u-forms', label: 'Forms', desc: 'Sign-in & compact field groups', count: '119', to: '/components?set=u-forms' },
  { id: 'u-patterns', label: 'Patterns', desc: 'Repeating CSS grid & dot surfaces', count: '86', to: '/components?set=u-patterns' },
  { id: 'u-radios', label: 'Radio Buttons', desc: 'Grouped selector controls', count: '83', to: '/components?set=u-radios' },
  { id: 'u-tooltips', label: 'Tooltips', desc: 'Lightweight CSS hover labels', count: '42', to: '/components?set=u-tooltips' },
  { id: 'u-notifications', label: 'Notifications', desc: 'Toast & inline status banners', count: '21', to: '/components?set=u-notifications' },
];

const FEATURED_COMPONENTS = [
  { slug: 'webgl2-glass-lens', label: 'WebGL2 Glass Lens', category: 'Liquid Glass' },
  { slug: 'liquid-glass-dock-pro', label: 'Liquid Glass Dock Pro', category: 'Liquid Glass' },
  { slug: 'liquid-glass-card', label: 'Liquid Glass Card', category: 'Liquid Glass' },
  { slug: 'interactive-orb-canvas', label: 'Interactive Orb Canvas', category: 'Backgrounds' },
  { slug: 'marbled-fluid-orb', label: 'Marbled Fluid Orb', category: 'AI & Motion' },
  { slug: 'ai-streaming-chat-lab', label: 'AI Streaming Chat Lab', category: 'UI for AI' },
  { slug: 'reasoning-trace-step', label: 'Reasoning Trace Step', category: 'UI for AI' },
  { slug: 'specular-metal-button', label: 'Specular Metal Button', category: 'Buttons' },
  { slug: 'line-indicator-sidebar', label: 'Line Indicator Sidebar', category: 'Navbars' },
  { slug: 'collapsible-rail-nav', label: 'Collapsible Rail Nav', category: 'Navbars' },
];

const FEATURES = [
  {
    Icon: Code2,
    title: 'Copy the source, own it',
    desc: 'Every component drops straight into your codebase as plain TSX, JSX, or HTML & CSS. No locked wrapper package.',
  },
  {
    Icon: Layers,
    title: `${TOTAL_UI_ELEMENTS.toLocaleString()} live UI elements`,
    desc: `${COMPONENT_COUNT.toLocaleString()} animated React components alongside ${HTML_ELEMENT_COUNT.toLocaleString()} curated pure HTML & CSS buttons, loaders, cards, and switches.`,
  },
  {
    Icon: Shapes,
    title: `${ICON_SET_COUNT} open-source icon sets`,
    desc: `${ICON_COUNT.toLocaleString()} icons across ${ICON_STYLE_COUNT} styles with live size, stroke, and color controls plus copy snippets for 11 platforms.`,
  },
  {
    Icon: Sparkles,
    title: 'AI prompts included',
    desc: 'Every element carries a build-from-scratch Markdown prompt ready for Claude Code, Cursor, or any coding agent.',
  },
];

const CLI_TABS = [
  { id: 'npx', label: 'npx', cmd: 'npx flawik add segmented-control', note: 'Copies the component file, sibling CSS, and prints required packages.' },
  { id: 'pnpm', label: 'pnpm', cmd: 'pnpm dlx flawik add liquid-todo', note: 'Works seamlessly in pnpm workspaces with zero global install.' },
  { id: 'yarn', label: 'yarn', cmd: 'yarn dlx flawik add growth-chart', note: 'Drops source directly into src/components/ui/.' },
  { id: 'bun', label: 'bun', cmd: 'bunx flawik add soft-aurora', note: 'Fastest way to scaffold WebGL shaders and interactive demos.' },
  { id: 'all', label: 'All', cmd: 'npx flawik add --all', note: `Pulls all ${COMPONENT_COUNT.toLocaleString()} React components into your project at once.` },
];

const SOLAR_STYLES_ORDER = [
  { id: 'linear', label: 'Linear' },
  { id: 'line-duotone', label: 'Duotone' },
  { id: 'line-dual', label: 'Dual' },
  { id: 'broken', label: 'Broken' },
  { id: 'outline', label: 'Outline' },
  { id: 'bold', label: 'Bold' },
  { id: 'bold-duotone', label: 'Bold Dual' },
];

const FOOTER_LINKS = [
  { label: 'UI Elements', to: '/components' },
  { label: 'Liquid Glass', to: '/liquid-glass' },
  { label: 'Icons', to: '/icons' },
  { label: 'Styles', to: '/styles' },
  { label: 'Mobile', to: '/mobile' },
  { label: 'MCP', to: '/mcp' },
  { label: 'Compare', to: '/compare' },
  { label: 'Docs', to: '/components/documentation' },
  { label: 'Attributions', to: '/attributions' },
  { label: 'GitHub', href: REPO_URL },
];

function CopyBtn({ text, label = 'Copy code' }) {
  const [ok, setOk] = useState(false);
  const timerRef = useRef(0);

  useEffect(() => () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
  }, []);

  const onCopy = () => {
    navigator.clipboard?.writeText(text).then(() => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      setOk(true);
      timerRef.current = window.setTimeout(() => setOk(false), 1400);
    }).catch(() => {});
  };
  return (
    <button
      type="button"
      onClick={onCopy}
      aria-label={ok ? 'Copied' : label}
      title={ok ? 'Copied' : label}
      className="flw-copy-icon"
      data-copied={ok ? 'true' : 'false'}
    >
      <span className="flw-copy-swap">
        <Copy size={15} className="flw-copy-glyph flw-copy-glyph--a" aria-hidden="true" />
        <Check size={15} className="flw-copy-glyph flw-copy-glyph--b" aria-hidden="true" />
      </span>
    </button>
  );
}

const solarPreviewCache = new Map();

function loadSolarPreview(styleId) {
  if (solarPreviewCache.has(styleId)) return Promise.resolve(solarPreviewCache.get(styleId));
  return fetch(`/icons-data/previews/solar-${styleId}.json`)
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then((rows) => {
      const list = rows.map(([name, body]) => ({ name, body }));
      solarPreviewCache.set(styleId, list);
      return list;
    });
}

function LiveSolarShowcase() {
  const [styleId, setStyleId] = useState('linear');
  const [icons, setIcons] = useState([]);
  const [loadError, setLoadError] = useState('');
  const [copiedIcon, setCopiedIcon] = useState('');
  const [near, setNear] = useState(() => typeof IntersectionObserver === 'undefined');
  const sectionRef = useRef(null);
  const copyTimerRef = useRef(0);

  useEffect(() => () => {
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
  }, []);

  useEffect(() => {
    if (near) return undefined;
    const el = sectionRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: '360px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [near]);

  useEffect(() => {
    if (!near) return undefined;
    let alive = true;
    loadSolarPreview(styleId)
      .then((list) => {
        if (alive) {
          setLoadError('');
          setIcons(list);
        }
      })
      .catch(() => {
        if (alive) setLoadError('Could not load selected icon style.');
      });
    return () => { alive = false; };
  }, [near, styleId]);

  const handleCopyIcon = (icon) => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">${icon.body}</svg>`;
    navigator.clipboard?.writeText(svg).then(() => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      setCopiedIcon(icon.name);
      copyTimerRef.current = window.setTimeout(() => setCopiedIcon(''), 1200);
    }).catch(() => {});
  };

  return (
    <section ref={sectionRef} aria-label="Interactive Solar style showcase" className="flw-showcase">
      <div className="flw-showcase-head">
        <h2 className="flw-showcase-title">
          {copiedIcon ? `Copied ${copiedIcon}.svg` : 'One Solar shape, seven styles'}
        </h2>
        <div role="tablist" aria-label="Solar icon style" className="flw-tab-well">
          {SOLAR_STYLES_ORDER.map((st) => (
            <button
              key={st.id}
              type="button"
              role="tab"
              aria-selected={styleId === st.id}
              onClick={() => setStyleId(st.id)}
              onPointerEnter={() => loadSolarPreview(st.id).catch(() => {})}
              className="flw-tab-btn"
            >
              {st.label}
            </button>
          ))}
        </div>
      </div>

      {loadError ? (
        <div className="flw-icon-grid" role="alert">
          <p className="flw-icon-err">
            {loadError} <Link to="/icons" className="underline">Open /icons</Link>
          </p>
        </div>
      ) : (
        <div className="flw-icon-grid">
          {icons.length > 0
            ? icons.map((icon) => (
                <button
                  key={icon.name}
                  type="button"
                  onClick={() => handleCopyIcon(icon)}
                  title={`Copy ${icon.name} SVG`}
                  aria-label={`Copy ${icon.name} SVG`}
                  className="flw-icon-tile"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={26}
                    height={26}
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    dangerouslySetInnerHTML={{ __html: icon.body }}
                  />
                </button>
              ))
            : Array.from({ length: 24 }, (_, i) => (
                <div key={i} className="flw-icon-tile" aria-hidden="true" />
              ))}
        </div>
      )}
    </section>
  );
}

function QuickBrowseHub() {
  const [tab, setTab] = useState('react');
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();

  const reactItems = REACT_CATEGORIES.filter(
    (c) => !q || c.label.toLowerCase().includes(q) || c.desc.toLowerCase().includes(q),
  );
  const htmlItems = HTML_CATEGORIES.filter(
    (c) => !q || c.label.toLowerCase().includes(q) || c.desc.toLowerCase().includes(q),
  );
  const featuredItems = FEATURED_COMPONENTS.filter(
    (f) => !q || f.label.toLowerCase().includes(q) || f.category.toLowerCase().includes(q) || f.slug.includes(q),
  );

  const activeItems = tab === 'react' ? reactItems : tab === 'html' ? htmlItems : featuredItems;

  return (
    <section id="browse" aria-label="Jump to a component category" className="flw-hub">
      <div className="flw-hub-head">
        <div>
          <h2 className="flw-hub-title">Find a component fast</h2>
          <p className="flw-hub-sub">
            Jump straight into any of {CATEGORY_COUNT} React categories, 11 pure HTML &amp; CSS sets, or featured demos.
          </p>
        </div>

        <label className="flw-hub-search">
          <Search size={15} className="flw-hub-search-ico" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter categories or demos..."
            aria-label="Filter categories or featured components"
            className="flw-hub-input"
          />
        </label>
      </div>

      <div className="flw-hub-bar">
        <div role="tablist" aria-label="Library section" className="flw-tab-well">
          {QUICK_FIND_TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(t.id)}
                onPointerEnter={prefetchComponentsWorkspace}
                className="flw-tab-btn"
                style={{ position: 'relative' }}
              >
                {active && (
                  <motion.span
                    layoutId="hub-tab-pill"
                    transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: 'inherit',
                      background: 'var(--fh-control)',
                      zIndex: 0,
                    }}
                  />
                )}
                <span style={{ position: 'relative', zIndex: 1 }}>
                  {t.label} <span className="flw-hub-tab-count">{t.count}</span>
                </span>
              </button>
            );
          })}
        </div>

        <Link to="/components" onPointerEnter={prefetchComponentsWorkspace} className="flw-hub-all">
          Open full library <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>

      {activeItems.length === 0 ? (
        <div className="flw-hub-empty">
          <p>No matches for &ldquo;{query.trim()}&rdquo; in this tab.</p>
          <button type="button" onClick={() => setQuery('')} className="flw-tab-btn flw-hub-reset">
            Clear filter
          </button>
        </div>
      ) : tab === 'featured' ? (
        <div className="flw-hub-grid flw-hub-grid--featured">
          {featuredItems.map((item) => (
            <Link
              key={item.slug}
              to={`/components/${item.slug}`}
              onPointerEnter={prefetchComponentsWorkspace}
              className="flw-hub-card"
            >
              <div className="flw-hub-card-top">
                <span className="flw-hub-card-name">{item.label}</span>
                <ArrowRight size={14} className="flw-hub-card-arrow" aria-hidden="true" />
              </div>
              <span className="flw-hub-card-meta">{item.category}</span>
            </Link>
          ))}
        </div>
      ) : (
        <div className="flw-hub-grid">
          {activeItems.map((cat) => (
            <Link
              key={cat.id}
              to={cat.to}
              onPointerEnter={prefetchComponentsWorkspace}
              className="flw-hub-card"
            >
              <div className="flw-hub-card-top">
                <span className="flw-hub-card-name">{cat.label}</span>
                <span className="flw-hub-card-count">{cat.count}</span>
              </div>
              <span className="flw-hub-card-meta">{cat.desc}</span>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}

export function LandingPage() {
  const [theme, setTheme] = useState(() => getSiteTheme());
  const [cliId, setCliId] = useState(CLI_TABS[0].id);

  useEffect(() => applyMeta(homeMeta(COMPONENT_COUNT, ICON_COUNT, HTML_ELEMENT_COUNT, ICON_SET_COUNT)), []);

  // Keep <html> data-theme/dark class synchronized with the active landing page theme.
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    const onTheme = (e) => {
      if (e.detail?.theme === 'light' || e.detail?.theme === 'dark') {
        setTheme(e.detail.theme);
      }
    };
    window.addEventListener(SITE_THEME_EVENT, onTheme);
    return () => window.removeEventListener(SITE_THEME_EVENT, onTheme);
  }, []);

  // Pre-warm the optical sweep engine and hero shader chunks once the page is idle.
  useEffect(() => {
    const id =
      typeof window.requestIdleCallback === 'function'
        ? window.requestIdleCallback(() => warmThemeTurn(), { timeout: 2200 })
        : window.setTimeout(() => warmThemeTurn(), 900);
    return () => {
      if (typeof window.cancelIdleCallback === 'function') window.cancelIdleCallback(id);
      else window.clearTimeout(id);
    };
  }, []);

  const handleToggleTheme = (control) => {
    const current = theme === 'light' || theme === 'dark' ? theme : getSiteTheme();
    const next = current === 'dark' ? 'light' : 'dark';
    turnThemeWithSweep(next, control instanceof Element ? control : null, setTheme);
  };

  const isLight = theme === 'light';
  const cli = CLI_TABS.find((t) => t.id === cliId) || CLI_TABS[0];
  const categoryCount = CATEGORY_COUNT;

  return (
    <div className="flw-home" data-theme={isLight ? 'light' : 'dark'}>
      {/* Mobile-only floating frosted-glass pill navigation (< 768px) with interactive metallic logo */}
      <MobileGlassNav isLight={isLight} onToggleTheme={handleToggleTheme} />

      {/* Desktop sticky glass-pill header (>= 768px) with interactive metallic logo & char-roll links */}
      <RollNavBar isLight={isLight} onToggleTheme={handleToggleTheme} />

      {/* Cobalt WebGL fluid ambient glow flanking the hero band */}
      <div className="flw-hero-band">
        <HeroFluidFlanks isLight={isLight} />

        <div className="flw-home-shell flw-hero-band-inner">
          {/* ── 1. Original Hero + Live Interactive UI Elements Showcase ── */}
          <section className="flw-hero">
            <h1 className="flw-h1 flw-h1--upgraded">
              Open-source UI elements and icons,{' '}
              <span className="flw-chrome-text">ready for every platform.</span>
            </h1>

            <p className="flw-subtitle">
              {COMPONENT_COUNT.toLocaleString()} animated React components, {HTML_ELEMENT_COUNT.toLocaleString()} pure HTML &amp; CSS elements, and {ICON_COUNT.toLocaleString()} icons across {ICON_STYLE_COUNT} styles. Find one, copy the code.
            </p>

            <div className="flw-cta-row">
              <Link
                to="/components"
                onPointerEnter={prefetchComponentsWorkspace}
                className="flw-metal-pill"
              >
                <span>Browse UI elements</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link
                to="/icons"
                onPointerEnter={prefetchIconsWorkspace}
                className="flw-glass-pill"
              >
                Browse icons
              </Link>
            </div>

            <HeroUiShowcase isLight={isLight} onToggleTheme={handleToggleTheme} />
          </section>
        </div>
      </div>

      <main className="flw-home-shell flw-main flw-main--after-hero">
        {/* ── 2. Quick Browse Hub (real, filterable 1-click links) ── */}
        <QuickBrowseHub />

        {/* ── 3. In Numbers ── */}
        <dl aria-label="In numbers" className="flw-stats">
          <div className="flw-stat">
            <dt>icons</dt>
            <dd>{ICON_COUNT.toLocaleString()}</dd>
          </div>
          <div className="flw-stat">
            <dt>UI elements</dt>
            <dd>{TOTAL_UI_ELEMENTS.toLocaleString()}</dd>
          </div>
          <div className="flw-stat">
            <dt>icon styles</dt>
            <dd>{ICON_STYLE_COUNT}</dd>
          </div>
          <div className="flw-stat">
            <dt>icon libraries</dt>
            <dd>{ICON_SET_COUNT}</dd>
          </div>
        </dl>

        {/* ── 4. Live WebGL2 & Reactive Elements Playground ── */}
        <LiveElementsPlayground />

        {/* ── 5. Live Solar Style Showcase ── */}
        <LiveSolarShowcase />

        {/* ── 6. Features 2x2 Grid ── */}
        <section aria-label="Features" className="flw-features">
          {FEATURES.map(({ Icon, title, desc }) => (
            <div key={title} className="flw-feature">
              <span className="flw-gloss-badge" aria-hidden="true">
                <Icon size={18} />
              </span>
              <div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            </div>
          ))}
        </section>

        {/* ── 7. Premium Interactive Coding Agent Demo ── */}
        <AgentDemo />

        {/* ── 8. Add With One Command ── */}
        <section aria-label="Install via CLI" className="flw-cli-section">
          <div className="flw-section-head">
            <h2 className="flw-h2">Add components in one command</h2>
            <p className="flw-section-sub">
              Use the bundled Flawik CLI with any package runner. No account, no locked package.
            </p>
          </div>

          <div className="flw-card flw-cli-card">
            <div className="flw-cli-tabs">
              <div role="tablist" aria-label="Package runner" className="flw-tab-well">
                {CLI_TABS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={cliId === t.id}
                    onClick={() => setCliId(t.id)}
                    className="flw-tab-btn"
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flw-term">
              <div className="flw-term-head">
                <span className="flw-term-title">Terminal</span>
                <CopyBtn text={cli.cmd} label="Copy install command" />
              </div>
              <div className="flw-etched-rule" />
              <pre className="flw-term-pre">
                <span className="flw-syn-mint">$ </span>
                {cli.cmd}
              </pre>
            </div>

            <p className="flw-cli-note">
              {cli.note} Browse slugs at <code className="flw-inline-code">/components</code>.
            </p>
          </div>

          <div className="flw-cta-row">
            <Link to="/components" className="flw-metal-pill">
              <span>Open UI elements</span>
            </Link>
            <Link to="/components/documentation" className="flw-glass-pill">
              Read the docs
            </Link>
          </div>
        </section>

        {/* ── 9. Flanked Divider + 3-Up Workspace Cards ── */}
        <section aria-label="Explore Flawik workspaces" className="flw-promo-section">
          <div className="flw-flanked">
            <span className="flw-flanked-line" aria-hidden="true" />
            <span className="flw-flanked-label">Three focused workspaces</span>
            <span className="flw-flanked-line flw-flanked-line--r" aria-hidden="true" />
          </div>

          <div className="flw-promo-grid">
            <Link to="/components" onPointerEnter={prefetchComponentsWorkspace} className="flw-promo-card">
              <div className="flw-promo-head">
                <span className="flw-gloss-badge" aria-hidden="true">
                  <Boxes size={18} />
                </span>
                <h3>UI Elements</h3>
              </div>
              <p>
                {COMPONENT_COUNT.toLocaleString()} animated React components across {categoryCount} categories, plus {HTML_ELEMENT_COUNT.toLocaleString()} pure HTML &amp; CSS buttons, loaders, cards, and switches.
              </p>
              <span className="flw-promo-cta">
                Explore /components <ArrowRight size={14} aria-hidden="true" />
              </span>
            </Link>

            <Link to="/icons" onPointerEnter={prefetchIconsWorkspace} className="flw-promo-card">
              <div className="flw-promo-head">
                <span className="flw-gloss-badge" aria-hidden="true">
                  <Shapes size={18} />
                </span>
                <h3>Icons</h3>
              </div>
              <p>
                {ICON_COUNT.toLocaleString()} icons across {ICON_SET_COUNT} open-source sets and {ICON_STYLE_COUNT} styles, with live size, stroke, color controls, and 11-platform snippets.
              </p>
              <span className="flw-promo-cta">
                Explore /icons <ArrowRight size={14} aria-hidden="true" />
              </span>
            </Link>

            <Link to="/styles" onPointerEnter={prefetchStylesWorkspace} className="flw-promo-card">
              <div className="flw-promo-head">
                <span className="flw-gloss-badge" aria-hidden="true">
                  <Palette size={18} />
                </span>
                <h3>Styles</h3>
              </div>
              <p>
                {STYLE_BRAND_COUNT} measured brand design systems with live color tokens, typography scales, CSS variables, and downloadable DESIGN.md specs.
              </p>
              <span className="flw-promo-cta">
                Explore /styles <ArrowRight size={14} aria-hidden="true" />
              </span>
            </Link>
          </div>
        </section>

        {/* ── 10. Visible FAQ (exact parity with vite-seo.mjs index.html) ── */}
        <section id="faq" aria-labelledby="flw-faq-heading" className="flw-faq-section">
          <div className="flw-section-head">
            <h2 id="flw-faq-heading" className="flw-h2">Questions, answered</h2>
            <p className="flw-section-sub">Common questions about licensing, frameworks, AI prompts, and icons.</p>
          </div>
          <div className="flw-faq-list">
            {buildFaq({
              count: COMPONENT_COUNT,
              categories: CATEGORY_NAMES,
              iconCount: ICON_COUNT,
              iconSets: ICON_SET_COUNT,
              iconStyles: ICON_STYLE_COUNT,
              iconAnimatedCount: ICON_ANIMATED_COUNT,
              elementCount: HTML_ELEMENT_COUNT,
            }).map(({ q, a }) => (
              <details key={q} className="flw-faq-item">
                <summary className="flw-faq-q">{q}</summary>
                <p className="flw-faq-a">{a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      {/* ── Rewamp-UI Bayer-Dithered Valley Footer ── */}
      <DitherFooter
        word="flawik"
        legal={`© ${new Date().getFullYear()} Flawik. MIT licensed.`}
        links={FOOTER_LINKS}
      />
    </div>
  );
}

export default LandingPage;
