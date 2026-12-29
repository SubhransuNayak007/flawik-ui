import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';

/**
 * LiquidSlideConfirm — tactile slide-to-confirm glass pill with spring
 * resistance, progressive fill, keyboard activation, and confirmed state.
 * Adapted from bilalgursen/liquid-glass (MIT).
 */
export default function LiquidSlideConfirm({
  label = 'Slide to feed the cat',
  confirmedLabel = 'Treats dispensed',
  onConfirm,
  width = 300,
  className = '',
}) {
  const trackRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const [confirmed, setConfirmed] = useState(false);
  const [dragging, setDragging] = useState(false);

  const THUMB = 48;
  const PAD = 4;
  const maxTravel = Math.max(120, width - THUMB - PAD * 2);

  const rawX = useMotionValue(0);
  const x = useSpring(rawX, reduceMotion ? { stiffness: 900, damping: 80 } : { stiffness: 420, damping: 32, mass: 0.8 });
  const fillWidth = useTransform(x, (v) => v + THUMB);
  const labelOpacity = useTransform(x, [0, maxTravel * 0.55], [1, 0]);

  const finish = () => {
    setConfirmed(true);
    rawX.set(maxTravel);
    onConfirm?.();
  };

  const reset = () => {
    setConfirmed(false);
    rawX.set(0);
  };

  const onPointerDown = (e) => {
    if (confirmed) return;
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!dragging || confirmed || !trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const next = Math.max(0, Math.min(maxTravel, e.clientX - rect.left - THUMB / 2 - PAD));
    rawX.set(next);
  };

  const onPointerUp = () => {
    if (!dragging) return;
    setDragging(false);
    if (rawX.get() >= maxTravel * 0.82) finish();
    else rawX.set(0);
  };

  return (
    <div className={`flex flex-col items-center gap-3 ${className}`}>
      <div
        ref={trackRef}
        style={{ width }}
        className="relative h-14 max-w-full rounded-full border border-[var(--border)] bg-[var(--sunken)] p-1 shadow-[inset_0_2px_8px_rgba(0,0,0,0.12)] select-none"
      >
        {/* Progressive accent fill */}
        <motion.div
          aria-hidden="true"
          style={{ width: fillWidth }}
          className={`pointer-events-none absolute left-1 top-1 bottom-1 rounded-full transition-colors ${
            confirmed ? 'bg-[var(--component-accent-fill,#0071eb)]' : 'bg-[var(--elevated)]'
          }`}
        />

        {/* Label */}
        <motion.span
          style={{ opacity: confirmed ? 1 : labelOpacity }}
          className={`pointer-events-none absolute inset-0 flex items-center justify-center pl-8 text-[13px] font-semibold ${
            confirmed ? 'pl-0 pr-10 text-white' : 'text-[var(--text-secondary)]'
          }`}
        >
          {confirmed ? confirmedLabel : label}
        </motion.span>

        {/* Glass thumb */}
        <motion.button
          type="button"
          role="slider"
          aria-label={label}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={confirmed ? 100 : 0}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onKeyDown={(e) => {
            if (!confirmed && (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight')) {
              e.preventDefault();
              finish();
            } else if (confirmed && (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowLeft')) {
              e.preventDefault();
              reset();
            }
          }}
          style={{ x, width: THUMB, height: THUMB, touchAction: 'none' }}
          whileTap={reduceMotion ? undefined : { scale: 0.94 }}
          className="relative z-10 grid cursor-grab place-items-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] shadow-[0_6px_18px_-6px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.4)] active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          {confirmed ? (
            <Check className="h-5 w-5 text-[var(--component-accent,#007aff)]" aria-hidden="true" />
          ) : (
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          )}
        </motion.button>
      </div>

      {confirmed && (
        <button
          type="button"
          onClick={reset}
          className="cursor-pointer rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1 text-[12px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--elevated)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          Reset slider
        </button>
      )}
    </div>
  );
}
