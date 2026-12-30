import React, { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { Mic, Plus } from 'lucide-react';

const TICKS = 49;
const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface)]';

function GelButton({ children, ariaLabel, accent = false, iconOnly = false }) {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 320, damping: 18 });
  const sy = useSpring(y, { stiffness: 320, damping: 18 });
  const dragging = useRef(false);
  const origin = useRef({ x: 0, y: 0 });

  const scaleX = useTransform([sx, sy], ([lx, ly]) => {
    if (reduceMotion) return 1;
    const dx = Math.abs(lx);
    const dy = Math.abs(ly);
    return 1 + Math.min(0.18, dx * 0.004) - Math.min(0.08, dy * 0.002);
  });
  const scaleY = useTransform([sx, sy], ([lx, ly]) => {
    if (reduceMotion) return 1;
    const dx = Math.abs(lx);
    const dy = Math.abs(ly);
    return 1 + Math.min(0.18, dy * 0.004) - Math.min(0.08, dx * 0.002);
  });

  const onDown = (e) => {
    dragging.current = true;
    origin.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onMove = (e) => {
    if (!dragging.current || reduceMotion) return;
    const dx = (e.clientX - origin.current.x) * 0.42;
    const dy = (e.clientY - origin.current.y) * 0.42;
    const clamp = (v) => Math.max(-34, Math.min(34, v));
    x.set(clamp(dx));
    y.set(clamp(dy));
  };

  const onUp = () => {
    dragging.current = false;
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      type="button"
      aria-label={ariaLabel}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      style={{ x: sx, y: sy, scaleX, scaleY, touchAction: 'none' }}
      className={`inline-flex h-12 cursor-grab items-center justify-center rounded-full border font-semibold select-none backdrop-blur-xl active:cursor-grabbing ${
        iconOnly ? 'w-12 px-0' : 'px-5 text-[14px]'
      } ${
        accent
          ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)] shadow-[0_14px_30px_-14px_rgba(0,0,0,0.5)]'
          : 'border-[var(--border-strong)] bg-[var(--surface)]/78 text-[var(--text-primary)] shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_14px_30px_-14px_rgba(0,0,0,0.42)]'
      } ${FOCUS}`}
    >
      {children}
    </motion.button>
  );
}

/**
 * GlassButtonPull — rubber-band gel-dragging glass buttons suspended in front
 * of a precision 49-tick ruler, stretching along the pull vector and snapping back.
 * Adapted from bilalgursen/liquid-glass (MIT).
 */
export default function GlassButtonPull({ className = '' }) {
  return (
    <div className={`relative isolate flex h-[220px] w-full max-w-[460px] items-center justify-center gap-4 overflow-hidden rounded-3xl ${className}`}>
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-[7px]">
        {Array.from({ length: TICKS }, (_, i) => (
          <span
            key={i}
            className={`w-px bg-[var(--text-primary)]/18 ${i % 10 === 0 ? 'h-28' : i % 5 === 0 ? 'h-20' : 'h-10'}`}
            style={{
              opacity: Math.min(1, (1 - Math.abs(i - (TICKS - 1) / 2) / ((TICKS - 1) / 2)) / 0.42),
            }}
          />
        ))}
      </div>

      <GelButton ariaLabel="Add item" iconOnly>
        <Plus className="h-5 w-5" />
      </GelButton>
      <GelButton>Hold and drag</GelButton>
      <GelButton ariaLabel="Record voice" accent iconOnly>
        <Mic className="h-5 w-5" />
      </GelButton>
    </div>
  );
}
