import React, { useEffect, useMemo, useState } from 'react';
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
  MousePointerClick,
  Search,
  Shapes,
  Sparkles,
  Terminal,
} from 'lucide-react';

import '../styles/flawik-home.css';

import { categories } from '../components/docsRegistry';
import { COMPONENT_COUNT, ICON_COUNT, ICON_SET_COUNT, ICON_STYLE_COUNT, REPO_URL } from '../components/landing/galleryData';
import { loadManifest, loadShard, prefetchComponentsWorkspace, prefetchIconsWorkspace } from '../components/icons/iconCache';
import { applyMeta, homeMeta } from '../lib/pageMeta';

const HTML_ELEMENT_COUNT = 3144;
const TOTAL_UI_ELEMENTS = COMPONENT_COUNT + HTML_ELEMENT_COUNT;

const MOCKUP_SIDEBARS = [
  {
    name: 'Flawik UI',
    badgeIcon: LayoutGrid,
    to: '/components',
    search: 'Search UI',
    items: [
      { label: 'All elements', count: TOTAL_UI_ELEMENTS.toLocaleString(), active: true },
      { label: 'Animated React', count: COMPONENT_COUNT },
      { label: 'UI for AI', count: 15 },
      { label: 'Backgrounds', count: 9 },
      { label: 'Buttons', count: 8 },
      { label: 'Toggles', count: 7 },
      { label: 'Charts', count: 6 },
      { label: 'Loaders', count: 4 },
      { label: 'Navbars', count: 9 },
      { label: 'Cards', count: 11 },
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
    title: '3,215 live UI elements',
    desc: '71 animated React components alongside 3,144 curated pure HTML & CSS buttons, loaders, cards, and switches.',
  },
  {
    Icon: Shapes,
    title: '21 open-source icon sets',
    desc: '53,448 icons across 45 styles with live size, stroke, and color controls plus copy snippets for 11 platforms.',
  },
  {
    Icon: Sparkles,
    title: 'AI prompts included',
    desc: 'Every element carries a build-from-scratch Markdown prompt ready for Claude Code, Cursor, or any coding agent.',
  },
];

const AGENT_PLATFORMS = [
  'React 19', 'Next.js', 'Vite', 'Tailwind v4', 'Vue', 'Svelte', 'Angular', 'SwiftUI', 'Flutter', 'Android',
];

const AGENT_DEMOS = [
  {
    id: 'segmented',
    label: 'Segmented control',
    prompt: 'Add a spring-animated segmented control to switch workspace views.',
    cmd: 'npx flawik add segmented-control',
    file: 'SegmentedControl.tsx',
    note: 'Copied to src/components/ui/SegmentedControl.tsx with framer-motion spring indicator.',
    code: [
      { kind: 'kw', text: 'import ' },
      { kind: 'plain', text: 'SegmentedControl ' },
      { kind: 'kw', text: 'from ' },
      { kind: 'str', text: '"@/components/ui/SegmentedControl"' },
      { kind: 'plain', text: '\n\n' },
      { kind: 'kw', text: 'export function ' },
      { kind: 'fn', text: 'ViewToggle' },
      { kind: 'plain', text: '() {\n  ' },
      { kind: 'kw', text: 'return ' },
      { kind: 'plain', text: '<SegmentedControl ' },
      { kind: 'pk', text: 'options' },
      { kind: 'plain', text: '={[ ' },
      { kind: 'str', text: '"Elements"' },
      { kind: 'plain', text: ', ' },
      { kind: 'str', text: '"Icons"' },
      { kind: 'plain', text: ' ]} />\n}' },
    ],
  },
  {
    id: 'beam',
    label: 'Border beam button',
    prompt: 'Add a monochrome pill CTA button with an orbiting blue beam rim.',
    cmd: 'npx flawik add border-beam-button',
    file: 'BorderBeamButton.tsx',
    note: 'Uses a pure CSS conic-gradient ring animated on the GPU compositor.',
    code: [
      { kind: 'kw', text: 'import ' },
      { kind: 'plain', text: 'BorderBeamButton ' },
      { kind: 'kw', text: 'from ' },
      { kind: 'str', text: '"@/components/ui/BorderBeamButton"' },
      { kind: 'plain', text: '\n\n' },
      { kind: 'kw', text: 'export function ' },
      { kind: 'fn', text: 'HeroCTA' },
      { kind: 'plain', text: '() {\n  ' },
      { kind: 'kw', text: 'return ' },
      { kind: 'plain', text: '<BorderBeamButton>' },
      { kind: 'str', text: 'Inspect component' },
      { kind: 'plain', text: '</BorderBeamButton>\n}' },
    ],
  },
  {
    id: 'switch',
    label: '3D power switch',
    prompt: 'Give me the pure HTML & CSS 3D power toggle with zero JavaScript.',
    cmd: 'Open /components/u-toggles-3d-power-switch',
    file: 'power-switch.html',
    note: 'Runs natively with :checked and smooth cubic-bezier transitions.',
    code: [
      { kind: 'plain', text: '<label ' },
      { kind: 'pk', text: 'class' },
      { kind: 'plain', text: '=' },
      { kind: 'str', text: '"switch"' },
      { kind: 'plain', text: '>\n  <input ' },
      { kind: 'pk', text: 'role' },
      { kind: 'plain', text: '=' },
      { kind: 'str', text: '"switch"' },
      { kind: 'plain', text: ' ' },
      { kind: 'pk', text: 'type' },
      { kind: 'plain', text: '=' },
      { kind: 'str', text: '"checkbox"' },
      { kind: 'plain', text: ' />\n  <span ' },
      { kind: 'pk', text: 'class' },
      { kind: 'plain', text: '=' },
      { kind: 'str', text: '"switch__bg"' },
      { kind: 'plain', text: ' />\n</label>' },
    ],
  },
  {
    id: 'icon',
    label: 'Solar bell icon',
    prompt: 'Copy a Solar Linear bell icon as React TSX at 24px with stroke 1.5.',
    cmd: 'Open /icons → Solar → Linear → bell',
    file: 'Bell.tsx',
    note: 'Includes SVG, React, Vue, Svelte, Angular, SwiftUI, Flutter, Android & Markdown.',
    code: [
      { kind: 'kw', text: 'import ' },
      { kind: 'plain', text: '{ Bell } ' },
      { kind: 'kw', text: 'from ' },
      { kind: 'str', text: '"@flawik/icons-react"' },
      { kind: 'plain', text: '\n\n' },
      { kind: 'kw', text: 'export function ' },
      { kind: 'fn', text: 'Notice' },
      { kind: 'plain', text: '() {\n  ' },
      { kind: 'kw', text: 'return ' },
      { kind: 'plain', text: '<Bell ' },
      { kind: 'pk', text: 'size' },
      { kind: 'plain', text: '={24} ' },
      { kind: 'pk', text: 'strokeWidth' },
      { kind: 'plain', text: '={1.5} />\n}' },
    ],
  },
];

const CLI_TABS = [
  { id: 'npx', label: 'npx', cmd: 'npx flawik add segmented-control', note: 'Copies the component file, sibling CSS, and prints required packages.' },
  { id: 'pnpm', label: 'pnpm', cmd: 'pnpm dlx flawik add liquid-todo', note: 'Works seamlessly in pnpm workspaces with zero global install.' },
  { id: 'yarn', label: 'yarn', cmd: 'yarn dlx flawik add growth-chart', note: 'Drops source directly into src/components/ui/.' },
  { id: 'bun', label: 'bun', cmd: 'bunx flawik add soft-aurora', note: 'Fastest way to scaffold WebGL shaders and interactive demos.' },
  { id: 'all', label: 'All', cmd: 'npx flawik add --all', note: 'Pulls all 71 React components into your project at once.' },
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

function CopyBtn({ text, label = 'Copy code' }) {
  const [ok, setOk] = useState(false);
  const onCopy = () => {
    navigator.clipboard?.writeText(text).then(() => {
      setOk(true);
      setTimeout(() => setOk(false), 1400);
    }).catch(() => {});
  };
  return (
    <button type="button" onClick={onCopy} aria-label={label} title={label} className="flw-copy-icon">
      {ok ? <Check size={15} color="#75ffd3" /> : <Copy size={15} />}
    </button>
  );
}

function LiveSolarShowcase() {
  const [manifest, setManifest] = useState(null);
  const [styleId, setStyleId] = useState('linear');
  const [icons, setIcons] = useState([]);
  const [copiedIcon, setCopiedIcon] = useState('');

  useEffect(() => {
    let alive = true;
    loadManifest()
      .then((m) => alive && setManifest(m))
      .catch(() => {});
    return () => { alive = false; };
  }, []);

  const solarSet = useMemo(
    () => manifest?.sets?.find((s) => s.id === 'solar') || null,
    [manifest]
  );

  useEffect(() => {
    if (!solarSet) return undefined;
    const style = solarSet.styles.find((st) => st.id === styleId) || solarSet.styles[0];
    if (!style?.file) return undefined;
    let alive = true;
    loadShard(style.file)
      .then((list) => {
        if (alive) setIcons(list.slice(0, 30));
      })
      .catch(() => {});
    return () => { alive = false; };
  }, [solarSet, styleId]);

  const handleCopyIcon = (icon) => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">${icon.body}</svg>`;
    navigator.clipboard?.writeText(svg).then(() => {
      setCopiedIcon(icon.name);
      setTimeout(() => setCopiedIcon(''), 1200);
    }).catch(() => {});
  };

  return (
    <section aria-label="Interactive Solar style showcase" className="flw-showcase">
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
              className="flw-tab-btn"
            >
              {st.label}
            </button>
          ))}
        </div>
      </div>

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
    </section>
  );
}

