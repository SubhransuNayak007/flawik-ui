import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

/**
 * ImageComparison — accessible split-slider comparing two layered views via
 * smooth pointer dragging and keyboard arrow keys.
 * Adapted from ibelick/motion-primitives (MIT).
 */
export default function ImageComparison({
  left,
  right,
  initial = 50,
  leftLabel = 'Light',
  rightLabel = 'Dark',
  className = '',
}) {
  const containerRef = useRef(null);
  const [percent, setPercent] = useState(initial);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = ((clientX - rect.left) / Math.max(rect.width, 1)) * 100;
    setPercent(Math.max(4, Math.min(96, next)));
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={(e) => {
        draggingRef.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (draggingRef.current) updateFromClientX(e.clientX);
      }}
      onPointerUp={(e) => {
        draggingRef.current = false;
        e.currentTarget.releasePointerCapture(e.pointerId);
      }}
      onPointerCancel={() => {
        draggingRef.current = false;
      }}
      style={{ touchAction: 'none' }}
      className={`relative h-full w-full cursor-ew-resize overflow-hidden rounded-[24px] border border-[var(--border)] select-none ${className}`}
    >
      {/* Right layer (full background) */}
      <div className="absolute inset-0">{right}</div>

      {/* Left layer clipped to slider percent */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
      >
        {left}
      </div>

      {/* Labels */}
      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[11.5px] font-semibold text-neutral-900">
        {leftLabel}
      </span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-black/80 px-2.5 py-0.5 text-[11.5px] font-semibold text-white">
        {rightLabel}
      </span>

      {/* Divider line & thumb */}
      <div
        aria-hidden="true"
        style={{ left: `${percent}%` }}
        className="pointer-events-none absolute inset-y-0 w-px -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(0,0,0,0.45)]"
      />
      <button
        type="button"
        role="slider"
        aria-label="Compare light and dark surfaces"
        aria-valuemin={4}
        aria-valuemax={96}
        aria-valuenow={Math.round(percent)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') {
            e.preventDefault();
            setPercent((p) => Math.max(4, p - 4));
          } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            setPercent((p) => Math.min(96, p + 4));
          }
        }}
        style={{ left: `${percent}%` }}
        className="absolute top-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize place-items-center rounded-full border border-black/15 bg-white text-neutral-900 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
      >
        <MoveHorizontal className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
