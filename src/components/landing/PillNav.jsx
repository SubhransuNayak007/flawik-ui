import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

import { ICON_COUNT } from '../../lib/catalogStats';
import { FlawikMark } from '../brand/FlawikMark';
import { prefetchComponentsWorkspace, prefetchIconsWorkspace } from '../icons/iconCache';
import { prefetchStylesWorkspace } from '../styles/stylesCache';
import { prefetchBloodWorkspace } from '../blood/bloodCache';

/* ═══════════════════════════════════════════════════════════════════
   Floating pill nav - sticky macOS frosted liquid-glass capsule with
   sliding GPU lens, scroll elevation, Escape / tap-outside mobile
   sheet dismissal, and 44px+ touch targets on narrow phones.
   ═══════════════════════════════════════════════════════════════════ */

const LINKS = [
  { label: 'Gallery', href: '#gallery', hint: 'Featured component previews' },
  {
    label: 'UI Elements',
    to: '/components',
    hint: 'React & 3,144 HTML/CSS elements',
    prefetch: prefetchComponentsWorkspace,
  },
  {
    label: 'Icons',
    to: '/icons',
    hint: `${ICON_COUNT.toLocaleString()} multi-platform icons`,
    prefetch: prefetchIconsWorkspace,
  },
  {
    label: 'Styles',
    to: '/styles',
    hint: '409 measured DESIGN.md styles',
    prefetch: prefetchStylesWorkspace,
  },
  {
    label: 'Blood',
    to: '/blood',
    hint: '1,041 Blood UI language modules',
    prefetch: prefetchBloodWorkspace,
  },
  {
    label: 'Docs',
    to: '/components/documentation',
    hint: 'Install and usage guide',
    prefetch: prefetchComponentsWorkspace,
  },
];

function PanelLink({ item, isActive, onPick }) {
  const inner = (
    <>
      <span className="g-nav-sheet-title">{item.label}</span>
      <span className="g-nav-sheet-hint">{item.hint}</span>
    </>
  );
  return item.to ? (
    <Link
      to={item.to}
      onClick={onPick}
      onPointerEnter={item.prefetch}
      onFocus={item.prefetch}
      className="g-nav-sheet-link"
    >
      {inner}
    </Link>
  ) : (
    <a
      href={item.href}
      onClick={onPick}
      aria-current={isActive ? 'location' : undefined}
      className={`g-nav-sheet-link ${isActive ? 'is-active' : ''}`}
    >
      {inner}
    </a>
  );
}