export function LandingPage() {
  const [demoId, setDemoId] = useState(AGENT_DEMOS[0].id);
  const [cliId, setCliId] = useState(CLI_TABS[0].id);

  useEffect(() => applyMeta(homeMeta(COMPONENT_COUNT, ICON_COUNT)), []);

  const demo = AGENT_DEMOS.find((d) => d.id === demoId) || AGENT_DEMOS[0];
  const cli = CLI_TABS.find((t) => t.id === cliId) || CLI_TABS[0];

  const categoryCount = categories.length;

  return (
    <div className="flw-home">
      {/* ── Top Header ── */}
      <header className="flw-nav">
        <div className="flw-home-shell flw-nav-inner">
          <Link to="/" className="flw-brand" aria-label="Flawik home">
            <img src="/logos/White-Butterfly.svg" alt="" className="flw-brand-mark" />
            <span className="flw-brand-text">flawik</span>
          </Link>

          <nav aria-label="Primary" className="flw-nav-links">
            <Link to="/components" onPointerEnter={prefetchComponentsWorkspace} className="flw-nav-link">
              Elements
            </Link>
            <Link to="/icons" onPointerEnter={prefetchIconsWorkspace} className="flw-nav-link">
              Icons
            </Link>
            <Link to="/icons/animated" onPointerEnter={prefetchIconsWorkspace} className="flw-nav-link">
              Animated
            </Link>
            <Link to="/components/documentation" className="flw-nav-link flw-nav-link--sm-up">
              Docs
            </Link>
            <Link to="/attributions" className="flw-nav-link hidden sm:inline">
              License
            </Link>
          </nav>

          <div className="flw-nav-right">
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
        {/* ── 1. Hero ── */}
        <section className="flw-hero">
          <span className="flw-announce">
            {ICON_SET_COUNT} icon sets, {ICON_COUNT.toLocaleString()} icons, {TOTAL_UI_ELEMENTS.toLocaleString()} UI elements
          </span>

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
                  <span style={{ fontSize: 13.5, fontWeight: 600 }}>{sb.name}</span>
                </div>
                <div className="flw-mockup-search">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <Search size={12} aria-hidden="true" />
                    {sb.search}
                  </span>
                  <span style={{ fontFamily: 'var(--fh-mono)', fontSize: 10 }}>⌘K</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {sb.items.map((it) => (
                    <div
                      key={it.label}
                      className={`flw-mockup-item ${it.active ? 'flw-mockup-item--active' : ''}`}
                    >
                      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {it.label}
                      </span>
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

        {/* ── 4. Live Solar Style Showcase ── */}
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

        {/* ── 6. Interactive Coding Agent Demo ── */}
        <section aria-label="Works with your stack and coding agent" style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div className="flw-section-head">
            <h2 className="flw-h2">Works with your coding agent</h2>
            <p className="flw-section-sub">
              Pick a prompt, inspect the CLI command or source snippet, and drop it straight into your project.
            </p>
          </div>

          <ul aria-label="Supported frameworks" className="flw-stack-row">
            {AGENT_PLATFORMS.map((name) => (
              <li key={name} className="flw-stack-chip">{name}</li>
            ))}
          </ul>

          <div className="flw-agent-box">
            <div className="flw-agent-inner">
              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--fh-ink-80)' }}>
                {demo.prompt}
              </p>

              <div className="flw-card" style={{ marginTop: 14, overflow: 'hidden', background: '#111114' }}>
                <div className="flw-term-head">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                    <Terminal size={13} aria-hidden="true" />
                    terminal
                  </span>
                  <CopyBtn text={demo.cmd} label="Copy command" />
                </div>
                <div className="flw-etched-rule" />
                <pre className="flw-term-pre">
                  <span className="flw-syn-mint">$ </span>
                  {demo.cmd}
                </pre>
              </div>

              <p style={{ margin: '12px 0 10px', fontSize: 12.5, color: 'var(--fh-ink-50)' }}>
                {demo.note}
              </p>

              <div className="flw-card" style={{ overflow: 'hidden', background: '#111114' }}>
                <div className="flw-term-head">
                  <span>{demo.file}</span>
                  <CopyBtn text={demo.code.map((p) => p.text).join('')} label="Copy snippet" />
                </div>
                <div className="flw-etched-rule" />
                <pre className="flw-term-pre">
                  {demo.code.map((tok, i) => (
                    <span
                      key={i}
                      className={
                        tok.kind === 'kw'
                          ? 'flw-syn-violet'
                          : tok.kind === 'str'
                            ? 'flw-syn-mint'
                            : tok.kind === 'pk'
                              ? 'flw-syn-pink'
                              : undefined
                      }
                    >
                      {tok.text}
                    </span>
                  ))}
                </pre>
              </div>
            </div>

            <div className="flw-prompt-frame">
              <div className="flw-prompt-surface">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                  <span style={{ fontSize: 14, color: 'var(--fh-ink-35)' }}>Ask your agent</span>
                  <span
                    aria-hidden="true"
                    className="flw-btn-primary"
                    style={{ width: 28, height: 28, borderRadius: 7, display: 'grid', placeItems: 'center' }}
                  >
                    <MousePointerClick size={14} />
                  </span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {AGENT_DEMOS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={item.id === demoId}
                      onClick={() => setDemoId(item.id)}
                      className="flw-chip"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 7. Add With One Command ── */}
        <section aria-label="Install via CLI" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div className="flw-section-head">
            <h2 className="flw-h2">Add components in one command</h2>
            <p className="flw-section-sub">
              Use the bundled Flawik CLI with any package runner. No account, no locked package.
            </p>
          </div>

          <div className="flw-card" style={{ paddingTop: 14, overflow: 'hidden' }}>
            <div style={{ paddingInline: 20, paddingBottom: 14, overflowX: 'auto' }}>
              <div role="tablist" aria-label="Package runner" className="flw-tab-well" style={{ width: 'fit-content' }}>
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
                <span>terminal</span>
                <CopyBtn text={cli.cmd} label="Copy install command" />
              </div>
              <div className="flw-etched-rule" />
              <pre className="flw-term-pre">
                <span className="flw-syn-mint">$ </span>
                {cli.cmd}
              </pre>
            </div>

            <p style={{ margin: 0, padding: '14px 20px', fontSize: 13, lineHeight: 1.5, color: 'var(--fh-ink-50)' }}>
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

        {/* ── 8. Flanked Divider + 2-Up Workspace Cards ── */}
        <section aria-label="Explore Flawik workspaces" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="flw-flanked">
            <span className="flw-flanked-line" aria-hidden="true" />
            <span className="flw-flanked-label">Two focused workspaces</span>
            <span className="flw-flanked-line flw-flanked-line--r" aria-hidden="true" />
          </div>

          <div className="flw-promo-grid">
            <Link to="/components" onPointerEnter={prefetchComponentsWorkspace} className="flw-promo-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span className="flw-gloss-badge" aria-hidden="true">
                  <Boxes size={18} />
                </span>
                <h3 style={{ margin: 0, fontSize: 20, fontWeight: 600, letterSpacing: '-0.02em' }}>
                  UI Elements
                </h3>
              </div>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: 'var(--fh-ink-55)' }}>
                {COMPONENT_COUNT} animated React components across {categoryCount} categories, plus {HTML_ELEMENT_COUNT.toLocaleString()} pure HTML &amp; CSS buttons, loaders, cards, and switches.
              </p>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 600, color: 'var(--fh-ink)' }}>
                Explore /components <ArrowRight size={14} aria-hidden="true" />
              </span>
            </Link>

            <Link to="/icons" onPointerEnter={prefetchIconsWorkspace} className="flw-promo-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span className="flw-gloss-badge" aria-hidden="true">
                  <Shapes size={18} />
                </span>
                <h3 style={{ margin: 0, fontSize: 20, fontWeight: 600, letterSpacing: '-0.02em' }}>
                  Icons
                </h3>
              </div>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: 'var(--fh-ink-55)' }}>
                {ICON_COUNT.toLocaleString()} icons across {ICON_SET_COUNT} open-source sets and {ICON_STYLE_COUNT} styles, with live size, stroke, color controls, and 11-platform snippets.
              </p>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 600, color: 'var(--fh-ink)' }}>
                Explore /icons <ArrowRight size={14} aria-hidden="true" />
              </span>
            </Link>
          </div>
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="flw-home-shell flw-footer">
        <div className="flw-etched-rule" />

        <div className="flw-footer-grid">
          <div className="flw-footer-col">
            <h3>UI Elements</h3>
            <ul>
              <li><Link to="/components">All elements</Link></li>
              <li><Link to="/components/marbled-fluid-orb">UI for AI</Link></li>
              <li><Link to="/components/soft-aurora">Backgrounds</Link></li>
              <li><Link to="/components/border-beam-button">Buttons</Link></li>
              <li><Link to="/components/liquid-todo">Cards</Link></li>
            </ul>
          </div>

          <div className="flw-footer-col">
            <h3>HTML &amp; CSS</h3>
            <ul>
              <li><Link to="/components?set=u-buttons">Buttons</Link></li>
              <li><Link to="/components?set=u-loaders">Loaders</Link></li>
              <li><Link to="/components?set=u-cards">Cards</Link></li>
              <li><Link to="/components?set=u-toggles">Toggle Switches</Link></li>
              <li><Link to="/components?set=u-inputs">Inputs</Link></li>
            </ul>
          </div>

          <div className="flw-footer-col">
            <h3>Icon Sets</h3>
            <ul>
              <li><Link to="/icons">Solar (10,157)</Link></li>
              <li><Link to="/icons/phosphor">Phosphor (9,072)</Link></li>
              <li><Link to="/icons/tabler">Tabler (7,096)</Link></li>
              <li><Link to="/icons/hugeicons">Hugeicons (6,143)</Link></li>
              <li><Link to="/icons/lucide">Lucide (2,215)</Link></li>
            </ul>
          </div>

          <div className="flw-footer-col">
            <h3>Reference</h3>
            <ul>
              <li><Link to="/components/documentation">Documentation</Link></li>
              <li><Link to="/icons/animated">Animated icons</Link></li>
              <li><Link to="/icons/svgl">SVGL Brands</Link></li>
              <li><Link to="/icons/flag-icons">Flag Icons</Link></li>
            </ul>
          </div>

          <div className="flw-footer-col">
            <h3>Project</h3>
            <ul>
              <li><Link to="/attributions">Attributions</Link></li>
              <li><Link to="/attributions">MIT License</Link></li>
              <li><a href={REPO_URL} target="_blank" rel="noopener noreferrer">GitHub</a></li>
            </ul>
          </div>
        </div>

        <div className="flw-etched-rule" />

        <div className="flw-footer-meta">
          <span>© 2026 Flawik — MIT License</span>
          <span style={{ color: 'var(--fh-ink-50)', fontVariantNumeric: 'tabular-nums' }}>
            {(TOTAL_UI_ELEMENTS + ICON_COUNT).toLocaleString()} open-source assets
          </span>
          <span>Copy source, own it.</span>
        </div>
      </footer>

      {/* ── Architectural Dashed Grid Watermark with Flawik Butterfly ── */}
      <div aria-hidden="true" className="flw-watermark-wrap">
        <div className="flw-watermark-grid" />
        <img src="/logos/White-Butterfly.svg" alt="" className="flw-watermark-mark" />
      </div>
    </div>
  );
}

expo