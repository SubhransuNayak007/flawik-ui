import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Droplet, Layers, Sparkles, Terminal } from 'lucide-react';

import '../styles/flawik-home.css';

import { CATEGORY_COUNTS, REPO_URL } from '../lib/catalogStats';
import { applyMeta, liquidGlassMeta } from '../lib/pageMeta';
import { getSiteTheme, SITE_THEME_EVENT } from '../lib/siteTheme';
import { turnThemeWithSweep } from '../lib/liquidThemeTurn';
import RollNavBar from '../components/landing/RollNavBar';
import MobileGlassNav from '../components/landing/MobileGlassNav';
import { DitherFooter } from '../components/landing/DitherFooter';

const GLASS_DEMOS = [
  { slug: 'webgl2-glass-lens', title: 'WebGL2 Glass Lens', note: 'Ray-bent optical magnification lens with chromatic rim shading.' },
  { slug: 'liquid-glass-dock-pro', title: 'Liquid Glass Dock Pro', note: 'Floating refractive dock with smooth hover magnification.' },
  { slug: 'liquid-glass-card', title: 'Liquid Glass Card', note: 'Refractive card surface adapting across light and dark stages.' },
  { slug: 'glass-slide-to-confirm', title: 'Glass Slide To Confirm', note: 'Tactile bare-mirror optical slider with spring detent.' },
  { slug: 'glass-date-reel', title: 'Glass Date Reel', note: 'Cylindrical optical picker wheel with smooth inertia.' },
  { slug: 'glass-action-button', title: 'Glass Action Button', note: 'Gooey optical action control with accessible focus rings.' },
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

export function LiquidGlassPage() {
  const [theme, setTheme] = useState(() => getSiteTheme());
  const glassCount = CATEGORY_COUNTS['liquid-glass'] ?? 87;

  useEffect(() => {
    applyMeta(liquidGlassMeta(glassCount));
  }, [glassCount]);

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
            Real WebGL2{' '}
            <span className="flw-chrome-text">Liquid Glass for React.</span>
          </h1>
          <p className="flw-subtitle">
            {glassCount} open-source Liquid Glass React components powered by ray-bent optical refraction shaders, accessible @ui-sdk primitives, and automatic light/dark adaptation. Copy standalone source with zero wrapper lock-in.
          </p>
          <div className="flw-cta-row">
            <Link to="/components?cat=liquid-glass" className="flw-metal-pill">
              <span>Browse all {glassCount} glass demos</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link to="/components/webgl2-glass-lens" className="flw-glass-pill">
              Open Glass Lens
            </Link>
          </div>
        </section>

        <section aria-label="Why real refraction" className="flw-features">
          <div className="flw-feature">
            <span className="flw-gloss-badge" aria-hidden="true"><Droplet size={18} /></span>
            <div>
              <h3>Ray-bent optics, not fake blur</h3>
              <p>Vendors the MIT-licensed WebGL2 refraction engine from bilalgursen/liquid-glass for real displacement, Fresnel rims, and depth lensing.</p>
            </div>
          </div>
          <div className="flw-feature">
            <span className="flw-gloss-badge" aria-hidden="true"><Layers size={18} /></span>
            <div>
              <h3>Accessible @ui-sdk behavior</h3>
              <p>Dialogs, alerts, menus, popovers, selects, sliders, switches, tabs, and accordions pair optical surfaces with Apache-2.0 headless primitives.</p>
            </div>
          </div>
          <div className="flw-feature">
            <span className="flw-gloss-badge" aria-hidden="true"><Sparkles size={18} /></span>
            <div>
              <h3>Automatic dual-theme stage</h3>
              <p>Components read --glass-surface so optics shift cleanly between light and dark surfaces without maintaining duplicate theme forks.</p>
            </div>
          </div>
          <div className="flw-feature">
            <span className="flw-gloss-badge" aria-hidden="true"><Terminal size={18} /></span>
            <div>
              <h3>Copy source or AI prompt</h3>
              <p>Every glass component ships with clean React source and a build-from-scratch prompt ready for Claude Code, Cursor, or v0.</p>
            </div>
          </div>
        </section>

        <section aria-label="Featured Liquid Glass components" className="flw-mcp-list">
          <div className="flw-section-head">
            <h2 className="flw-h2">Featured Liquid Glass demos</h2>
            <p className="flw-section-sub">Start with the core optical primitives, or explore the full category in /components.</p>
          </div>
          <div className="flw-mcp-grid">
            {GLASS_DEMOS.map((item) => (
              <Link key={item.slug} to={`/components/${item.slug}`} className="flw-promo-card">
                <div className="flw-promo-head">
                  <h3>{item.title}</h3>
                </div>
                <p>{item.note}</p>
                <span className="flw-promo-cta">
                  Open demo <ArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
            ))}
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

export default LiquidGlassPage;
