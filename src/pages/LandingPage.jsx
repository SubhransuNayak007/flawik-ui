import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
  Boxes,
  Check,
  Code2,
  Copy,
  Github,
  Layers,
  LayoutGrid,
  Moon,
  Palette,
  Search,
  Shapes,
  Sparkles,
  Sun,
} from 'lucide-react';

import '../styles/flawik-home.css';

import {
  CATEGORY_COUNT,
  CATEGORY_COUNTS,
  COMPONENT_COUNT,
  HTML_ELEMENT_COUNT,
  ICON_COUNT,
  ICON_SET_COUNT,
  ICON_STYLE_COUNT,
  REPO_URL,
  STYLE_BRAND_COUNT,
} from '../lib/catalogStats';
import { prefetchComponentsWorkspace, prefetchIconsWorkspace } from '../components/icons/iconCache';
import { prefetchStylesWorkspace } from '../components/styles/stylesCache';
import MobileGlassNav from '../components/landing/MobileGlassNav';
import HeroUiShowcase from '../components/landing/HeroUiShowcase';
import LiveElementsPlayground from '../components/landing/LiveElementsPlayground';
import AgentDemo from '../components/landing/AgentDemo';
import { DitherFooter } from '../components/landing/DitherFooter';
import { getSiteTheme, setSiteTheme, SITE_THEME_EVENT } from '../lib/siteTheme';
import { applyMeta, homeMeta } from '../lib/pageMeta';

const TOTAL_UI_ELEMENTS = COMPONENT_COUNT + HTML_ELEMENT_COUNT;

const catCount = (id) => CATEGORY_COUNTS[id] ?? 0;

