import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * KokonutLiquidSlider — tactile pill slider with liquid fill and tabular readout.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutLiquidSlider({
  value: valueProp,
  defaultValue = 650,
  onValueChange,
  min = 0,
  max = 1000,
  step = 25,
  unit = 'ml',
  label = 'Cat water bowl',
  className = '',
}) {
  const [internal, setInternal] = useState(defaultValue);
  const value = valueProp ?? internal;
  const trackRef = useRef(null);
  const dragging = useRef(false);
  const reduceMotion = useReducedMotion();

  const ratio = Math.min(1, Math.max(0, (value - min) / (max - min || 1)));

  const updateFromClientX = (clientX) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect) return;
    const raw = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const stepped = Math.round((min + raw * (max - min)) / step) * step;
    const clamped = Math.min(max, Math.max(min, stepped));
    if (valueProp === undefined) setInternal(clamped);
    onValueChange?.(clamped);
  };

  return (
    <div className={`w-full max-w-[320px] select-none ${className}`}>
      <div className="mb-2 flex items-baseline justify-between">
        <span className="text-[12px] font-semibold text-[var(--text-primary)]">{label}</span>
        <span className="text-[12px] font-semibold text-[var(--component-accent,#007aff)] tabular-nums">
          {value} {unit}
        </span>
      </div>

      <div
        ref={trackRef}
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        onKeyDown={(e) => {
          const delta = e.key === 'ArrowRight' || e.key === 'ArrowUp' ? step : e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? -step : 0;
          if (!delta) return;
          e.preventDefault();
          const next = Math.min(max, Math.max(min, value + delta));
          if (valueProp === undefined) setInternal(next);
          onValueChange?.(next);
        }}
        onPointerDown={(e) => {
          dragging.current = true;
          e.currentTarget.setPointerCapture?.(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (dragging.current) updateFromClientX(e.clientX);
        }}
        onPointerUp={() => {
          dragging.current = false;
        }}
        className="relative h-11 w-full cursor-ew-resize overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--sunken)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
      >
        <motion.div
          aria-hidden="true"
          animate={{ scaleX: ratio }}
          transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 340, damping: 32 }}
          style={{ transformOrigin: 'left center' }}
          className="absolute inset-0 bg-[var(--component-accent-fill,#0071eb)] opacity-90"
        />
        <div className="pointer-events-none relative z-10 flex h-full items-center justify-between px-3.5 text-[11px] font-semibold">
          <span className={ratio > 0.25 ? 'text-white' : 'text-[var(--text-secondary)]'}>
            {Math.round(ratio * 100)}%
          </span>
          <span className={ratio > 0.85 ? 'text-white' : 'text-[var(--text-subtle)]'}>
            {max} {unit}
          </span>
        </div>
      </div>
    </div>
  );
}
