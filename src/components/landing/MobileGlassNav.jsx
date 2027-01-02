import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Boxes, Droplet, FileText, Github, Menu, Moon, Palette, Scale, Shapes, Sparkles, Sun, X } from 'lucide-react';

import { COMPONENT_COUNT, HTML_ELEMENT_COUNT, ICON_COUNT, ICON_SET_COUNT, REPO_URL, STYLE_BRAND_COUNT } from '../../lib/catalogStats';
import { prefetchComponentsWorkspace, prefetchIconsWorkspace } from '../icons/iconCache';
import { prefetchStylesWorkspace } from '../styles/stylesCache';
import { prefetchBloodWorkspace } from '../blood/bloodCache';
import { warmThemeTurn } from '../../lib/liquidThemeTurn';
import InteractiveFlawikLogo from './InteractiveFlawikLogo';

const SHEET_LINKS = [
  { label: 'UI Elements', desc: `${COMPONENT_COUNT} React + ${HTML_ELEMENT_COUNT.toLocaleString()} HTML & CSS`, to: '/components', Icon: Boxes, prefetch: prefetchComponentsWorkspace },
  { label: 'Icons', desc: `${ICON_COUNT.toLocaleString()} icons across ${ICON_SET_COUNT} sets`, to: '/icons', Icon: Shapes, prefetch: prefetchIconsWorkspace },
  { label: 'Styles', desc: `${STYLE_BRAND_COUNT} design systems & DESIGN.md`, to: '/styles', Icon: Palette, prefetch: prefetchStylesWorkspace },
  { label: 'Blood', desc: '1,041 Blood UI language modules', to: '/blood', Icon: Droplet, prefetch: prefetchBloodWorkspace },
  { label: 'Animated icons', desc: 'Motion-ready icon set', to: '/icons/animated', Icon: Sparkles, prefetch: prefetchIconsWorkspace },
  { label: 'Documentation', desc: 'Usage, CLI & prompts', to: '/components/documentation', Icon: FileText, prefetch: prefetchComponentsWorkspace },
  { label: 'License', desc: 'MIT & attributions', to: '/attributions', Icon: Scale },
];

/**
 * Floating frosted-glass pill navigation bar shown exclusively on mobile
 * viewports (< 768px). Uses backdrop blur, specular inner hairlines,
 * 44px touch targets, Escape/tap-outside dismissal, and safe-area insets.
 */
export default function MobileGlassNav({ isLight, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef(null);
  const sheetRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    const id = window.requestAnimationFrame(() => {
      sheetRef.current?.querySelector('a')?.focus();
    });
    return () => {
      window.cancelAnimationFrame(id);
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div className="flw-mnav-wrap">
      {open && (
        <button
          type="button"
          aria-label="Close navigation menu"
          className="flw-mnav-backdrop"
          onClick={() => setOpen(false)}
        />
      )}

      <nav
        aria-label="Mobile primary navigation"
        className={`flw-mnav-pill ${scrolled ? 'is-scrolled' : ''}`}
      >
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="flw-mnav-brand"
          aria-label="Flawik home"
        >
          <InteractiveFlawikLogo size={20} isLight={isLight} />
        </Link>

        <div className="flw-mnav-quick">
          <Link
            to="/components"
            onClick={() => setOpen(false)}
            onPointerEnter={prefetchComponentsWorkspace}
            className="flw-mnav-link"
          >
            Elements
          </Link>
          <Link
            to="/icons"
            onClick={() => setOpen(false)}
            onPointerEnter={prefetchIconsWorkspace}
            className="flw-mnav-link"
          >
            Icons
          </Link>
        </div>

        <div className="flw-mnav-actions">
          <button
            type="button"
            onClick={(e) => onToggleTheme(e.currentTarget)}
            onPointerEnter={warmThemeTurn}
            onFocus={warmThemeTurn}
            aria-label={`Switch to ${isLight ? 'dark' : 'light'} theme`}
            className="flw-mnav-theme"
          >
            {isLight ? <Moon size={16} /> : <Sun size={16} />}
          </button>

          <button
            ref={toggleRef}
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="flw-mnav-sheet"
            onClick={() => setOpen((v) => !v)}
            className="flw-mnav-toggle"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="flw-mnav-sheet"
          ref={sheetRef}
          role="dialog"
          aria-label="Navigation menu"
          className="flw-mnav-sheet"
        >
          <div className="flw-mnav-sheet-list">
            {SHEET_LINKS.map(({ label, desc, to, Icon, prefetch }) => (
              <Link
                key={label}
                to={to}
                onClick={() => setOpen(false)}
                onPointerEnter={prefetch}
                className="flw-mnav-sheet-item"
              >
                <span className="flw-mnav-sheet-icon" aria-hidden="true">
                  <Icon size={16} />
                </span>
                <span className="flw-mnav-sheet-text">
                  <span className="flw-mnav-sheet-title">{label}</span>
                  <span className="flw-mnav-sheet-desc">{desc}</span>
                </span>
                <ArrowRight size={14} className="flw-mnav-sheet-arrow" aria-hidden="true" />
              </Link>
            ))}
          </div>

          <div className="flw-mnav-sheet-foot">
            <Link
              to="/components"
              onClick={() => setOpen(false)}
              className="flw-btn flw-btn-primary flw-mnav-sheet-cta"
            >
              Browse UI elements
            </Link>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flw-btn flw-btn-secondary flw-mnav-sheet-gh"
              aria-label="Flawik on GitHub"
            >
              <Github size={16} />
              <span>MIT</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
