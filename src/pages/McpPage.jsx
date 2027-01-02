import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Copy, Cpu, Layers, Palette, Shapes, Terminal } from 'lucide-react';

import '../styles/flawik-home.css';

import {
  COMPONENT_COUNT,
  HTML_ELEMENT_COUNT,
  ICON_ANIMATED_COUNT,
  ICON_COUNT,
  ICON_SET_COUNT,
  REPO_URL,
  STYLE_BRAND_COUNT,
} from '../lib/catalogStats';
import { applyMeta, mcpMeta } from '../lib/pageMeta';
import { getSiteTheme, SITE_THEME_EVENT } from '../lib/siteTheme';
import { turnThemeWithSweep } from '../lib/liquidThemeTurn';
import RollNavBar from '../components/landing/RollNavBar';
import MobileGlassNav from '../components/landing/MobileGlassNav';
import { DitherFooter } from '../components/landing/DitherFooter';

const MCP_TOOLS = [
  { group: 'Overview', name: 'flawik_overview', desc: 'Exact counts and summaries across React components, HTML/CSS elements, icons, and animations.' },
  { group: 'React UI', name: 'flawik_list_components', desc: 'Paginated browse of React UI components with optional category filter.' },
  { group: 'React UI', name: 'flawik_search_components', desc: 'Ranked search across titles, slugs, categories, docs, props, and dependencies.' },
  { group: 'React UI', name: 'flawik_get_component', desc: 'Full docs, interaction, props, usage, AI build prompt, deps, and source files.' },
  { group: 'HTML & CSS', name: 'flawik_list_element_categories', desc: 'All 11 pure HTML & CSS element categories with live counts.' },
  { group: 'HTML & CSS', name: 'flawik_search_elements', desc: 'Ranked search across standalone HTML/CSS widgets with category filtering.' },
  { group: 'HTML & CSS', name: 'flawik_get_element', desc: 'Full standalone HTML, CSS, author, tags, and license for one element.' },
  { group: 'DESIGN.md', name: 'flawik_list_style_categories', desc: 'All 14 design style categories with exact counts and CC BY 4.0 attribution.' },
  { group: 'DESIGN.md', name: 'flawik_search_styles', desc: 'Search measured brand design systems by name, host, font, category, or theme.' },
  { group: 'DESIGN.md', name: 'flawik_get_style', desc: 'Tokens, CSS variables, and raw DESIGN.md markdown for one brand host.' },
  { group: 'Icons', name: 'flawik_list_icon_sets', desc: `All ${ICON_SET_COUNT} icon sets with stroke defaults, multicolor flags, and license notices.` },
  { group: 'Icons', name: 'flawik_search_icons', desc: 'Concept-expanded ranked search across icons, grouped by shape.' },
  { group: 'Icons', name: 'flawik_get_icon', desc: 'Sanitized SVG plus copy-ready code for 11 platforms including SwiftUI, Flutter, and Compose.' },
  { group: 'Icons', name: 'flawik_list_icon_animations', desc: 'All 10 Solar WAAPI micro-animations plus playMotion and bakeMotion usage.' },
  { group: 'Mobile', name: 'flawik_list_mobile_patterns', desc: 'List interactive iOS, Android, React Native, and Flutter mobile web-twin patterns.' },
  { group: 'Mobile', name: 'flawik_get_mobile_pattern', desc: 'Fetch a mobile pattern with platform excerpts, tags, and license provenance.' },
  { group: 'Mobile', name: 'flawik_get_mobile_tokens', desc: 'Retrieve W3C DTCG mobile design token sets (iOS Liquid Glass, Material 3 Expressive).' },
  { group: 'Mobile', name: 'flawik_search_mobile_guides', desc: 'Search 200 mobile app DESIGN.md guides across iOS, Android, and Expo.' },
  { group: 'Mobile', name: 'flawik_get_mobile_guide', desc: 'Fetch a mobile guide overview, SwiftUI, Android, or Expo markdown spec.' },
];

const MCP_RESOURCES = [
  'flawik://overview',
  'flawik://components/{slug}',
  'flawik://elements/{slug}',
  'flawik://styles/{host}',
  'flawik://styles/{host}/DESIGN.md',
  'flawik://icons/{set}/{name}',
];

const MCP_PROMPTS = [
  { name: 'flawik_build_component', desc: 'Prompt with slug autocomplete to build a React component from scratch.' },
  { name: 'flawik_apply_style', desc: 'Prompt with brand host autocomplete to apply measured DESIGN.md tokens.' },
  { name: 'flawik_pick_icon', desc: 'Prompt enforcing consistent stroke widths and license credits.' },
];

