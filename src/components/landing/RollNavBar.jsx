import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Boxes, ChevronDown, Code2, Droplet, Github, Layers, Moon, Palette, Shapes, Sparkles, Sun, Terminal } from 'lucide-react';

import InteractiveFlawikLogo from './InteractiveFlawikLogo';
import {
  CATEGORY_COUNTS,
  COMPONENT_COUNT,
  HTML_ELEMENT_COUNT,
  ICON_ANIMATED_COUNT,
  ICON_COUNT,
  ICON_SET_COUNT,
  REPO_URL,
  STYLE_BRAND_COUNT,
} from '../../lib/catalogStats';
import { prefetchComponentsWorkspace, prefetchIconsWorkspace } from '../icons/iconCache';
import { prefetchStylesWorkspace } from '../styles/stylesCache';
import { prefetchBloodWorkspace } from '../blood/bloodCache';
import { warmThemeTurn } from '../../lib/liquidThemeTurn';

const catCount = (id) => CATEGORY_COUNTS[id] ?? 0;

const DROPDOWN_WORKSPACES = [
  { label: 'All React elements', meta: `${COMPONENT_COUNT}`, to: '/components', Icon: Boxes },
  { label: 'HTML & CSS library', meta: HTML_ELEMENT_COUNT.toLocaleString(), to: '/components?set=u-buttons', Icon: Code2 },
  { label: 'Icon sets', meta: ICON_COUNT.toLocaleString(), to: '/icons', Icon: Shapes },
  { label: 'Animated icons', meta: ICON_ANIMATED_COUNT.toLocaleString(), to: '/icons/animated', Icon: Sparkles },
  { label: 'Brand styles', meta: `${STYLE_BRAND_COUNT}`, to: '/styles', Icon: Palette },
  { label: 'Blood UI', meta: '1,041', to: '/blood', Icon: Droplet },
  { label: 'MCP Server', meta: '19 tools', to: '/mcp', Icon: Layers },
  { label: 'Documentation', meta: 'CLI & prompts', to: '/components/documentation', Icon: Terminal },
];

const DROPDOWN_CATEGORIES = [
  { label: 'Liquid Glass', count: catCount('liquid-glass'), to: '/components?cat=liquid-glass' },
  { label: 'UI for AI', count: catCount('ai-ui'), to: '/components?cat=ai-ui' },
  { label: 'Animated Backgrounds', count: catCount('bgs'), to: '/components?cat=bgs' },
  { label: 'Cards', count: catCount('cards'), to: '/components?cat=cards' },
  { label: 'Buttons', count: catCount('buttons'), to: '/components?cat=buttons' },
  { label: 'Charts', count: catCount('charts'), to: '/components?cat=charts' },
  { label: 'Navbars', count: catCount('navbars'), to: '/components?cat=navbars' },
  { label: 'Text & Motion', count: catCount('text-effects'), to: '/components?cat=text-effects' },
  { label: 'Toggles', count: catCount('toggles'), to: '/components?cat=toggles' },
  { label: 'Loaders', count: catCount('loaders'), to: '/components?cat=loaders' },
  { label: 'Search Bars', count: catCount('search-bars'), to: '/components?cat=search-bars' },
  { label: 'App Widgets', count: catCount('app-widgets'), to: '/components?cat=app-widgets' },
];

function RollText({ text }) {
  return (
    <span className="flw-roll" aria-hidden="true">
      {Array.from(text).map((ch, idx) => (
        <span
          key={idx}
          className="flw-roll-ch"
          style={{ '--i': idx }}
        >
          <span>{ch === ' ' ? '\u00A0' : ch}</span>
          <span>{ch === ' ' ? '\u00A0' : ch}</span>
        </span>
      ))}
    </span>
  );
}

/**
 * Sticky frosted-glass desktop header with:
 *  - Interactive metallic Flawik logo (3D pointer tilt + sheen + star spin)
 *  - Centered pill navigation with staggered character-roll hover
 *  - Explore mega-menu populated with real catalogStats.js counts
 *  - Theme toggle, GitHub MIT link, and metallic primary CTA
 */
