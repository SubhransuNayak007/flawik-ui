import React, { lazy, Suspense, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { COMPONENT_COUNT, ICON_COUNT } from './galleryData';
import { DitherSurface } from './DitherSurface';
import { prefetchComponentsWorkspace, prefetchIconsWorkspace } from '../icons/iconCache';

/* The hero's action is Pill Hover from the library itself, matching
   Rewamp-UI. Lazy-loaded so its stylesheet stays out of the first bundle. */
const PillHover = lazy(() => import('../ui/PillHover'));

/* The pill's ramp: the valley's day sky — deep blue behind the mountains,
   lighter sky above them, and soft cloud violet. */
const PILL_RAMP = [4, 6, 2, 9, 8];

export function GalleryHero() {
  const navigate = useNavigate();
  const heroRef = useRef(null);
  const pointerStateRef = useRef({
    tx: 0,
    ty: 0,
    cx: 0,
    cy: 0,
    rafId: 0,
    enabled: false,
  });

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return undefined;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia?.('(pointer: coarse)').matches;
    const state = pointerStateRef.current;
    state.enabled = !reduced && !coarse;
    const rect = hero.getBoundingClientRect();
    const cx = rect.width * 0.5;
    const cy = rect.height * 0.42;
    state.tx = cx;
    state.ty = cy;
    state.cx = cx;
    state.cy = cy;
    hero.style.setProperty('--hx', `${cx.toFixed(1)}px`);
    hero.style.setProperty('--hy', `${cy.toFixed(1)}px`);
    return () => {
      if (state.rafId) {
        window.cancelAnimationFrame(state.rafId);
        state.rafId = 0;
      }
    };
  }, []);

  const scheduleLerp = () => {
    const state = pointerStateRef.current;
    if (!state.enabled || state.rafId) return;
    const tick = () => {
      const hero = heroRef.current;
      if (!hero) {
        state.rafId = 0;
        return;
      }
      state.cx += (state.tx - state.cx) * 0.085;
      state.cy += (state.ty - state.cy) * 0.085;
      hero.style.setProperty('--hx', `${state.cx.toFixed(1)}px`);
      hero.style.setProperty('--hy', `${state.cy.toFixed(1)}px`);
      if (
        Math.abs(state.tx - state.cx) > 0.4 ||
        Math.abs(state.ty - state.cy) > 0.4
      ) {
        state.rafId = window.requestAnimationFrame(tick);
      } else {
        state.rafId = 0;
      }
    };
    state.rafId = window.requestAnimationFrame(tick);
  };

  const handlePointerMove = (event) => {
    const state = pointerStateRef.current;
    if (!state.enabled || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    state.tx = Math.max(0, Math.min(rect.width, event.clientX - rect.left));
    state.ty = Math.max(0, Math.min(rect.height, event.clientY - rect.top));
    scheduleLerp();
  };

  const handlePointerLeave = () => {
    const state = pointerStateRef.current;
    if (!state.enabled || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    state.tx = rect.width * 0.5;
    state.ty = rect.height * 0.42;
    scheduleLerp();
  };

  return (
    <header
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="g-hero relative isolate overflow-hidden"
    >
      <div aria-hidden="true" className="g-hero-liquid">
        <span className="g-hero-blob g-hero-blob--a" />
        <span className="g-hero-blob g-hero-blob--b" />
        <span className="g-hero-blob g-hero-blob--c" />
        <span className="g-hero-blob g-hero-blob--d" />
        <span className="g-hero-sheen" />
        <span className="g-hero-cursor" />
      </div>
      <div aria-hidden="true" className="g-hero-grid pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="g-hero-fade" />

      <div className="g-hero-inner relative z-10 mx-auto w-full max-w-[1240px] px-4 text-center sm:px-8">
        <h1 className="g-hero-title mx-auto text-[var(--g-ink)]">
          Beautiful{' '}
          <span className="whitespace-nowrap">
            <span className="g-ink-pill">
              <DitherSurface palette="day" ramp={PILL_RAMP} cell={3} bias={0.46} speed={0.8} />
              <span className="g-ink-pill-word">interactions</span>
            </span>
            <span className="g-hero-dot">.</span>
          </span>
          <br /> Built for React.
        </h1>

        <p className="g-hero-lede mx-auto">
          {COMPONENT_COUNT} animated React components and {ICON_COUNT.toLocaleString()} icons. Copy the code, make it yours.
        </p>

        <div className="g-hero-actions">
          <div className="g-hero-cta-wrap">
            <Suspense fallback={<span className="block h-[68px] w-[min(260px,100%)]" />}>
              <PillHover
                label="Explore components"
                className="g-hero-cta g-spark"
                onClick={() => navigate('/components')}
              />
            </Suspense>
          </div>

          <div className="g-hero-sublinks">
            <Link
              to="/components?set=u-buttons"
              onPointerEnter={prefetchComponentsWorkspace}
              onFocus={prefetchComponentsWorkspace}
              className="g-hero-sublink"
            >
              3,144 HTML &amp; CSS elements
            </Link>
            <Link
              to="/icons"
              onPointerEnter={prefetchIconsWorkspace}
              onFocus={prefetchIconsWorkspace}
              className="g-hero-sublink"
            >
              Browse {ICON_COUNT.toLocaleString()} icons
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

export default GalleryHero;
