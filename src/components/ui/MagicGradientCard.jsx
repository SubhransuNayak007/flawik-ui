import React, { useState } from 'react';

/**
 * MagicGradientCard — pointer-tracked radial spotlight border and surface
 * sheen card using pure neutral and blue tokens.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function MagicGradientCard({ className = '' }) {
  const [pos, setPos] = useState({ x: 160, y: 90, active: false });

  return (
    <div
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setPos({ x: e.clientX - r.left, y: e.clientY - r.top, active: true });
      }}
      onPointerLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={`relative w-full max-w-[330px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_14px_34px_-22px_rgba(0,0,0,0.3)] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        style={{
          opacity: pos.active ? 1 : 0.35,
          background: `radial-gradient(220px circle at ${pos.x}px ${pos.y}px, color-mix(in srgb, var(--component-accent,#007aff) 20%, transparent), transparent 70%)`,
        }}
      />
      <div className="relative z-10">
        <p className="text-[12px] font-semibold text-[var(--component-accent,#007aff)]">Spotlight surface</p>
        <h3 className="mt-1.5 text-[18px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
          Magic Card
        </h3>
        <p className="mt-1.5 text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
          Move your pointer across this reading card to sweep the optical radial glow across its surface.
        </p>
      </div>
    </div>
  );
}
