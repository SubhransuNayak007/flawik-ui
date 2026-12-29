import React, { useEffect, useRef, useState } from 'react';

/**
 * Full spring-physics macOS cursor engine for fine-pointer desktop devices.
 *
 * Strictly disabled on touch / mobile / tablet screens and when
 * `prefers-reduced-motion: reduce` is set:
 *  - Only mounts when `(hover: hover) and (pointer: fine)` matches and the
 *    viewport is not a coarse-only touch device.
 *  - Even after mount, activates only on `pointerType === 'mouse'` events and
 *    immediately hides + disengages on any `touchstart` or non-mouse pointer.
 *
 * Physics behaviors (restrained, tactile, GPU-friendly):
 *  - Arrow cursor tracks the pointer with a tight spring + subtle velocity tilt
 *    (returns smoothly to 0 deg when still).
 *  - Translucent glass lens trails on a softer spring and magnetically wraps
 *    interactive controls (buttons, links, tabs, chips, icon tiles), snapping
 *    to their exact bounds and border radius while updating `--spot-x/--spot-y`
 *    on hovered cards for a delicate machined specular sheen.
 *  - Text inputs and code blocks morph cleanly to a slim macOS I-beam caret.
 *  - Small buttons/chips (`data-magnetic` or matching selector) receive a
 *    subtle magnetic transform offset toward the pointer and spring home.
 *  - Pointer-down fires a restrained squash impulse and a single faint ring.
 */

const INTERACTIVE_SEL = [
  'a[href]',
  'button:not(:disabled)',
  '[role="tab"]',
  '[role="radio"]',
  '[role="switch"]',
  '[role="button"]',
  'label',
  '.flw-chip',
  '.flw-tab-btn',
  '.flw-icon-tile',
  '.flw-theme-btn',
  '.flw-copy-icon',
].join(',');

const TEXT_SEL = 'input[type="text"], input[type="search"], input[type="email"], textarea, [data-cursor="text"], pre';

const SPOTLIGHT_SEL = [
  '.flw-mockup',
  '.flw-stat',
  '.flw-feature',
  '.flw-promo-card',
  '.flw-hero-tile',
  '.flw-agent-box',
  '.flw-card',
  '.flw-showcase',
].join(',');

const MAGNETIC_SEL = [
  '[data-magnetic]',
  '.flw-btn',
  '.flw-theme-btn',
  '.flw-pill-split',
  '.flw-copy-icon',
  '.flw-agent-send',
  '.flw-mnav-toggle',
  '.flw-mnav-theme',
].join(',');

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

function parseRadius(el, rect) {
  try {
    const raw = getComputedStyle(el).borderTopLeftRadius || '10px';
    if (raw.endsWith('%')) {
      return (Math.min(rect.width, rect.height) * parseFloat(raw)) / 100;
    }
    const n = parseFloat(raw);
    if (!Number.isFinite(n)) return 10;
    return Math.min(n, Math.min(rect.width, rect.height) / 2);
  } catch {
    return 10;
  }
}

function canUseDesktopCursor() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarseOnly = window.matchMedia('(pointer: coarse)').matches;
  const wideEnough = window.innerWidth >= 768;
  return Boolean(fine && !coarseOnly && !reduced && wideEnough);
}

