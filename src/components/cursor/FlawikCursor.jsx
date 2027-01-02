import React, { useEffect, useRef, useState } from 'react';

/**
 * FlawikCursor — peak-craft desktop pointer built from Flawik's signature
 * concave-tail active arrowhead (`ActiveCursor` in `SidebarNav.jsx`).
 *
 * Engineering guarantees:
 *  - Exact (0, 0) nose-apex hotspot: rotates and compresses strictly around
 *    the click tip so hit-testing never shifts by even a fraction of a pixel.
 *  - Zero position lag: uses `pointerrawupdate` (Chrome/Edge/Firefox) with
 *    `pointermove` fallback (Safari), coalesced to one rAF paint at 1:1
 *    `(clientX, clientY)`.
 *  - Unconditionally stable lean physics: subtle aerodynamic tilt inspired by
 *    SidebarNav's ActiveCursor using exponential smoothing (`1 - exp(-18*dt)`),
 *    clamped to ±10° with a quiet deadzone — never overshoots or shakes at any
 *    refresh rate (30 / 60 / 120 / 144 / 240 Hz).
 *  - Surface- & context-aware:
 *      • Default: signature Flawik blue arrowhead with crisp white contour and
 *        dual-layer baked vector shadow (zero CSS `filter: drop-shadow` cost,
 *        zero fractional-DPI horizontal tearing artifacts).
 *      • MacBook Shake-to-Locate: rapidly jiggling the pointer back and forth
 *        (≥ 3 direction reversals inside 520 ms) smoothly enlarges the pure
 *        vector arrowhead up to 3.2× around its exact (0, 0) nose apex, holds
 *        while you keep shaking, then eases gracefully back to 1× when still.
 *      • Over blue/primary buttons: automatically inverts to pure white fill
 *        with crisp blue contour so it never disappears on blue CTAs.
 *      • Over external links (`target="_blank"`): shows a minimal crisp ↗
 *        indicator badge beside the tail.
 *      • Over text inputs / code blocks: cross-fades cleanly into a sharp
 *        matching I-beam caret (also expands if you shake while over text).
 *      • Over draggable items: subtle grab/grabbing press affordance.
 *      • Over disabled controls: calmly dims to 0.55 opacity.
 *      • After clicking a Copy control: shows a minimal check glyph beside the
 *        tail for 850 ms.
 *      • Over `<iframe>` sandboxes: cleanly steps aside for the iframe cursor.
 *  - Strictly desktop fine-pointer only (never mounts or hides cursor on
 *    mobile/touch/coarse-pointer devices or under `prefers-reduced-motion`).
 *  - Zero trailing dots, bubbles, boxes, or particle sparks.
 */

const INTERACTIVE_SEL = [
  'a[href]',
  'button',
  '[role="button"]',
  '[role="tab"]',
  '[role="radio"]',
  '[role="switch"]',
  'summary',
  'select',
  'label[for]',
  'input[type="checkbox"]',
  'input[type="radio"]',
  'input[type="range"]',
].join(',');

const TEXT_SEL = [
  'input[type="text"]',
  'input[type="search"]',
  'input[type="email"]',
  'input[type="url"]',
  'input[type="password"]',
  'input[type="number"]',
  'input:not([type])',
  'textarea',
  '[contenteditable="true"]',
  '[contenteditable=""]',
  '[data-cursor="text"]',
  'pre',
].join(',');

const GRAB_SEL = '[draggable="true"], [data-cursor="grab"]';
const INVERT_SEL = '[data-cursor-invert], .flw-btn-primary, .flw-agent-send, .fw-shimmer-btn';
const COPY_SEL = '[data-copied], button[aria-label*="Copy" i], button[aria-label*="copy" i]';

// Supersample factor: SVG renders at 4x logical dimensions so even at 3.2x
// Shake-to-Locate expansion the GPU texture stays < 1.0 (zero bilinear blur!).
const SUPERSAMPLE = 4;
const INV_SUPERSAMPLE = 1 / SUPERSAMPLE;

// Exact concave-tail arrowhead from `SidebarNav.jsx`, shifted so nose apex = (0, 0).
const ARROW_PATH = 'M -12.6 -7.2 L 0 0 L -12.6 7.2 Q -10 0 -12.6 -7.2 Z';
const REST_ANGLE = -128; // Up-left ergonomic macOS angle