const MOCKUP_SIDEBARS = [
  {
    name: 'Flawik UI',
    badgeIcon: LayoutGrid,
    to: '/components',
    search: 'Search UI',
    items: [
      { label: 'All elements', count: TOTAL_UI_ELEMENTS.toLocaleString(), active: true },
      { label: 'Animated React', count: COMPONENT_COUNT },
      { label: 'Liquid Glass', count: catCount('liquid-glass') },
      { label: 'App Widgets', count: catCount('app-widgets') },
      { label: 'Cards', count: catCount('cards') },
      { label: 'Backgrounds', count: catCount('bgs') },
      { label: 'Buttons', count: catCount('buttons') },
      { label: 'Text Effects', count: catCount('text-effects') },
      { label: 'UI for AI', count: catCount('ai-ui') },
      { label: 'Navbars', count: catCount('navbars') },
    ],
  },
  {
    name: 'Icons',
    badgeIcon: Shapes,
    to: '/icons',
    search: 'Search icons',
    items: [
      { label: 'Solar', count: '10,157', active: true },
      { label: 'Phosphor', count: '9,072' },
      { label: 'Tabler', count: '7,096' },
      { label: 'Hugeicons', count: '6,143' },
      { label: 'Simple Icons', count: '3,480' },
      { label: 'Lucide', count: '2,215' },
      { label: 'Bootstrap', count: '2,078' },
      { label: 'Vadivam', count: '2,070' },
      { label: 'Iconoir', count: '1,671' },
      { label: 'Heroicons', count: '1,288' },
    ],
  },
  {
    name: 'HTML & CSS',
    badgeIcon: Code2,
    to: '/components?set=u-buttons',
    search: 'Search CSS',
    items: [
      { label: 'Buttons', count: '1,030', active: true },
      { label: 'Loaders', count: '668' },
      { label: 'Cards', count: '540' },
      { label: 'Toggle Switches', count: '223' },
      { label: 'Inputs', count: '183' },
      { label: 'Checkboxes', count: '149' },
      { label: 'Forms', count: '119' },
      { label: 'Patterns', count: '86' },
      { label: 'Radio Buttons', count: '83' },
      { label: 'Tooltips', count: '42' },
    ],
  },
  {
    name: 'Motion & AI',
    badgeIcon: Bot,
    to: '/components/marbled-fluid-orb',
    search: 'Search AI UI',
    items: [
      { label: 'Marbled Fluid Orb', active: true },
      { label: 'Particle Morph Orb' },
      { label: 'Agent Thinking' },
      { label: 'Composer Loader' },
      { label: 'Agent Stream Log' },
      { label: 'Liquid Message' },
      { label: 'Dither Effort' },
      { label: 'Liquid Effort' },
      { label: 'Animated Beam' },
      { label: 'Scramble Text' },
    ],
  },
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
    desc: `${COMPONENT_COUNT} animated React components alongside ${HTML_ELEMENT_COUNT.toLocaleString()} curated pure HTML & CSS buttons, loaders, cards, and switches.`,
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
  { id: 'all', label: 'All', cmd: 'npx flawik add --all', note: `Pulls all ${COMPONENT_COUNT} React components into your project at once.` },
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
  { label: 'Icons', to: '/icons' },
  { label: 'Styles', to: '/styles' },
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
          <p style={{ gridColumn: '1 / -1', textAlign: 'center', opacity: 0.75, padding: '24px 0' }}>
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

  const handleToggleTheme = () => {
    const current = theme === 'light' || theme === 'dark' ? theme : getSiteTheme();
    const next = current === 'dark' ? 'light' : 'dark';
    setTheme(next);
    setSiteTheme(next);
  };

  const isLight = theme === 'light';
  const logoSrc = isLight ? '/logos/flawik-mark.svg' : '/logos/flawik-mark-light.svg';
  const cli = CLI_TABS.find((t) => t.id === cliId) || CLI_TABS[0];
  const categoryCount = CATEGORY_COUNT;

  return (
    <div className="flw-home" data-theme={isLight ? 'light' : 'dark'}>
      {/* Mobile-only floating frosted-glass pill navigation (< 768px) */}
      <MobileGlassNav isLight={isLight} logoSrc={logoSrc} onToggleTheme={handleToggleTheme} />

      {/* Desktop Top Header (>= 768px) */}
      <header className="flw-nav">
        <div className="flw-home-shell flw-nav-inner">
          <Link to="/" className="flw-brand" aria-label="Flawik home">
            <img src={logoSrc} alt="" className="flw-brand-mark" />
            <span className="flw-brand-text">Flawik</span>
          </Link>

          <nav aria-label="Primary" className="flw-nav-links">
            <Link to="/components" onPointerEnter={prefetchComponentsWorkspace} className="flw-nav-link">
              Elements
            </Link>
            <Link to="/icons" onPointerEnter={prefetchIconsWorkspace} className="flw-nav-link">
              Icons
            </Link>
            <Link to="/styles" onPointerEnter={prefetchStylesWorkspace} className="flw-nav-link">
              Styles
            </Link>
            <Link to="/icons/animated" onPointerEnter={prefetchIconsWorkspace} className="flw-nav-link">
              Animated
            </Link>
            <Link to="/components/documentation" className="flw-nav-link">
              Docs
            </Link>
            <Link to="/attributions" className="flw-nav-link">
              License
            </Link>
          </nav>

          <div className="flw-nav-right">
            <button
              type="button"
              onClick={handleToggleTheme}
              aria-label={`Switch to ${isLight ? 'dark' : 'light'} theme`}
              title={`Switch to ${isLight ? 'dark' : 'light'} theme`}
              className="flw-theme-btn"
            >
              {isLight ? <Moon size={15} /> : <Sun size={15} />}
            </button>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flw-pill-split"
              aria-label="Flawik source repository and MIT license"
            >
              <span className="flw-pill-seg">
                <Github size={15} aria-hidden="true" />
              </span>
              <span className="flw-pill-div" aria-hidden="true" />
              <span className="flw-pill-seg">MIT</span>
            </a>
          </div>
        </div>
      </header>

      <main className="flw-home-shell flw-main">
        {/* ── 1. Hero + Live Interactive UI Elements Showcase ── */}
        <section className="flw-hero">
          <h1 className="flw-h1">
            Open-source UI elements and icons, ready for every platform.
          </h1>

          <p className="flw-subtitle">
            {COMPONENT_COUNT} animated React components, {HTML_ELEMENT_COUNT.toLocaleString()} pure HTML &amp; CSS elements, and {ICON_COUNT.toLocaleString()} icons across {ICON_STYLE_COUNT} styles. Find one, copy the code.
          </p>

          <div className="flw-cta-row">
            <Link
              to="/components"
              onPointerEnter={prefetchComponentsWorkspace}
              className="flw-btn flw-btn-primary"
            >
              <span>Browse UI elements</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link
              to="/icons"
              onPointerEnter={prefetchIconsWorkspace}
              className="flw-btn flw-btn-secondary"
            >
              Browse icons
            </Link>
          </div>

          <HeroUiShowcase isLight={isLight} onToggleTheme={handleToggleTheme} />
        </section>

        {/* ── 2. Four Tall Sidebar Mockups ── */}
        <section aria-label="Flawik workspaces" className="flw-sidebars-track">
          {MOCKUP_SIDEBARS.map((sb) => {
            const BadgeIcon = sb.badgeIcon;
            return (
              <Link key={sb.name} to={sb.to} className="flw-mockup">
                <div className="flw-mockup-head">
                  <span className="flw-mockup-badge" aria-hidden="true">
                    <BadgeIcon size={15} />
                  </span>
                  <span className="flw-mockup-name">{sb.name}</span>
                </div>
                <div className="flw-mockup-search">
                  <span className="flw-mockup-search-label">
                    <Search size={12} aria-hidden="true" />
                    {sb.search}
                  </span>
                  <span className="flw-mockup-kbd">⌘K</span>
                </div>
                <div className="flw-mockup-list">
                  {sb.items.map((it) => (
                    <div
                      key={it.label}
                      className={`flw-mockup-item ${it.active ? 'flw-mockup-item--active' : ''}`}
                    >
                      <span className="flw-mockup-item-label">{it.label}</span>
                      {it.count !== undefined && (
                        <span className="flw-mockup-count">{it.count}</span>
                      )}
                    </div>
                  ))}
                </div>
              </Link>
            );
          })}
        </section>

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

        {/* ── 5. Features 2x2 Grid ── */}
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

        {/* ── 6. Premium Interactive Coding Agent Demo ── */}
        <AgentDemo />

        {/* ── 7. Add With One Command ── */}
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
            <Link to="/components" className="flw-btn flw-btn-primary">
              Open UI elements
            </Link>
            <Link to="/components/documentation" className="flw-btn flw-btn-secondary">
              Read the docs
            </Link>
          </div>
        </section>

        {/* ── 8. Flanked Divider + 3-Up Workspace Cards ── */}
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
                {COMPONENT_COUNT} animated React components across {categoryCount} categories, plus {HTML_ELEMENT_COUNT.toLocaleString()} pure HTML &amp; CSS buttons, loaders, cards, and switches.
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