const INSTALL_SNIPPETS = {
  claude: {
    label: 'Claude Code',
    cmd: 'claude mcp add flawik -- node /path/to/flawik-ui/mcp/dist/index.js',
    note: 'Run npm run mcp:build from your local clone first. No account or API key required.',
  },
  cursor: {
    label: 'Cursor / Desktop',
    cmd: '{\n  "mcpServers": {\n    "flawik": {\n      "command": "node",\n      "args": ["/path/to/flawik-ui/mcp/dist/index.js"]\n    }\n  }\n}',
    note: 'Paste into your MCP client config after running npm run mcp:build.',
  },
  http: {
    label: 'Streamable HTTP',
    cmd: 'npm run mcp:build\nTRANSPORT=http PORT=3100 node mcp/dist/index.js',
    note: 'Stateless localhost server at http://127.0.0.1:3100/mcp with DNS rebinding checks.',
  },
};

const FOOTER_LINKS = [
  { label: 'UI Elements', to: '/components' },
  { label: 'Icons', to: '/icons' },
  { label: 'Styles', to: '/styles' },
  { label: 'Mobile', to: '/mobile' },
  { label: 'MCP', to: '/mcp' },
  { label: 'Docs', to: '/components/documentation' },
  { label: 'Attributions', to: '/attributions' },
  { label: 'GitHub', href: REPO_URL },
];