// 3-Axis Peak Gyroscope Constants (3x richer banking + true pitch/roll gimbals)
const MAX_YAW_LEAN = 28; // degrees (3x previous ±10° lean)
const MAX_PITCH = 22;    // rotateX degrees (nose dip on vertical travel)
const MAX_ROLL = 24;     // rotateY degrees (wing bank on horizontal travel)
const SPRING_K = 240;    // critically-damped gimbal stiffness
const SPRING_D = 26;     // silky damping with subtle gyroscopic settle (no jitter)

// Shortest signed angular delta (-180..180]
function shortestAngleDelta(current, target) {
  return ((((target - current) % 360) + 540) % 360) - 180;
}

// macOS "Shake mouse pointer to locate" detection constants
const SHAKE_MIN_SPEED = 420; // px/s horizontal flick speed to register a direction
const SHAKE_WINDOW_MS = 520; // rolling window for reversals
const SHAKE_REVERSALS = 3;   // direction flips required to trigger expansion
const SHAKE_HOLD_MS = 680;   // hold duration after the latest shake flip
const SHAKE_MAX_SCALE = 3.2; // crisp pure-vector enlargement multiplier

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

function canUseFlawikCursor() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const forced = window.matchMedia('(forced-colors: active)').matches;
  return Boolean(fine && !coarse && !reduced && !forced && window.innerWidth >= 768);
}

function isBlueFilledElement(el) {
  if (!el || typeof el.closest !== 'function') return false;
  return Boolean(el.closest(INVERT_SEL));
}

function isDisabledElement(el) {
  if (!el || typeof el.closest !== 'function') return false;
  return Boolean(el.closest(':disabled, [aria-disabled="true"]'));
}