export function PillNav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState(null);
  const [lens, setLens] = useState({ x: 0, w: 0, show: false });
  const toggleRef = useRef(null);
  const sheetRef = useRef(null);
  const linksRef = useRef(null);
  const itemRefs = useRef({});
  const hoveringRef = useRef(false);
  const prevOpenRef = useRef(false);

  const moveLensTo = useCallback((el) => {
    const container = linksRef.current;
    if (!container || !el) return;
    const cRect = container.getBoundingClientRect();
    const eRect = el.getBoundingClientRect();
    if (eRect.width <= 0) return;
    setLens({
      x: eRect.left - cRect.left,
      w: eRect.width,
      show: true,
    });
  }, []);

  const restLens = useCallback(() => {
    if (activeHash && itemRefs.current[activeHash]) {
      moveLensTo(itemRefs.current[activeHash]);
    } else {
      setLens((prev) => (prev.show ? { ...prev, show: false } : prev));
    }
  }, [activeHash, moveLensTo]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const ids = ['gallery'];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length) return undefined;

    const ratios = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) ratios.set(entry.target.id, entry.intersectionRatio);
          else ratios.delete(entry.target.id);
        }
        let bestId = null;
        let bestRatio = -1;
        for (const id of ids) {
          if (ratios.has(id) && ratios.get(id) > bestRatio) {
            bestId = id;
            bestRatio = ratios.get(id);
          }
        }
        setActiveHash(bestId ? `#${bestId}` : null);
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0, 0.25, 0.5] }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      if (!hoveringRef.current) restLens();
    });
    return () => window.cancelAnimationFrame(id);
  }, [activeHash, restLens]);

  useEffect(() => {
    const onResize = () => {
      if (!hoveringRef.current && activeHash && itemRefs.current[activeHash]) {
        moveLensTo(itemRefs.current[activeHash]);
      }
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, [activeHash, moveLensTo]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = (e) => {
      if (e.matches) setMobileOpen(false);
    };
    if (mq.addEventListener) mq.addEventListener('change', onChange);
    else mq.addListener(onChange);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener('change', onChange);
      else mq.removeListener(onChange);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (mobileOpen && !prevOpenRef.current) {
      const id = window.requestAnimationFrame(() => {
        sheetRef.current?.querySelector('a')?.focus();
      });
      prevOpenRef.current = true;
      return () => window.cancelAnimationFrame(id);
    }
    prevOpenRef.current = mobileOpen;
    return undefined;
  }, [mobileOpen]);

  const handleLinksLeave = () => {
    hoveringRef.current = false;
    restLens();
  };

  const handleLinksBlur = (e) => {
    if (!linksRef.current?.contains(e.relatedTarget)) {
      hoveringRef.current = false;
      restLens();
    }
  };

  return (
    <div className="g-pnav-wrap">
      {mobileOpen ? (
        <button
          type="button"
          aria-label="Close navigation menu"
          className="g-nav-backdrop md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      ) : null}

      <nav
        aria-label="Primary"
        className={`g-pnav g-nav-skin ${scrolled ? 'is-scrolled' : ''}`}
      >
        <Link
          to="/"
          aria-label="Flawik home"
          onClick={() => setMobileOpen(false)}
          className="g-pnav-brand"
        >
          <FlawikMark size={18} className="h-[18px] w-[18px] shrink-0 text-white" />
          <span>flawik</span>
        </Link>

        <div
          ref={linksRef}
          className="g-pnav-links"
          onPointerLeave={handleLinksLeave}
          onBlur={handleLinksBlur}
        >
          <span
            aria-hidden="true"
            className="g-pnav-lens"
            style={{
              width: 100,
              transformOrigin: 'left center',
              transform: `translate3d(${lens.x}px, 0, 0) scaleX(${Math.max(lens.w, 0.001) / 100})`,
              opacity: lens.show ? 1 : 0,
            }}
          />

          {LINKS.map((item) => {
            const key = item.href || item.to || item.label;
            const isActive = !item.to && activeHash === item.href;
            const onEnter = (e) => {
              hoveringRef.current = true;
              moveLensTo(e.currentTarget);
              item.prefetch?.();
            };
            const onFocus = (e) => {
              hoveringRef.current = true;
              moveLensTo(e.currentTarget);
              item.prefetch?.();
            };
            return item.to ? (
              <Link
                key={item.label}
                ref={(el) => {
                  itemRefs.current[key] = el;
                }}
                to={item.to}
                onPointerEnter={onEnter}
                onFocus={onFocus}
                className="g-pnav-item"
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.label}
                ref={(el) => {
                  itemRefs.current[key] = el;
                }}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                onPointerEnter={onEnter}
                onFocus={onFocus}
                className={`g-pnav-item ${isActive ? 'is-active' : ''}`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <div className="g-pnav-end">
          <Link
            to="/components"
            onPointerEnter={prefetchComponentsWorkspace}
            onFocus={prefetchComponentsWorkspace}
            className="g-pnav-cta g-spark g-spark--dark"
          >
            Browse free
          </Link>

          <button
            ref={toggleRef}
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-sheet"
            onClick={() => setMobileOpen((v) => !v)}
            className="g-pnav-toggle"
          >
            {mobileOpen ? <X size={18} strokeWidth={2} /> : <Menu size={18} strokeWidth={2} />}
          </button>
        </div>
      </nav>

      {mobileOpen ? (
        <nav
          id="mobile-nav-sheet"
          ref={sheetRef}
          aria-label="Mobile navigation"
          className="g-nav-sheet md:hidden"
        >
          {LINKS.map((item) => (
            <PanelLink
              key={item.label}
              item={item}
              isActive={!item.to && activeHash === item.href}
              onPick={() => setMobileOpen(false)}
            />
          ))}
          <div className="g-nav-sheet-foot">
            <Link
              to="/components"
              onClick={() => setMobileOpen(false)}
              onPointerEnter={prefetchComponentsWorkspace}
              className="g-nav-sheet-cta"
            >
              Explore UI elements
            </Link>
          </div>
        </nav>
      ) : null}
    </div>
  );
}

export default PillNav;
