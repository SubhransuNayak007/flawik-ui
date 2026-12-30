import React, { useEffect, useRef, useState } from 'react';

/**
 * Crisp, zero-lag macOS arrow cursor with subtle micro-particle hover sparks
 * on fine-pointer desktop devices.
 *
 * Design & reliability guarantees:
 *  - No trailing bubble/circle and no rectangular hover box around elements.
 *  - Pointer arrow and I-beam caret track `(clientX, clientY)` 1:1 on the next
 *    rAF frame: zero spring lag, zero velocity tilt wobble, zero shaking.
 *  - Hovering an interactive element (or clicking) emits a restrained burst of
 *    crisp pixel-like micro-particles on a single fixed overlay `<canvas>`:
 *      • zero DOM churn, zero layout reflow, zero SVG attribute resizing
 *      • auto-sleeps (0% idle CPU) the moment all particles finish fading
 *      • capped particle pool (MAX_PARTICLES = 48) and DPR capped at 2
 *  - Strictly disabled on mobile/touch/coarse-pointer devices and when
 *    `prefers-reduced-motion: reduce` is enabled.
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
].join(',');

const MAX_PARTICLES = 48;

function canUseDesktopCursor() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarseOnly = window.matchMedia('(pointer: coarse)').matches;
  return Boolean(fine && !coarseOnly && !reduced && window.innerWidth >= 768);
}

export default function MacCursor({ light = false }) {
  const arrowRef = useRef(null);
  const ibeamRef = useRef(null);
  const canvasRef = useRef(null);
  const lightRef = useRef(light);

  useEffect(() => {
    lightRef.current = light;
  }, [light]);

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
    const canvas = canvasRef.current;
    const ctx = canvas ? canvas.getContext('2d') : null;

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let dpr = Math.min(2, window.devicePixelRatio || 1);

    const resizeCanvas = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      if (!canvas || !ctx) return;
      canvas.width = Math.max(1, Math.round(vw * dpr));
      canvas.height = Math.max(1, Math.round(vh * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeCanvas();

    let active = false;
    let visible = false;
    let pressed = false;
    let mode = 'default'; // 'default' | 'interactive' | 'text'
    let raf = 0;
    let lastTs = 0;

    // Instant 1:1 pointer coordinates
    let px = -120;
    let py = -120;

    // Cached hover targets (zero per-pixel layout reads)
    let hoverEl = null;
    let lastBurstAt = 0;
    let spotEl = null;
    let spotRect = null;
    let lastSpotX = -1;
    let lastSpotY = -1;

    // Micro-particle pool (no DOM allocations)
    const particles = [];

    const clearSpot = () => {
      if (spotEl) {
        spotEl.removeAttribute('data-spot-active');
        spotEl = null;
        spotRect = null;
        lastSpotX = -1;
        lastSpotY = -1;
      }
    };

    const setVisibilityAttrs = () => {
      const arrowEl = arrowRef.current;
      const ibeamEl = ibeamRef.current;
      if (arrowEl) {
        arrowEl.dataset.visible = visible && mode !== 'text' ? 'true' : 'false';
      }
      if (ibeamEl) {
        ibeamEl.dataset.visible = visible && mode === 'text' ? 'true' : 'false';
      }
    };

    const emitParticles = (x, y, count, speedScale = 1) => {
      if (!ctx) return;
      const isLight = lightRef.current;
      const palette = isLight
        ? ['#0a0a0a', '#525252', '#007aff']
        : ['#ffffff', '#a3a3a3', '#4da3ff'];

      for (let i = 0; i < count; i++) {
        if (particles.length >= MAX_PARTICLES) particles.shift();
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.55;
        const speed = (42 + Math.random() * 68) * speedScale;
        const life = 0.28 + Math.random() * 0.18;
        particles.push({
          x: x + (Math.random() - 0.5) * 4,
          y: y + (Math.random() - 0.5) * 4,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 8,
          size: Math.random() > 0.4 ? 2.5 : 3.5,
          life,
          age: 0,
          square: Math.random() > 0.35, // crisp pixel-glitch feel mixed with dots
          color: palette[i === 0 ? 2 : i % 2],
        });
      }
    };

    const paintCursor = () => {
      const arrowEl = arrowRef.current;
      if (arrowEl) {
        const s = pressed ? 0.88 : 1;
        arrowEl.style.transform = `translate3d(${px}px, ${py}px, 0) scale(${s})`;
      }
      const ibeamEl = ibeamRef.current;
      if (ibeamEl) {
        const sy = pressed ? 0.9 : 1;
        ibeamEl.style.transform = `translate3d(${px}px, ${py}px, 0) scaleY(${sy})`;
      }
      if (spotEl && spotRect) {
        const sx = Math.round(px - spotRect.left);
        const sy = Math.round(py - spotRect.top);
        if (Math.abs(sx - lastSpotX) >= 2 || Math.abs(sy - lastSpotY) >= 2) {
          lastSpotX = sx;
          lastSpotY = sy;
          spotEl.style.setProperty('--spot-x', `${sx}px`);
          spotEl.style.setProperty('--spot-y', `${sy}px`);
        }
      }
    };

    const step = (ts) => {
      raf = 0;
      if (!active) return;

      const rawDt = lastTs ? (ts - lastTs) / 1000 : 0.016;
      const dt = Number.isFinite(rawDt) ? Math.min(0.05, Math.max(0.001, rawDt)) : 0.016;
      lastTs = ts;

      paintCursor();

      if (ctx) {
        ctx.clearRect(0, 0, vw, vh);
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.age += dt;
          if (p.age >= p.life) {
            particles.splice(i, 1);
            continue;
          }
          const t = p.age / p.life;
          const ease = 1 - t;
          const drag = Math.exp(-3.8 * dt);
          p.vx *= drag;
          p.vy = p.vy * drag + 48 * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;

          // Crisp pixel-glitch micro-jitter on very first ~60ms of life
          const gx = p.age < 0.065 ? (Math.random() - 0.5) * 2.2 : 0;
          const size = p.size * (0.55 + 0.45 * ease);

          ctx.globalAlpha = ease * 0.9;
          ctx.fillStyle = p.color;
          if (p.square) {
            ctx.fillRect(Math.round(p.x + gx - size / 2), Math.round(p.y - size / 2), size, size);
          } else {
            ctx.beginPath();
            ctx.arc(p.x + gx, p.y, size / 2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.globalAlpha = 1;
      }

      if (particles.length > 0) {
        raf = requestAnimationFrame(step);
      } else {
        lastTs = 0;
      }
    };

    const wake = () => {
      if (!raf && active) {
        raf = requestAnimationFrame(step);
      }
    };

    const resolveTarget = (target) => {
      if (!target || typeof target.closest !== 'function') {
        mode = 'default';
        hoverEl = null;
        clearSpot();
        setVisibilityAttrs();
        return;
      }

      const textHit = target.closest(TEXT_SEL);
      const interactiveHit = target.closest(INTERACTIVE_SEL);

      if (textHit && !interactiveHit) {
        mode = 'text';
        hoverEl = null;
      } else if (interactiveHit) {
        mode = 'interactive';
        if (interactiveHit !== hoverEl) {
          hoverEl = interactiveHit;
          const now = performance.now();
          if (now - lastBurstAt > 90) {
            lastBurstAt = now;
            emitParticles(px, py, 6, 0.85);
            wake();
          }
        }
      } else {
        mode = 'default';
        hoverEl = null;
      }

      const nextSpot = target.closest(SPOTLIGHT_SEL);
      if (nextSpot !== spotEl) {
        clearSpot();
        if (nextSpot) {
          spotEl = nextSpot;
          spotRect = nextSpot.getBoundingClientRect();
          spotEl.setAttribute('data-spot-active', 'true');
        }
      }

      setVisibilityAttrs();
    };

    const disengage = () => {
      visible = false;
      active = false;
      pressed = false;
      mode = 'default';
      hoverEl = null;
      particles.length = 0;
      if (ctx) ctx.clearRect(0, 0, vw, vh);
      clearSpot();
      setVisibilityAttrs();
      root.classList.remove('flw-has-cursor');
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      lastTs = 0;
    };

    const onMove = (e) => {
      if (e.pointerType !== 'mouse') {
        disengage();
        return;
      }
      px = e.clientX;
      py = e.clientY;
      if (!active) {
        active = true;
        root.classList.add('flw-has-cursor');
      }
      if (!visible) {
        visible = true;
        setVisibilityAttrs();
      }
      wake();
    };

    const onOver = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      if (!active) return;
      resolveTarget(e.target);
    };

    const onDown = (e) => {
      if (e.pointerType !== 'mouse') {
        disengage();
        return;
      }
      px = e.clientX;
      py = e.clientY;
      pressed = true;
      emitParticles(px, py, 9, 1.15);
      setVisibilityAttrs();
      wake();
    };

    const onUp = () => {
      if (!pressed) return;
      pressed = false;
      setVisibilityAttrs();
      wake();
    };

    const onLeave = () => {
      visible = false;
      pressed = false;
      hoverEl = null;
      clearSpot();
      setVisibilityAttrs();
    };

    const onScroll = () => {
      spotRect = null;
      if (spotEl) {
        spotEl.removeAttribute('data-spot-active');
        spotEl = null;
      }
      hoverEl = null;
    };

    const onResize = () => {
      onScroll();
      resizeCanvas();
    };

    const onVisibility = () => {
      if (document.hidden) onLeave();
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('pointercancel', onUp, { passive: true });
    window.addEventListener('touchstart', disengage, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('blur', onLeave);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      disengage();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      window.removeEventListener('touchstart', disengage);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('blur', onLeave);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [enabled]);

  if (!enabled) return null;

  const caretStroke = light ? '#0a0a0a' : '#ffffff';
  const caretHalo = light ? '#ffffff' : '#0a0a0a';

  return (
    <div className="flw-cursor-root" aria-hidden="true">
      {/* Crisp micro-particle hover/click spark layer (auto-sleeps when idle) */}
      <canvas ref={canvasRef} className="flw-cursor-canvas" />

      {/* Crisp macOS I-beam caret for text inputs & code blocks */}
      <div ref={ibeamRef} className="flw-cursor-ibeam" data-visible="false">
        <svg width="14" height="24" viewBox="0 0 14 24" fill="none">
          <path
            d="M4 2.5C5.6 2.5 7 3.4 7 4.8V19.2C7 20.6 5.6 21.5 4 21.5M10 2.5C8.4 2.5 7 3.4 7 4.8V19.2C7 20.6 8.4 21.5 10 21.5"
            stroke={caretHalo}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M4 2.5C5.6 2.5 7 3.4 7 4.8V19.2C7 20.6 5.6 21.5 4 21.5M10 2.5C8.4 2.5 7 3.4 7 4.8V19.2C7 20.6 8.4 21.5 10 21.5"
            stroke={caretStroke}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Instant 1:1 macOS arrow with shadow baked cleanly into SVG path */}
      <div ref={arrowRef} className="flw-mac-cursor" data-visible="false">
        <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
          <path
            d="M6.2 4.6L22.9 15.7L15 17L18.6 24.8L15.2 26.4L11.6 18.6L6.2 23.8V4.6Z"
            fill="rgba(0,0,0,0.22)"
          />
          <path
            d="M5.5 3.2L22.2 14.3L14.3 15.6L17.9 23.4L14.5 25L10.9 17.2L5.5 22.4V3.2Z"
            fill="#0a0a0a"
            stroke="#ffffff"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