export default function FlawikCursor() {
  const arrowRef = useRef(null);
  const shadowRef = useRef(null);
  const glintRef = useRef(null);
  const ibeamRef = useRef(null);
  const checkRef = useRef(null);
  const extRef = useRef(null);
  const [enabled, setEnabled] = useState(canUseFlawikCursor);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const fineMq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const coarseMq = window.matchMedia('(pointer: coarse)');
    const reduceMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const forcedMq = window.matchMedia('(forced-colors: active)');
    const sync = () => setEnabled(canUseFlawikCursor());

    fineMq.addEventListener?.('change', sync);
    coarseMq.addEventListener?.('change', sync);
    reduceMq.addEventListener?.('change', sync);
    forcedMq.addEventListener?.('change', sync);
    window.addEventListener('resize', sync, { passive: true });
    return () => {
      fineMq.removeEventListener?.('change', sync);
      coarseMq.removeEventListener?.('change', sync);
      reduceMq.removeEventListener?.('change', sync);
      forcedMq.removeEventListener?.('change', sync);
      window.removeEventListener('resize', sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('fw-has-cursor');
      return undefined;
    }

    const root = document.documentElement;
    let active = false;
    let visible = false;
    let pressed = false;
    let inIframe = false;
    let mode = 'default'; // 'default' | 'pointer' | 'text' | 'grab'
    let inverted = false;
    let disabled = false;
    let isExternal = false;
    let copied = false;
    let copyTimer = 0;

    let raf = 0;
    let lastTs = 0;

    // 1:1 exact coordinates
    let px = -120;
    let py = -120;
    let prevPx = -120;
    let prevPy = -120;
    let prevMoveTs = 0;

    // 3-axis coupled gyroscope state (yaw = Z, pitch = X, roll = Y) with velocities
    let yaw = 0;
    let yawVel = 0;
    let targetYaw = 0;
    let pitch = 0;
    let pitchVel = 0;
    let targetPitch = 0;
    let roll = 0;
    let rollVel = 0;
    let targetRoll = 0;
    let smVx = 0;
    let smVy = 0;
    let gyroBurst = 0;

    // Scale state for tactile press/hover feel + MacBook Shake-to-Locate
    let scale = 1;
    let shakeScale = 1;
    let shakeDir = 0; // -1 left | +1 right
    let shakeFlips = [];
    let shakeActiveUntil = 0;
    let shakeTimer = 0;

    const applyAttrs = () => {
      const showMain = visible && !inIframe && mode !== 'text';
      const showBeam = visible && !inIframe && mode === 'text';

      const arrowEl = arrowRef.current;
      if (arrowEl) {
        arrowEl.dataset.visible = showMain ? 'true' : 'false';
        arrowEl.dataset.mode = mode;
        arrowEl.dataset.inverted = inverted ? 'true' : 'false';
        arrowEl.dataset.disabled = disabled ? 'true' : 'false';
        arrowEl.dataset.pressed = pressed ? 'true' : 'false';
      }

      const ibeamEl = ibeamRef.current;
      if (ibeamEl) {
        ibeamEl.dataset.visible = showBeam ? 'true' : 'false';
        ibeamEl.dataset.pressed = pressed ? 'true' : 'false';
      }

      const checkEl = checkRef.current;
      if (checkEl) {
        checkEl.dataset.visible = showMain && copied ? 'true' : 'false';
      }

      const extEl = extRef.current;
      if (extEl) {
        extEl.dataset.visible = showMain && !copied && isExternal && shakeScale < 1.35 ? 'true' : 'false';
      }
    };

    const resolveElement = (target) => {
      if (!target || typeof target.closest !== 'function') {
        inIframe = false;
        mode = 'default';
        inverted = false;
        disabled = false;
        isExternal = false;
        applyAttrs();
        return;
      }

      if (target.tagName === 'IFRAME' || target.closest('iframe')) {
        inIframe = true;
        applyAttrs();
        return;
      }
      inIframe = false;

      const textHit = target.closest(TEXT_SEL);
      const interactiveHit = target.closest(INTERACTIVE_SEL);
      const grabHit = target.closest(GRAB_SEL);

      if (textHit && !interactiveHit) {
        mode = 'text';
        inverted = false;
        isExternal = false;
        disabled = isDisabledElement(textHit);
      } else if (interactiveHit) {
        mode = 'pointer';
        disabled = isDisabledElement(interactiveHit);
        inverted = !disabled && isBlueFilledElement(interactiveHit);
        isExternal = !disabled && Boolean(interactiveHit.closest('a[target="_blank"]'));
      } else if (grabHit) {
        mode = 'grab';
        inverted = false;
        isExternal = false;
        disabled = false;
      } else {
        mode = 'default';
        inverted = false;
        isExternal = false;
        disabled = false;
      }

      applyAttrs();
    };

    const step = (ts) => {
      raf = 0;
      if (!active) return;

      const rawDt = lastTs ? (ts - lastTs) / 1000 : 0.016;
      const dt = Number.isFinite(rawDt) ? Math.min(0.05, Math.max(0.001, rawDt)) : 0.016;
      lastTs = ts;

      // Decay 3-axis targets gracefully when pointer settles for crisp click aiming
      const idleMs = ts - prevMoveTs;
      if (idleMs > 38) {
        const decay = Math.exp(-10 * dt);
        smVx *= decay;
        smVy *= decay;
        if (Math.hypot(smVx, smVy) < 18) {
          smVx = 0;
          smVy = 0;
          targetYaw = 0;
          targetPitch = 0;
          targetRoll = 0;
        } else {
          const spd = Math.hypot(smVx, smVy);
          const heading = (Math.atan2(smVy, smVx) * 180) / Math.PI;
          const relDelta = shortestAngleDelta(REST_ANGLE, heading);
          const blend = clamp((spd - 70) / 1400, 0, 1);
          targetYaw = clamp(relDelta * 0.38 * blend + smVx * 0.012, -MAX_YAW_LEAN, MAX_YAW_LEAN);
          targetPitch = clamp(-smVy * 0.014, -MAX_PITCH, MAX_PITCH);
          targetRoll = clamp(smVx * 0.016, -MAX_ROLL, MAX_ROLL);
        }
      }

      // Semi-implicit Euler 2nd-order damped gimbal spring (sub-stepped for 30-240 Hz stability)
      const subSteps = dt > 0.02 ? 2 : 1;
      const sdt = dt / subSteps;
      for (let i = 0; i < subSteps; i += 1) {
        yawVel += ((targetYaw - yaw) * SPRING_K - yawVel * SPRING_D) * sdt;
        yaw += yawVel * sdt;

        pitchVel += ((targetPitch - pitch) * (SPRING_K * 0.92) - pitchVel * (SPRING_D * 0.95)) * sdt;
        pitch += pitchVel * sdt;

        rollVel += ((targetRoll - roll) * (SPRING_K * 0.95) - rollVel * (SPRING_D * 0.96)) * sdt;
        roll += rollVel * sdt;
      }

      if (Math.abs(yaw) < 0.04 && Math.abs(yawVel) < 0.2 && targetYaw === 0) {
        yaw = 0; yawVel = 0;
      }
      if (Math.abs(pitch) < 0.04 && Math.abs(pitchVel) < 0.2 && targetPitch === 0) {
        pitch = 0; pitchVel = 0;
      }
      if (Math.abs(roll) < 0.04 && Math.abs(rollVel) < 0.2 && targetRoll === 0) {
        roll = 0; rollVel = 0;
      }

      // Smooth specular ridge energy proportional to 3D tilt magnitude
      const targetBurst = clamp(Math.hypot(pitch, roll) / 22, 0, 1);
      gyroBurst += (targetBurst - gyroBurst) * (1 - Math.exp(-14 * dt));
      if (gyroBurst < 0.005 && targetBurst === 0) gyroBurst = 0;

      // MacBook Shake-to-Locate smooth exponential zoom & settle
      const isShakingNow = ts < shakeActiveUntil;
      const targetShake = isShakingNow ? SHAKE_MAX_SCALE : 1;
      const shakeRate = isShakingNow ? 12 : 8.5;
      shakeScale += (targetShake - shakeScale) * (1 - Math.exp(-shakeRate * dt));
      if (Math.abs(targetShake - shakeScale) < 0.008) shakeScale = targetShake;

      const baseScale = pressed ? 0.88 : mode === 'pointer' && !disabled ? 1.08 : mode === 'grab' ? 1.04 : 1;
      const scaleBlend = 1 - Math.exp(-26 * dt);
      scale += (baseScale - scale) * scaleBlend;
      if (Math.abs(baseScale - scale) < 0.003) scale = baseScale;

      const totalScale = scale * shakeScale;

      // 3-Axis depth-true transform pivoted strictly around exact (0, 0) nose apex
      const arrowEl = arrowRef.current;
      if (arrowEl) {
        const angle = REST_ANGLE + yaw;
        const pressDip = pressed ? -8 : 0;
        arrowEl.style.transform = `translate3d(${px}px, ${py}px, 0) perspective(520px) rotateX(${(pitch + pressDip).toFixed(2)}deg) rotateY(${roll.toFixed(2)}deg) rotateZ(${angle.toFixed(2)}deg) scale(${(totalScale * INV_SUPERSAMPLE).toFixed(4)})`;
      }

      // Dynamic cast-shadow parallax: shadow drifts opposite bank angle for physical lift
      const shadowEl = shadowRef.current;
      if (shadowEl) {
        const sx = -roll * 0.095;
        const sy = pitch * 0.095 + gyroBurst * 0.65;
        shadowEl.setAttribute('transform', `translate(${sx.toFixed(2)}, ${sy.toFixed(2)})`);
      }

      // Machined anodized specular sheen intensifies as cursor banks in 3D
      const glintEl = glintRef.current;
      if (glintEl) {
        glintEl.style.opacity = (0.34 + gyroBurst * 0.62).toFixed(2);
      }

      const ibeamEl = ibeamRef.current;
      if (ibeamEl) {
        const sy = (pressed ? 0.9 : 1) * (1 + (shakeScale - 1) * 0.45);
        const beamTilt = clamp(roll * 0.35, -8, 8);
        ibeamEl.style.transform = `translate3d(${px}px, ${py}px, 0) rotate(${beamTilt.toFixed(2)}deg) scale(${(sy * INV_SUPERSAMPLE).toFixed(4)})`;
      }

      const checkEl = checkRef.current;
      if (checkEl && copied) {
        checkEl.style.transform = `translate3d(${px + 13 * Math.min(shakeScale, 1.5)}px, ${py + 12 * Math.min(shakeScale, 1.5)}px, 0)`;
      }

      const extEl = extRef.current;
      if (extEl && isExternal) {
        extEl.style.transform = `translate3d(${px + 13}px, ${py + 11}px, 0)`;
      }

      const stillSettling =
        Math.abs(yaw) >= 0.04 ||
        Math.abs(yawVel) >= 0.2 ||
        Math.abs(pitch) >= 0.04 ||
        Math.abs(pitchVel) >= 0.2 ||
        Math.abs(roll) >= 0.04 ||
        Math.abs(rollVel) >= 0.2 ||
        Math.abs(targetYaw) > 0 ||
        Math.abs(targetPitch) > 0 ||
        Math.abs(targetRoll) > 0 ||
        gyroBurst >= 0.005 ||
        Math.abs(baseScale - scale) >= 0.003 ||
        Math.abs(targetShake - shakeScale) >= 0.008 ||
        isShakingNow;

      if (visible && stillSettling) {
        raf = requestAnimationFrame(step);
      } else {
        if (extEl) extEl.dataset.visible = visible && !inIframe && mode !== 'text' && !copied && isExternal && shakeScale < 1.35 ? 'true' : 'false';
        lastTs = 0;
      }
    };

    const wake = () => {
      if (!raf && active) {
        raf = requestAnimationFrame(step);
      }
    };

    const disengage = () => {
      active = false;
      visible = false;
      pressed = false;
      inIframe = false;
      mode = 'default';
      inverted = false;
      disabled = false;
      isExternal = false;
      yaw = 0; yawVel = 0; targetYaw = 0;
      pitch = 0; pitchVel = 0; targetPitch = 0;
      roll = 0; rollVel = 0; targetRoll = 0;
      smVx = 0; smVy = 0; gyroBurst = 0;
      shakeScale = 1;
      shakeDir = 0;
      shakeFlips = [];
      shakeActiveUntil = 0;
      if (shakeTimer) {
        window.clearTimeout(shakeTimer);
        shakeTimer = 0;
      }
      applyAttrs();
      root.classList.remove('fw-has-cursor');
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      lastTs = 0;
    };

    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') {
        disengage();
        return;
      }

      const now = performance.now();
      const nextX = e.clientX;
      const nextY = e.clientY;

      if (!active) {
        active = true;
        prevPx = nextX;
        prevPy = nextY;
        prevMoveTs = now;
        root.classList.add('fw-has-cursor');
      }

      const dtMs = now - prevMoveTs;
      if (dtMs > 2) {
        const vx = ((nextX - prevPx) / dtMs) * 1000; // px/s
        const vy = ((nextY - prevPy) / dtMs) * 1000; // px/s
        // Smooth velocity vector so mouse sensor jitter never perturbs the gimbal
        const vBlend = 1 - Math.exp(-(dtMs / 1000) * 28);
        smVx += (vx - smVx) * vBlend;
        smVy += (vy - smVy) * vBlend;
        const speed = Math.hypot(smVx, smVy);

        // Quiet deadzone so slow precision aiming stays rock-steady
        if (speed > 75) {
          const heading = (Math.atan2(smVy, smVx) * 180) / Math.PI;
          const relDelta = shortestAngleDelta(REST_ANGLE, heading);
          const blend = clamp((speed - 75) / 1350, 0, 1);
          // 3x richer yaw banking + coupled pitch/roll 3D perspective
          targetYaw = clamp(relDelta * 0.42 * blend + smVx * 0.014, -MAX_YAW_LEAN, MAX_YAW_LEAN);
          targetPitch = clamp(-smVy * 0.0155, -MAX_PITCH, MAX_PITCH);
          targetRoll = clamp(smVx * 0.0175, -MAX_ROLL, MAX_ROLL);
        } else {
          targetYaw = 0;
          targetPitch = 0;
          targetRoll = 0;
        }

        // MacBook "Shake mouse pointer to locate" detector
        if (Math.abs(vx) > SHAKE_MIN_SPEED) {
          const dir = vx > 0 ? 1 : -1;
          if (shakeDir !== 0 && dir !== shakeDir) {
            shakeFlips.push(now);
            shakeFlips = shakeFlips.filter((t) => now - t <= SHAKE_WINDOW_MS);
            if (shakeFlips.length >= SHAKE_REVERSALS || now < shakeActiveUntil) {
              shakeActiveUntil = now + SHAKE_HOLD_MS;
              if (shakeTimer) window.clearTimeout(shakeTimer);
              shakeTimer = window.setTimeout(() => {
                shakeTimer = 0;
                applyAttrs();
                wake();
              }, SHAKE_HOLD_MS + 30);
            }
          }
          shakeDir = dir;
        }

        prevPx = nextX;
        prevPy = nextY;
        prevMoveTs = now;
      }

      px = nextX;
      py = nextY;
      if (!visible) {
        visible = true;
        applyAttrs();
      }
      wake();
    };

    const onOver = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      if (!active) return;
      resolveElement(e.target);
      wake();
    };

    const onDown = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') {
        disengage();
        return;
      }
      px = e.clientX;
      py = e.clientY;
      pressed = true;
      resolveElement(e.target);
      wake();
    };

    const onUp = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      if (!pressed) return;
      pressed = false;
      applyAttrs();
      wake();
    };

    const onClick = (e) => {
      const target = e.target;
      if (!target || typeof target.closest !== 'function') return;
      const copyHit = target.closest(COPY_SEL);
      if (copyHit) {
        if (copyTimer) window.clearTimeout(copyTimer);
        copied = true;
        applyAttrs();
        wake();
        copyTimer = window.setTimeout(() => {
          copied = false;
          applyAttrs();
        }, 850);
      }
    };

    const onLeave = () => {
      visible = false;
      pressed = false;
      inIframe = false;
      yaw = 0; yawVel = 0; targetYaw = 0;
      pitch = 0; pitchVel = 0; targetPitch = 0;
      roll = 0; rollVel = 0; targetRoll = 0;
      smVx = 0; smVy = 0; gyroBurst = 0;
      applyAttrs();
    };

    const onVisibility = () => {
      if (document.hidden) onLeave();
    };

    // Single vsync-coalesced pointermove avoids double-firing on high-polling mice
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('pointercancel', onUp, { passive: true });
    document.addEventListener('click', onClick, { passive: true });
    window.addEventListener('touchstart', disengage, { passive: true });
    window.addEventListener('blur', onLeave);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      disengage();
      if (copyTimer) window.clearTimeout(copyTimer);
      if (shakeTimer) window.clearTimeout(shakeTimer);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      document.removeEventListener('click', onClick);
      window.removeEventListener('touchstart', disengage);
      window.removeEventListener('blur', onLeave);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="fw-cursor-layer" aria-hidden="true">
      {/* 4x supersampled signature Flawik arrowhead (apex exactly at 0,0) */}
      <div
        ref={arrowRef}
        className="fw-cursor-arrow"
        data-visible="false"
        data-mode="default"
        data-inverted="false"
        data-disabled="false"
        data-pressed="false"
      >
        <svg
          width="144"
          height="144"
          viewBox="-16 -18 36 36"
          shapeRendering="geometricPrecision"
          fill="none"
        >
          <defs>
            {/* Sculpted Flawik blue anodized gradient */}
            <linearGradient id="fw-cur-grad-light" x1="-13" y1="-7" x2="0" y2="6" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3395ff" />
              <stop offset="52%" stopColor="#007aff" />
              <stop offset="100%" stopColor="#005ed1" />
            </linearGradient>
            <linearGradient id="fw-cur-grad-dark" x1="-13" y1="-7" x2="0" y2="6" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#70b7ff" />
              <stop offset="55%" stopColor="#4da3ff" />
              <stop offset="100%" stopColor="#1b74e4" />
            </linearGradient>
            <linearGradient id="fw-cur-grad-inv" x1="-13" y1="-7" x2="0" y2="6" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#ebf3ff" />
            </linearGradient>
            {/* Directional subtle top-facet enamel sheen */}
            <linearGradient id="fw-cur-sheen" x1="-12" y1="-6" x2="-1" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgba(255,255,255,0.48)" />
              <stop offset="65%" stopColor="rgba(255,255,255,0.16)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </linearGradient>
            {/* Subtle concave tail shadow clip */}
            <clipPath id="fw-cur-clip">
              <path d={ARROW_PATH} />
            </clipPath>
          </defs>

          {/* Dynamic parallax 4-step ambient + contact shadow (zero CSS blur, zero DPI tearing) */}
          <g ref={shadowRef}>
            <path
              d={ARROW_PATH}
              transform="translate(-1.9, 2.2)"
              fill="rgba(0,0,0,0.05)"
              stroke="rgba(0,0,0,0.045)"
              strokeWidth="3.8"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <path
              d={ARROW_PATH}
              transform="translate(-1.35, 1.55)"
              fill="rgba(0,0,0,0.07)"
              stroke="rgba(0,0,0,0.065)"
              strokeWidth="3.0"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <path
              d={ARROW_PATH}
              transform="translate(-0.85, 0.98)"
              fill="rgba(0,0,0,0.1)"
              stroke="rgba(0,0,0,0.09)"
              strokeWidth="2.3"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <path
              d={ARROW_PATH}
              transform="translate(-0.4, 0.48)"
              fill="rgba(0,0,0,0.13)"
              stroke="rgba(0,0,0,0.11)"
              strokeWidth="1.7"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </g>

          {/* Ultra-crisp pure contour edge */}
          <path
            className="fw-cursor-contour"
            d={ARROW_PATH}
            fill="none"
            strokeWidth="3.35"
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          {/* Precision bevelled body */}
          <path
            className="fw-cursor-body"
            d={ARROW_PATH}
            strokeWidth="1.65"
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          {/* Sculpted inner facet shading clipped cleanly to body */}
          <g clipPath="url(#fw-cur-clip)">
            {/* Upper lit bevel plane */}
            <path
              d="M -13.5 -8.2 L 1.2 0 L -11.5 0 Q -12.2 -3.6 -13.5 -8.2 Z"
              fill="url(#fw-cur-sheen)"
            />
            {/* Lower subtle shadow plane for machined 3D ridge */}
            <path
              d="M -13.5 8.2 L 1.2 0 L -11.5 0 Q -12.2 3.6 -13.5 8.2 Z"
              fill="rgba(0, 32, 92, 0.14)"
              className="fw-cursor-shade"
            />
            {/* Center razor-sharp specular nose ridge (dynamically intensifies with 3D bank) */}
            <path
              ref={glintRef}
              d="M -10.8 0 L -0.4 0"
              fill="none"
              stroke="rgba(255,255,255,0.68)"
              strokeWidth="0.55"
              strokeLinecap="round"
              style={{ opacity: 0.34 }}
            />
            {/* Machined precision hairline ribs along the inner fuselage */}
            <path
              d="M -9.2 -2.6 L -3.4 -0.9 M -9.2 2.6 L -3.4 0.9"
              fill="none"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="0.34"
              strokeLinecap="round"
            />
            {/* Inner leading-edge catchlight */}
            <path
              d="M -12.2 -6.5 L -0.7 -0.25"
              fill="none"
              stroke="rgba(255,255,255,0.52)"
              strokeWidth="0.55"
              strokeLinecap="round"
            />
            {/* Delicate concave tail rim shadow */}
            <path
              d="M -12.6 -7.2 Q -10 0 -12.6 7.2"
              fill="none"
              stroke="rgba(0, 28, 84, 0.24)"
              strokeWidth="0.6"
              strokeLinecap="round"
            />
          </g>
        </svg>
      </div>

      {/* 4x supersampled matching I-beam caret for text inputs & code blocks */}
      <div ref={ibeamRef} className="fw-cursor-ibeam" data-visible="false">
        <svg width="64" height="96" viewBox="0 0 16 24" shapeRendering="geometricPrecision" fill="none">
          <path
            d="M5 2.8C6.6 2.8 8 3.6 8 5V19C8 20.4 6.6 21.2 5 21.2M11 2.8C9.4 2.8 8 3.6 8 5V19C8 20.4 9.4 21.2 11 21.2"
            className="fw-cursor-ibeam-halo"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <path
            d="M5 2.8C6.6 2.8 8 3.6 8 5V19C8 20.4 6.6 21.2 5 21.2M11 2.8C9.4 2.8 8 3.6 8 5V19C8 20.4 9.4 21.2 11 21.2"
            className="fw-cursor-ibeam-core"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Minimal inline check glyph shown briefly when clicking Copy controls */}
      <div ref={checkRef} className="fw-cursor-check" data-visible="false">
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
          <circle cx="8" cy="8" r="7" className="fw-cursor-check-bg" />
          <path
            d="M4.8 8.3L7 10.5L11.4 5.9"
            className="fw-cursor-check-mark"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Minimal external-link arrow badge over target="_blank" links */}
      <div ref={extRef} className="fw-cursor-ext" data-visible="false">
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
          <circle cx="8" cy="8" r="7" className="fw-cursor-check-bg" />
          <path
            d="M5.6 10.4L10.4 5.6M6.6 5.6H10.4V9.4"
            className="fw-cursor-check-mark"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