export function RollNavBar({ isLight, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);
  const menuWrapRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!openMenu) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpenMenu(false);
    };
    const onClickOutside = (e) => {
      if (menuWrapRef.current && !menuWrapRef.current.contains(e.target)) {
        setOpenMenu(false);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onClickOutside);
    };
  }, [openMenu]);

  return (
    <header className={`flw-lnav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="flw-lnav-inner">
        <Link to="/" className="flw-lnav-brand" aria-label="Flawik home">
          <InteractiveFlawikLogo size={26} isLight={isLight} />
        </Link>

        <nav
          ref={menuWrapRef}
          aria-label="Primary"
          className="flw-lnav-pill"
        >
          <button
            type="button"
            className="flw-lnav-item flw-lnav-item--btn"
            aria-expanded={openMenu}
            aria-haspopup="true"
            onClick={() => setOpenMenu((v) => !v)}
            onMouseEnter={() => {
              setOpenMenu(true);
              prefetchComponentsWorkspace();
            }}
          >
            <span className="sr-only">Explore</span>
            <RollText text="Explore" />
            <ChevronDown
              size={14}
              aria-hidden="true"
              className={`flw-lnav-chev ${openMenu ? 'is-open' : ''}`}
            />
          </button>

          <Link
            to="/components"
            onPointerEnter={prefetchComponentsWorkspace}
            className="flw-lnav-item"
          >
            <span className="sr-only">Elements</span>
            <RollText text="Elements" />
          </Link>

          <Link
            to="/icons"
            onPointerEnter={prefetchIconsWorkspace}
            className="flw-lnav-item"
          >
            <span className="sr-only">Icons</span>
            <RollText text="Icons" />
          </Link>

          <Link
            to="/styles"
            onPointerEnter={prefetchStylesWorkspace}
            className="flw-lnav-item"
          >
            <span className="sr-only">Styles</span>
            <RollText text="Styles" />
          </Link>

          <Link
            to="/blood"
            onPointerEnter={prefetchBloodWorkspace}
            className="flw-lnav-item"
          >
            <span className="sr-only">Blood</span>
            <RollText text="Blood" />
          </Link>

          <Link
            to="/components/documentation"
            onPointerEnter={prefetchComponentsWorkspace}
            className="flw-lnav-item"
          >
            <span className="sr-only">Docs</span>
            <RollText text="Docs" />
          </Link>

          <Link to="/attributions" className="flw-lnav-item">
            <span className="sr-only">License</span>
            <RollText text="License" />
          </Link>

          {openMenu && (
            <div className="flw-mega" role="menu" aria-label="Explore Flawik">
              <div className="flw-mega-grid">
                <div className="flw-mega-col">
                  <p className="flw-mega-head">Workspaces</p>
                  <div className="flw-mega-list">
                    {DROPDOWN_WORKSPACES.map(({ label, meta, to, Icon }) => (
                      <Link
                        key={label}
                        to={to}
                        role="menuitem"
                        onClick={() => setOpenMenu(false)}
                        onPointerEnter={prefetchComponentsWorkspace}
                        className="flw-mega-link"
                      >
                        <span className="flw-mega-icon" aria-hidden="true">
                          <Icon size={14} />
                        </span>
                        <span className="flw-mega-label">{label}</span>
                        <span className="flw-mega-count">{meta}</span>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="flw-mega-col">
                  <p className="flw-mega-head">Categories</p>
                  <div className="flw-mega-cats">
                    {DROPDOWN_CATEGORIES.map((cat) => (
                      <Link
                        key={cat.label}
                        to={cat.to}
                        role="menuitem"
                        onClick={() => setOpenMenu(false)}
                        onPointerEnter={prefetchComponentsWorkspace}
                        className="flw-mega-cat"
                      >
                        <span>{cat.label}</span>
                        <span className="flw-mega-count">{cat.count}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flw-mega-foot">
                <span className="flw-mega-foot-note">
                  <Layers size={13} aria-hidden="true" />
                  <span>
                    {ICON_SET_COUNT} icon sets, {COMPONENT_COUNT} React components, MIT source
                  </span>
                </span>
                <Link
                  to="/components"
                  onClick={() => setOpenMenu(false)}
                  className="flw-mega-foot-link"
                >
                  <span>Browse all</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </div>
          )}
        </nav>

        <div className="flw-lnav-right">
          <button
            type="button"
            onClick={(e) => onToggleTheme(e.currentTarget)}
            onPointerEnter={warmThemeTurn}
            onFocus={warmThemeTurn}
            aria-label={`Switch to ${isLight ? 'dark' : 'light'} theme`}
            title={`Switch to ${isLight ? 'dark' : 'light'} theme`}
            className="flw-lnav-iconbtn"
          >
            {isLight ? <Moon size={16} /> : <Sun size={16} />}
          </button>

          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flw-lnav-gh"
            aria-label="Flawik on GitHub (MIT license)"
          >
            <Github size={15} aria-hidden="true" />
            <span>MIT</span>
          </a>

          <Link
            to="/components"
            onPointerEnter={prefetchComponentsWorkspace}
            className="flw-lnav-cta"
          >
            <span>Browse UI</span>
          </Link>
        </div>
      </div>
    </header>
  );
}

export default RollNavBar;