export default function MacCursor({ light = false }) {
  const arrowRef = useRef(null);
  const lensRef = useRef(null);
  const rectRef = useRef(null);
  const ibeamRef = useRef(null);
  const rippleLayerRef = useRef(null);

  const [enabled, setEnabled] = useState(canUseDesktopCursor);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const fineMq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const coarseMq = window.matchMedia('(pointer: coarse)');
    const reduceMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setEnabled(canUseDesktopCursor());

    fineMq.addEventListener?.('change', sync);
    coarseMq.addEventListener?.('change', sync);
    reduceMq.addEventListener?.('change', sync);
    window.addEventListener('resize', sync, { passive: true });
    return () => {
      fineMq.removeEventListener?.('change', sync);
      coarseMq.removeEventListener?.('change', sync);
      reduceMq.removeEventListener?.('change', sync);
      window.removeEventListener('resize', sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('flw-has-cursor');
      return undefined;
    }

    const root = document.documentElement;
    let active = false;
    let raf = 0;
    let lastTs = 0;
    let visible = false;
    let pressed = false;
    let mode = 'default'; // 'default' | 'snap' | 'text'

    // Pointer target & arrow spring state
    let tx = -120;
    let ty = -120;
    let ax = -120;
    let ay = -120;
    let avx = 0;
    let avy = 0;
    let rot = 0;
    let rotV = 0;
    let arrowScale = 1;
    let arrowScaleV = 0;

    // Follower lens spring state (x, y = center, w, h, r = radius, o = opacity)
    const lens = {
      x: -120, y: -120, vx: 0, vy: 0,
      w: 28, h: 28, vw: 0, vh: 0,
      r: 14, vr: 0,
      o: 0, vo: 0,
    };

    let snapEl = null;
    let spotEl = null;
    let magEl = null;

    const resetMagnetic = (el) => {
      if (!el) return;
      el.style.removeProperty('--mag-x');
      el.style.removeProperty('--mag-y');
      el.removeAttribute('data-mag-active');
    };

    const resetSpotlight = (el) => {
      if (!el) return;
      el.removeAttribute('data-spot-active');
    };

    const disengage = () => {
      visible = false;
      active = false;
      pressed = false;
      mode = 'default';
      snapEl = null;
      resetMagnetic(magEl);
      magEl = null;
      resetSpotlight(spotEl);
      spotEl = null;
      root.classList.remove('flw-has-cursor');
      if (arrowRef.current) arrowRef.current.style.opacity = '0';
      if (ibeamRef.current) ibeamRef.current.style.opacity = '0';
      if (lensRef.current) lensRef.current.style.opacity = '0';
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const springStep = (val, vel, target, stiffness, damping, dt) => {
      const f = (target - val) * stiffness - vel * damping;
      const nextVel = vel + f * dt;
      return [val + nextVel * dt, nextVel];
    };

    const spawnRipple = (x, y) => {
      const layer = rippleLayerRef.current;
      if (!layer) return;
      const dot = document.createElement('span');
      dot.className = 'flw-cursor-ripple';
      dot.style.left = `${x}px`;
      dot.style.top = `${y}px`;
      layer.appendChild(dot);
      dot.addEventListener('animationend', () => dot.remove(), { once: true });
      window.setTimeout(() => dot.remove(), 520);
    };

    const step = (ts) => {
      raf = 0;
      if (!active) return;
      const dt = lastTs ? Math.min(0.032, (ts - lastTs) / 1000) : 0.016;
      lastTs = ts;

      // Resolve snap target geometry live (tracks scroll/transitions seamlessly)
      let targetLx = tx;
      let targetLy = ty;
      let targetLw = 28;
      let targetLh = 28;
      let targetLr = 14;
      let targetLo = visible ? 0.55 : 0;

      let arrowTx = tx;
      let arrowTy = ty;

      if (visible && mode === 'snap' && snapEl && snapEl.isConnected) {
        const rect = snapEl.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0 && rect.width < 560 && rect.height < 180) {
          const pad = pressed ? 1 : 4;
          targetLx = rect.left + rect.width / 2;
          targetLy = rect.top + rect.height / 2;
          targetLw = rect.width + pad * 2;
          targetLh = rect.height + pad * 2;
          targetLr = parseRadius(snapEl, rect) + pad;
          targetLo = pressed ? 1 : 0.92;

          // Gentle magnetic attraction for the arrow tip
          const pull = rect.width <= 200 ? 0.12 : 0.04;
          arrowTx = tx + clamp((targetLx - tx) * pull, -5, 5);
          arrowTy = ty + clamp((targetLy - ty) * pull, -4, 4);
        } else {
          // Larger interactive card: soft compact glass orb
          targetLw = 40;
          targetLh = 40;
          targetLr = 20;
          targetLo = 0.42;
        }
      } else if (visible && mode === 'text') {
        targetLw = 10;
        targetLh = 26;
        targetLr = 5;
        targetLo = 0.24;
      }

      // Tight arrow spring
      [ax, avx] = springStep(ax, avx, arrowTx, 920, 48, dt);
      [ay, avy] = springStep(ay, avy, arrowTy, 920, 48, dt);

      // Subtle velocity-driven arrow tilt (returns to 0 when resting)
      const tiltTarget = clamp(avx * 0.011, -12, 12);
      [rot, rotV] = springStep(rot, rotV, tiltTarget, 280, 22, dt);

      // Tactile press/hover scale
      const targetScale = pressed ? 0.84 : mode === 'snap' ? 1.06 : 1;
      [arrowScale, arrowScaleV] = springStep(arrowScale, arrowScaleV, targetScale, 520, 28, dt);

      // Looser glass lens spring
      const lensStiff = mode === 'snap' ? 340 : 210;
      const lensDamp = mode === 'snap' ? 28 : 24;
      [lens.x, lens.vx] = springStep(lens.x, lens.vx, targetLx, lensStiff, lensDamp, dt);
      [lens.y, lens.vy] = springStep(lens.y, lens.vy, targetLy, lensStiff, lensDamp, dt);
      [lens.w, lens.vw] = springStep(lens.w, lens.vw, targetLw, 320, 27, dt);
      [lens.h, lens.vh] = springStep(lens.h, lens.vh, targetLh, 320, 27, dt);
      [lens.r, lens.vr] = springStep(lens.r, lens.vr, targetLr, 300, 26, dt);
      [lens.o, lens.vo] = springStep(lens.o, lens.vo, targetLo, 260, 28, dt);

      // Paint arrow
      const arrowEl = arrowRef.current;
      if (arrowEl) {
        const showArrow = visible && mode !== 'text';
        arrowEl.style.transform = `translate3d(${ax.toFixed(2)}px, ${ay.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${arrowScale.toFixed(3)})`;
        arrowEl.style.opacity = showArrow ? '1' : '0';
      }

      // Paint I-beam caret
      const ibeamEl = ibeamRef.current;
      if (ibeamEl) {
        const showBeam = visible && mode === 'text';
        ibeamEl.style.transform = `translate3d(${ax.toFixed(2)}px, ${ay.toFixed(2)}px, 0) scaleY(${pressed ? 0.88 : 1})`;
        ibeamEl.style.opacity = showBeam ? '1' : '0';
      }

      // Paint magnetic morph lens via SVG rect (zero reflow, crisp radii)
      const lensWrap = lensRef.current;
      const rectEl = rectRef.current;
      if (lensWrap && rectEl) {
        const rw = Math.max(8, lens.w);
        const rh = Math.max(8, lens.h);
        const rx = clamp(lens.r, 0, Math.min(rw, rh) / 2);
        lensWrap.style.opacity = clamp(lens.o, 0, 1).toFixed(3);
        lensWrap.dataset.mode = mode;
        lensWrap.style.transform = `translate3d(${(lens.x - rw / 2).toFixed(2)}px, ${(lens.y - rh / 2).toFixed(2)}px, 0)`;
        lensWrap.setAttribute('width', `${Math.ceil(rw + 4)}`);
        lensWrap.setAttribute('height', `${Math.ceil(rh + 4)}`);
        lensWrap.setAttribute('viewBox', `0 0 ${Math.ceil(rw + 4)} ${Math.ceil(rh + 4)}`);
        rectEl.setAttribute('x', '2');
        rectEl.setAttribute('y', '2');
        rectEl.setAttribute('width', rw.toFixed(2));
        rectEl.setAttribute('height', rh.toFixed(2));
        rectEl.setAttribute('rx', rx.toFixed(2));
      }

      // Sleep when fully settled
      const moving =
        Math.abs(ax - arrowTx) > 0.15 ||
        Math.abs(ay - arrowTy) > 0.15 ||
        Math.abs(avx) > 0.6 ||
        Math.abs(avy) > 0.6 ||
        Math.abs(rot) > 0.1 ||
        Math.abs(arrowScale - targetScale) > 0.004 ||
        Math.abs(lens.x - targetLx) > 0.18 ||
        Math.abs(lens.y - targetLy) > 0.18 ||
        Math.abs(lens.w - targetLw) > 0.25 ||
        Math.abs(lens.h - targetLh) > 0.25 ||
        Math.abs(lens.o - targetLo) > 0.008;

      if (moving) {
        raf = requestAnimationFrame(step);
      } else {
        lastTs = 0;
      }
    };

    const wake = () => {
      if (!raf && active) {
        lastTs = 0;
        raf = requestAnimationFrame(step);
      }
    };

    const updateTargets = (target, clientX, clientY) => {
      if (!target || typeof target.closest !== 'function') {
        mode = 'default';
        snapEl = null;
        return;
      }

      const textHit = target.closest(TEXT_SEL);
      const interactiveHit = target.closest(INTERACTIVE_SEL);

      if (textHit && !interactiveHit) {
        mode = 'text';
        snapEl = null;
      } else if (interactiveHit) {
        mode = 'snap';
        snapEl = interactiveHit;
      } else {
        mode = 'default';
        snapEl = null;
      }

      // Card spotlight (--spot-x / --spot-y)
      const nextSpot = target.closest(SPOTLIGHT_SEL);
      if (nextSpot !== spotEl) {
        resetSpotlight(spotEl);
        spotEl = nextSpot;
      }
      if (spotEl) {
        const r = spotEl.getBoundingClientRect();
        spotEl.style.setProperty('--spot-x', `${(clientX - r.left).toFixed(1)}px`);
        spotEl.style.setProperty('--spot-y', `${(clientY - r.top).toFixed(1)}px`);
        spotEl.setAttribute('data-spot-active', 'true');
      }

      // Gentle magnetic tug on small controls
      const nextMag = target.closest(MAGNETIC_SEL);
      if (nextMag !== magEl) {
        resetMagnetic(magEl);
        magEl = nextMag;
      }
      if (magEl) {
        const r = magEl.getBoundingClientRect();
        if (r.width <= 260 && r.height <= 68) {
          const dx = clamp((clientX - (r.left + r.width / 2)) * 0.14, -4.5, 4.5);
          const dy = clamp((clientY - (r.top + r.height / 2)) * 0.16, -3.5, 3.5);
          magEl.style.setProperty('--mag-x', `${dx.toFixed(2)}px`);
          magEl.style.setProperty('--mag-y', `${dy.toFixed(2)}px`);
          magEl.setAttribute('data-mag-active', 'true');
        }
      }
    };

    const onMove = (e) => {
      if (e.pointerType !== 'mouse') {
        disengage();
        return;
      }
      tx = e.clientX;
      ty = e.clientY;
      if (!active) {
        active = true;
        ax = tx;
        ay = ty;
        lens.x = tx;
        lens.y = ty;
        root.classList.add('flw-has-cursor');
      }
      visible = true;
      updateTargets(e.target, e.clientX, e.clientY);
      wake();
    };

    const onDown = (e) => {
      if (e.pointerType !== 'mouse') {
        disengage();
        return;
      }
      tx = e.clientX;
      ty = e.clientY;
      pressed = true;
      updateTargets(e.target, e.clientX, e.clientY);
      spawnRipple(e.clientX, e.clientY);
      wake();
    };

    const onUp = (e) => {
      if (e.pointerType !== 'mouse') return;
      pressed = false;
      wake();
    };

    const onLeave = () => {
      visible = false;
      resetMagnetic(magEl);
      magEl = null;
      resetSpotlight(spotEl);
      spotEl = null;
      wake();
    };

    const onTouch = () => disengage();
    const onScroll = () => {
      if (active && visible) wake();
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('touchstart', onTouch, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('blur', onLeave);
    document.addEventListener('mouseleave', onLeave);

    return () => {
      disengage();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('touchstart', onTouch);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('blur', onLeave);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const lensStroke = light ? 'rgba(10, 10, 10, 0.2)' : 'rgba(255, 255, 255, 0.22)';
  const lensFill = light ? 'rgba(21, 93, 252, 0.055)' : 'rgba(255, 255, 255, 0.055)';
  const caretColor = light ? '#0a0a0a' : '#ffffff';

  return (
    <div className="flw-cursor-root" aria-hidden="true">
      {/* Subtle click ripple layer */}
      <div ref={rippleLayerRef} className="flw-cursor-ripples" />

      {/* Magnetic morphing glass lens */}
      <svg
        ref={lensRef}
        className="flw-cursor-lens"
        width="32"
        height="32"
        viewBox="0 0 32 32"
        style={{ opacity: 0 }}
      >
        <rect
          ref={rectRef}
          x="2"
          y="2"
          width="28"
          height="28"
          rx="14"
          fill={lensFill}
          stroke={lensStroke}
          strokeWidth="1"
        />
      </svg>

      {/* Crisp macOS I-beam caret for text inputs & code blocks */}
      <div ref={ibeamRef} className="flw-cursor-ibeam" style={{ opacity: 0 }}>
        <svg width="14" height="24" viewBox="0 0 14 24" fill="none">
          <path
            d="M4 2.5C5.6 2.5 7 3.4 7 4.8V19.2C7 20.6 5.6 21.5 4 21.5M10 2.5C8.4 2.5 7 3.4 7 4.8V19.2C7 20.6 8.4 21.5 10 21.5"
            stroke={light ? '#ffffff' : '#0a0a0a'}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M4 2.5C5.6 2.5 7 3.4 7 4.8V19.2C7 20.6 5.6 21.5 4 21.5M10 2.5C8.4 2.5 7 3.4 7 4.8V19.2C7 20.6 8.4 21.5 10 21.5"
            stroke={caretColor}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Tactile macOS arrow pointer */}
      <div ref={arrowRef} className="flw-mac-cursor" style={{ opacity: 0 }}>
        <svg
          width="24"
          height="24"
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5.5 3.2L22.2 14.3L14.3 15.6L17.9 23.4L14.5 25L10.9 17.2L5.5 22.4V3.2Z"
            fill="#0a0a0a"
            stroke="#ffffff"
            strokeWidth="1.95"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
