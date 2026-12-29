import React, { useState } from 'react';

/**
 * SpotlightLens — radial monochrome/accent light glow that tracks the pointer across a surface.
 * Adapted from ibelick/motion-primitives (MIT).
 */
export default function SpotlightLens({ children, size = 180, className = '' }) {
  const [pos, setPos] = useState({ x: 50, y: 50, active: false });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <div
      onPointerMove={handleMove}
      onPointerLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={`relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-200"
        style={{
          width: `${size}px`,
          height: `${size}px`,
          left: `${pos.x}px`,
          top: `${pos.y}px`,
          opacity: pos.active ? 0.22 : 0,
          background: 'radial-gradient(circle, var(--component-accent) 0%, transparent 70%)',
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
