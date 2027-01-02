import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import '../styles/flawik-home.css';

import {
  COMPONENT_COUNT,
  HTML_ELEMENT_COUNT,
  ICON_COUNT,
  ICON_SET_COUNT,
  REPO_URL,
  STYLE_BRAND_COUNT,
} from '../lib/catalogStats';
import { applyMeta, compareMeta } from '../lib/pageMeta';
import { getSiteTheme, SITE_THEME_EVENT } from '../lib/siteTheme';
import { turnThemeWithSweep } from '../lib/liquidThemeTurn';
import RollNavBar from '../components/landing/RollNavBar';
import MobileGlassNav from '../components/landing/MobileGlassNav';
import { DitherFooter } from '../components/landing/DitherFooter';

const COMPARISON_ROWS = [
  {
    capability: 'Source ownership (copy-paste)',
    flawik: 'Yes (standalone TSX/JSX/CSS)',
    shadcn: 'Yes (CLI registry)',
    aceternity: 'Yes (copy-paste)',
    magicui: 'Yes (shadcn registry)',
    reactbits: 'Yes (JS/TS + CSS/TW)',
    lucide: 'Icon package / SVG',
  },
  {
    capability: 'Primary focus',
    flawik: `${COMPONENT_COUNT.toLocaleString()} React + ${HTML_ELEMENT_COUNT.toLocaleString()} HTML/CSS + icons + DESIGN.md`,
    shadcn: 'Core app primitives (Radix, Base, Aria)',
    aceternity: 'Animated blocks & landing sections',
    magicui: 'Animated React & landing UI',
    reactbits: 'Animated backgrounds, text & micro-UI',
    lucide: 'Consistent open-source icon set',
  },
  {
    capability: 'Real WebGL2 Liquid Glass',
    flawik: 'Yes (87 glass demos)',
    shadcn: 'No',
    aceternity: 'No',
    magicui: 'No',
    reactbits: 'No',
    lucide: 'No',
  },
  {
    capability: 'Pure HTML & CSS zero-JS elements',
    flawik: `Yes (${HTML_ELEMENT_COUNT.toLocaleString()} MIT elements)`,
    shadcn: 'No',
    aceternity: 'No',
    magicui: 'No',
    reactbits: 'No',
    lucide: 'Static SVG only',
  },
  {
    capability: 'Multi-set icon explorer',
    flawik: `${ICON_COUNT.toLocaleString()} icons (${ICON_SET_COUNT} sets, 11 platforms)`,
    shadcn: 'Uses external icon libraries',
    aceternity: 'No',
    magicui: 'No',
    reactbits: 'No',
    lucide: 'Yes (Lucide set + framework guides)',
  },
  {
    capability: 'Measured brand DESIGN.md library',
    flawik: `Yes (${STYLE_BRAND_COUNT} sites)`,
    shadcn: 'No',
    aceternity: 'No',
    magicui: 'No',
    reactbits: 'No',
    lucide: 'No',
  },
  {
    capability: 'MCP server',
    flawik: 'Yes (19 tools, local stdio/HTTP)',
    shadcn: 'Yes (/docs/mcp)',
    aceternity: 'Yes (/mcp)',
    magicui: 'Registry-based',
    reactbits: 'Yes (/get-started/mcp)',
    lucide: 'Yes (/mcp)',
  },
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

export function ComparePage() {
  const [theme, setTheme] = useState(() => getSiteTheme());

  useEffect(() => {
    applyMeta(compareMeta());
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

  const isLight = theme === 'light';

  return (
    <div className="flw-home" data-theme={isLight ? 'light' : 'dark'}>
      <MobileGlassNav isLight={isLight} onToggleTheme={handleToggleTheme} />
      <RollNavBar isLight={isLight} onToggleTheme={handleToggleTheme} />

      <main className="flw-home-shell flw-main">
        <section className="flw-hero">
          <h1 className="flw-h1 flw-h1--upgraded">
            How Flawik compares{' '}
            <span className="flw-chrome-text">honestly.</span>
          </h1>
          <p className="flw-subtitle">
            Each library excels at a different layer. Use shadcn/ui for core accessible app primitives, Lucide when you want one cohesive icon family, and Flawik when you want WebGL2 optical glass, pure HTML/CSS snippets, measured DESIGN.md brand tokens, and multi-set icons in one local MCP-enabled workspace.
          </p>
          <div className="flw-cta-row">
            <Link to="/components" className="flw-metal-pill">
              <span>Explore Flawik</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link to="/mcp" className="flw-glass-pill">
              View MCP server
            </Link>
          </div>
        </section>

        <section aria-label="Feature comparison table" className="flw-mcp-list">
          <div className="flw-section-head">
            <h2 className="flw-h2">Verified capability matrix</h2>
            <p className="flw-section-sub">Checked against public sitemaps and documentation on January 2, 2027.</p>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className="flw-cmp-table">
              <thead>
                <tr>
                  <th>Capability</th>
                  <th>Flawik</th>
                  <th>shadcn/ui</th>
                  <th>Aceternity UI</th>
                  <th>Magic UI</th>
                  <th>React Bits</th>
                  <th>Lucide</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((r) => (
                  <tr key={r.capability}>
                    <td><strong>{r.capability}</strong></td>
                    <td>{r.flawik}</td>
                    <td>{r.shadcn}</td>
                    <td>{r.aceternity}</td>
                    <td>{r.magicui}</td>
                    <td>{r.reactbits}</td>
                    <td>{r.lucide}</td>
                  </tr>
                ))}
              </tbody>
            </table>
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

export default ComparePage;