export function McpPage() {
  const [theme, setTheme] = useState(() => getSiteTheme());
  const [tab, setTab] = useState('claude');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    applyMeta(mcpMeta(COMPONENT_COUNT, HTML_ELEMENT_COUNT, ICON_COUNT, STYLE_BRAND_COUNT));
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    const onTheme = (e) => {
      if (e.detail?.theme === 'light' || e.detail?.theme === 'dark') setTheme(e.detail.theme);
    };
    window.addEventListener(SITE_THEME_EVENT, onTheme);
    return () => window.removeEventListener(SITE_THEME_EVENT, onTheme);
  }, []);

  const handleToggleTheme = (control) => {
    const current = theme === 'light' || theme === 'dark' ? theme : getSiteTheme();
    turnThemeWithSweep(current === 'dark' ? 'light' : 'dark', control instanceof Element ? control : null, setTheme);
  };

  const snippet = INSTALL_SNIPPETS[tab];
  const isLight = theme === 'light';

  const onCopy = () => {
    navigator.clipboard?.writeText(snippet.cmd).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    }).catch(() => {});
  };

  return (
    <div className="flw-home" data-theme={isLight ? 'light' : 'dark'}>
      <MobileGlassNav isLight={isLight} onToggleTheme={handleToggleTheme} />
      <RollNavBar isLight={isLight} onToggleTheme={handleToggleTheme} />

      <main className="flw-home-shell flw-main">
        <section className="flw-hero">
          <h1 className="flw-h1 flw-h1--upgraded">
            Flawik MCP Server for{' '}
            <span className="flw-chrome-text">AI coding agents.</span>
          </h1>
          <p className="flw-subtitle">
            Give Claude Code, Cursor, Windsurf, or Claude Desktop direct local access to {COMPONENT_COUNT.toLocaleString()} React components, {HTML_ELEMENT_COUNT.toLocaleString()} pure HTML &amp; CSS elements, {ICON_COUNT.toLocaleString()} multi-platform icons, {STYLE_BRAND_COUNT} measured DESIGN.md brand systems, and mobile design systems across 19 tools and 3 prompts.
          </p>
          <div className="flw-cta-row">
            <a href="#setup" className="flw-metal-pill">
              <span>Quick setup</span>
              <ArrowRight size={15} aria-hidden="true" />
            </a>
            <Link to="/components" className="flw-glass-pill">
              Browse UI elements
            </Link>
          </div>
        </section>

        <dl aria-label="Catalog coverage" className="flw-stats">
          <div className="flw-stat">
            <dt>MCP tools</dt>
            <dd>19</dd>
          </div>
          <div className="flw-stat">
            <dt>UI elements</dt>
            <dd>{(COMPONENT_COUNT + HTML_ELEMENT_COUNT).toLocaleString()}</dd>
          </div>
          <div className="flw-stat">
            <dt>icons</dt>
            <dd>{ICON_COUNT.toLocaleString()}</dd>
          </div>
          <div className="flw-stat">
            <dt>DESIGN.md brands</dt>
            <dd>{STYLE_BRAND_COUNT}</dd>
          </div>
        </dl>

        <section id="setup" aria-label="Connect Flawik MCP server" className="flw-cli-section">
          <div className="flw-section-head">
            <h2 className="flw-h2">Connect in under a minute</h2>
            <p className="flw-section-sub">
              Runs locally from the MIT-licensed repository over stdio or stateless Streamable HTTP. Zero accounts, zero telemetry.
            </p>
          </div>

          <div className="flw-card flw-cli-card">
            <div className="flw-cli-tabs">
              <div role="tablist" aria-label="MCP client" className="flw-tab-well">
                {Object.entries(INSTALL_SNIPPETS).map(([id, item]) => (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={tab === id}
                    onClick={() => { setTab(id); setCopied(false); }}
                    className="flw-tab-btn"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flw-term">
              <div className="flw-term-head">
                <span className="flw-term-title">{snippet.label}</span>
                <button
                  type="button"
                  onClick={onCopy}
                  aria-label={copied ? 'Copied' : 'Copy configuration'}
                  className="flw-copy-icon"
                  data-copied={copied ? 'true' : 'false'}
                >
                  <span className="flw-copy-swap">
                    <Copy size={15} className="flw-copy-glyph flw-copy-glyph--a" aria-hidden="true" />
                    <Check size={15} className="flw-copy-glyph flw-copy-glyph--b" aria-hidden="true" />
                  </span>
                </button>
              </div>
              <div className="flw-etched-rule" />
              <pre className="flw-term-pre">{snippet.cmd}</pre>
            </div>
            <p className="flw-cli-note">{snippet.note}</p>
          </div>
        </section>

        <section aria-label="MCP capabilities" className="flw-features">
          <div className="flw-feature">
            <span className="flw-gloss-badge" aria-hidden="true"><Terminal size={18} /></span>
            <div>
              <h3>Source &amp; build prompts</h3>
              <p>Fetch standalone JSX/TSX, props, usage snippets, dependencies, and build-from-scratch prompts for {COMPONENT_COUNT.toLocaleString()} React components.</p>
            </div>
          </div>
          <div className="flw-feature">
            <span className="flw-gloss-badge" aria-hidden="true"><Palette size={18} /></span>
            <div>
              <h3>Measured DESIGN.md systems</h3>
              <p>Query {STYLE_BRAND_COUNT} real websites for colors, typography scales, spacing, radii, CSS variables, and raw DESIGN.md markdown.</p>
            </div>
          </div>
          <div className="flw-feature">
            <span className="flw-gloss-badge" aria-hidden="true"><Shapes size={18} /></span>
            <div>
              <h3>11-platform icon export</h3>
              <p>Concept-expanded search across {ICON_COUNT.toLocaleString()} icons ({ICON_ANIMATED_COUNT.toLocaleString()} animated pack icons + 10 Solar WAAPI motions) with attribution credits.</p>
            </div>
          </div>
          <div className="flw-feature">
            <span className="flw-gloss-badge" aria-hidden="true"><Cpu size={18} /></span>
            <div>
              <h3>Local mtime auto-reload</h3>
              <p>TypeScript MCP SDK v2 server reads manifests directly from disk with zero network round-trips and automatic cache invalidation.</p>
            </div>
          </div>
        </section>

        <section aria-label="19 MCP tools" className="flw-mcp-list">
          <div className="flw-section-head">
            <h2 className="flw-h2">19 MCP tools</h2>
            <p className="flw-section-sub">Every catalog exposed cleanly through typed Zod v4 schemas.</p>
          </div>
          <div className="flw-mcp-grid">
            {MCP_TOOLS.map((tool) => (
              <div key={tool.name} className="flw-mcp-item">
                <div className="flw-mcp-item-head">
                  <code className="flw-inline-code">{tool.name}</code>
                  <span className="flw-mcp-group">{tool.group}</span>
                </div>
                <p>{tool.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-label="Resources and prompts" className="flw-mcp-list">
          <div className="flw-section-head">
            <h2 className="flw-h2">6 resources and 3 prompts</h2>
            <p className="flw-section-sub">Direct URI templates plus autocomplete prompts for consistent UI generation.</p>
          </div>
          <div className="flw-mcp-grid">
            {MCP_PROMPTS.map((p) => (
              <div key={p.name} className="flw-mcp-item">
                <code className="flw-inline-code">{p.name}</code>
                <p>{p.desc}</p>
              </div>
            ))}
            <div className="flw-mcp-item">
              <div className="flw-mcp-item-head">
                <Layers size={14} aria-hidden="true" />
                <span className="flw-mcp-group">Resource URIs</span>
              </div>
              <p className="flw-mcp-uris">{MCP_RESOURCES.join('\n')}</p>
            </div>
          </div>
        </section>
      </main>

      <DitherFooter
        word="flawik"
        legal={`© ${new Date().getFullYear()} Flawik. MIT licensed.`}
        links={FOOTER_LINKS}
      />
    </div>
  );
}

export default McpPage;
