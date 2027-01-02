import React, { useEffect, useRef, useState } from 'react';

/**
 * Shortest signed angular delta in degrees (-180..180] so crossing
 * the +/-180 seam always turns the shortest way around.
 */
function shortestAngleDelta(current, target) {
  return ((((target - current) % 360) + 540) % 360) - 180;
}

/**
 * GyroscopeCursor — original MIT-licensed directional arrow cursor that
 * rotates smoothly toward its travel vector using shortest-arc angular
 * damping and velocity-scaled stretch.
 *
 * Works either scoped to a container (default, wrapping `children`) or
 * globally across the viewport (`global={true}`).
 * Honors `prefers-reduced-motion` and skips coarse/touch pointers.
 */
export default function GyroscopeCursor({
  children,
  className = '',
  global = false,
  size = 28,
  smoothing = 0.22,
  rotationSmoothing = 0.18,
  minSpeed = 0.35,
  showAngle = false,
  accentTip = false,
  hideNativeCursor = true,
  onHeadingChange,
}) {
  const zoneRef = useRef(null);
  const cursorRef = useRef(null);
  const badgeRef = useRef(null);
  const [active, setActive] = useState(false);
  const [supported] = useState(() => {
    if (typeof window === 'undefined') return false;
    const coarse = window.matchMedia?.('(pointer: coarse)').matches;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    return !coarse && !reduced;
  });

  const motionRef = useRef({
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
    prevX: 0,
    prevY: 0,
    angle: 0,
    angleVel: 0,
    pitch: 0,
    roll: 0,
    gimbalSpin: 0,
    scaleY: 1,
    pressed: false,
    visible: false,
    initialized: false,
    lastReport: 0,
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !supported) return undefined;

    let rafId = 0;
    const state = motionRef.current;
    const posEase = Math.min(0.95, Math.max(0.04, smoothing));
    const rotEase = Math.min(0.95, Math.max(0.04, rotationSmoothing));

    const applyTransform = () => {
      const el = cursorRef.current;
      if (!el) return;
      const pressScale = state.pressed ? 0.84 : 1;
      const stretch = state.scaleY * pressScale;
      const squash = (1 / Math.sqrt(Math.max(0.8, state.scaleY))) * pressScale;
      // True 3-axis perspective gimbal transform pivoted around center
      el.style.transform = `translate3d(${state.x}px, ${state.y}px, 0) translate(-50%, -50%) perspective(480px) rotateX(${state.pitch.toFixed(2)}deg) rotateY(${state.roll.toFixed(2)}deg) rotateZ(${state.angle.toFixed(2)}deg) scale(${squash.toFixed(3)}, ${stretch.toFixed(3)})`;
      el.style.opacity = state.visible ? '1' : '0';

      if (badgeRef.current) {
        const heading = ((Math.round(state.angle) % 360) + 360) % 360;
        badgeRef.current.style.transform = `translate3d(${state.x + size * 0.95}px, ${state.y + size * 0.72}px, 0)`;
        badgeRef.current.style.opacity = state.visible ? '1' : '0';
        badgeRef.current.textContent = `${String(heading).padStart(3, '0')}°`;
      }
    };

    const tick = (now) => {
      if (state.initialized) {
        const nextX = state.x + (state.targetX - state.x) * posEase;
        const nextY = state.y + (state.targetY - state.y) * posEase;
        const vx = nextX - state.prevX;
        const vy = nextY - state.prevY;
        const speed = Math.hypot(vx, vy);

        if (speed >= minSpeed) {
          const targetAngle = (Math.atan2(vy, vx) * 180) / Math.PI + 90;
          const delta = shortestAngleDelta(state.angle, targetAngle);
          // 3x responsive damped angular spring with natural banking inertia
          state.angleVel = state.angleVel * 0.62 + delta * Math.min(0.85, rotEase * 2.1);
          state.angle += state.angleVel;
        } else {
          state.angleVel *= 0.72;
          state.angle += state.angleVel;
        }

        // True pitch & roll derived from instantaneous velocity vector
        const targetPitch = Math.max(-24, Math.min(24, -vy * 1.45));
        const targetRoll = Math.max(-24, Math.min(24, vx * 1.45));
        state.pitch += (targetPitch - state.pitch) * 0.22;
        state.roll += (targetRoll - state.roll) * 0.22;

        const targetStretch = Math.min(1.26, 1 + speed * 0.015);
        state.scaleY += (targetStretch - state.scaleY) * 0.18;

        state.prevX = state.x;
        state.prevY = state.y;
        state.x = nextX;
        state.y = nextY;

        applyTransform();

        if (onHeadingChange && state.visible && now - state.lastReport > 45) {
          state.lastReport = now;
          const heading = ((Math.round(state.angle) % 360) + 360) % 360;
          onHeadingChange(heading, speed);
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const getCoords = (e) => {
      if (global) return { x: e.clientX, y: e.clientY };
      const rect = zoneRef.current?.getBoundingClientRect();
      if (!rect) return null;
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    const handleMove = (e) => {
      if (e.pointerType === 'touch') return;
      const pt = getCoords(e);
      if (!pt) return;
      if (!state.initialized) {
        state.x = pt.x;
        state.y = pt.y;
        state.prevX = pt.x;
        state.prevY = pt.y;
        state.initialized = true;
      }
      state.targetX = pt.x;
      state.targetY = pt.y;
      if (!state.visible) {
        state.visible = true;
        setActive(true);
      }
    };

    const handleDown = (e) => {
      if (e.pointerType === 'touch') return;
      state.pressed = true;
    };

    const handleUp = () => {
      state.pressed = false;
    };

    const handleLeave = () => {
      state.visible = false;
      state.pressed = false;
      setActive(false);
    };

    const target = global ? window : zoneRef.current;
    if (!target) return undefined;

    target.addEventListener('pointermove', handleMove, { passive: true });
    target.addEventListener('pointerdown', handleDown, { passive: true });
    window.addEventListener('pointerup', handleUp, { passive: true });
    if (global) {
      document.documentElement.addEventListener('pointerleave', handleLeave);
    } else {
      target.addEventListener('pointerleave', handleLeave);
    }

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      target.removeEventListener('pointermove', handleMove);
      target.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
      if (global) {
        document.documentElement.removeEventListener('pointerleave', handleLeave);
      } else {
        target.removeEventListener('pointerleave', handleLeave);
      }
    };
  }, [supported, global, smoothing, rotationSmoothing, minSpeed, size, onHeadingChange]);

  const cursorLayer = supported ? (
    <>
      <div
        ref={cursorRef}
        aria-hidden="true"
        className={`pointer-events-none left-0 top-0 z-50 opacity-0 transition-opacity duration-150 ${
          global ? 'fixed' : 'absolute'
        }`}
        style={{ width: size, height: size, willChange: 'transform, opacity' }}
      >
        <svg
          width={size}
          height={size}
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="block h-full w-full drop-shadow-[0_2px_6px_rgba(0,0,0,0.28)]"
        >
          {/* Subtle outer gimbal reticle ring */}
          <circle
            cx="14"
            cy="14"
            r="12.2"
            stroke="var(--border-strong, #a3a3a3)"
            strokeWidth="0.8"
            strokeDasharray="3 4"
            opacity="0.5"
          />
          <path
            d="M14 2.5L23.2 23.8L14 18.6L4.8 23.8L14 2.5Z"
            fill="var(--text-primary, #0a0a0a)"
            stroke="var(--surface, #ffffff)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Machined spine ridge for crisp 3D depth */}
          <path
            d="M14 3.8V18.1"
            stroke="var(--surface, #ffffff)"
            strokeWidth="0.9"
            strokeLinecap="round"
            opacity="0.38"
          />
          {accentTip && (
            <path
              d="M14 4.8L17.9 13.4L14 11.4L10.1 13.4L14 4.8Z"
              fill="var(--component-accent, #007aff)"
            />
          )}
        </svg>
      </div>

      {showAngle && (
        <span
          ref={badgeRef}
          aria-hidden="true"
          className={`pointer-events-none left-0 top-0 z-50 rounded-md border border-[var(--border-strong)] bg-[var(--surface)]/95 px-1.5 py-0.5 font-mono text-[10.5px] font-semibold tabular-nums text-[var(--text-primary)] opacity-0 shadow-xs backdrop-blur-xs transition-opacity duration-150 ${
            global ? 'fixed' : 'absolute'
          }`}
          style={{ willChange: 'transform, opacity' }}
        >
          000°
        </span>
      )}
    </>
  ) : null;

  if (global) {
    return (
      <>
        {children}
        {cursorLayer}
      </>
    );
  }

  return (
    <div
      ref={zoneRef}
      className={`relative overflow-hidden ${hideNativeCursor && active && supported ? 'cursor-none' : ''} ${className}`}
    >
      {children}
      {cursorLayer}
    </div>
  );
}
