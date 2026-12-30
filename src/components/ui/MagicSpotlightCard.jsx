import React, { useRef, useState } from 'react';

/**
 * MagicSpotlightCard — dark/light card projecting a crisp pointer-tracked blue rim glow.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function MagicSpotlightCard() {
  const [pos, setPos] = useState({ x: 140, y: 80, active: false });
  const rectRef = useRef(null);
  return (
    <div
      onPointerEnter={(e) => {
        rectRef.current = e.currentTarget.getBoundingClientRect();
      }}
      onPointerMove={(e) => {
        const r = rectRef.current || e.currentTarget.getBoundingClientRect();
        rectRef.current = r;
        setPos({ x: e.clientX - r.left, y: e.clientY - r.top, active: true });
      }}
      onPointerLeave={() => {
        rectRef.current = null;
        setPos((p) => ({ ...p, active: false }));
      }}
      className="relative w-[300px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-200"
        style={{
          width: 180,
          height: 180,
          left: pos.x,
          top: pos.y,
          opacity: pos.active ? 0.2 : 0,
          background: 'radial-gradient(circle, #007AFF, transparent 70%)',
        }}
      />
      <p className="relative z-10 text-[12px] font-semibold text-[var(--component-accent)]">Magic Card</p>
      <h3 className="relative z-10 mt-1 text-[18px] font-semibold text-[var(--text-primary)]">Cursor Spotlight</h3>
      <p className="relative z-10 mt-1 text-[12px] text-[var(--text-secondary)]">Move across the surface to illuminate.</p>
    </div>
  );
}
