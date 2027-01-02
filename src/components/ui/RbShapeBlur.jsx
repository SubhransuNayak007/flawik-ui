import React, { useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export default function RbShapeBlur({
  shape = 'circle',
  className = '',
}) {
  const reduced = useReducedMotion();
  const boxRef = useRef(null);
  const [pos, setPos] = useState({ x: 50, y: 50 });

  const handleMove = (e) => {
    if (reduced || !boxRef.current) return;
    const rect = boxRef.current.getBoundingClientRect();
    setPos({
      x: ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100,
      y: ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100,
    });
  };

  const radius = shape === 'square' ? '28px' : '9999px';

  return (
    <div
      ref={boxRef}
      onPointerMove={handleMove}
      className={`relative flex h-[200px] w-full items-center justify-center overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none h-32 w-32 border-2 border-[var(--component-accent,#007aff)]/70 transition-transform duration-200 ease-out"
        style={{
          borderRadius: radius,
          filter: 'blur(12px)',
          transform: `translate(${(pos.x - 50) * 0.7}px, ${(pos.y - 50) * 0.7}px)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-24 w-24 border border-[var(--text-primary)]/20"
        style={{ borderRadius: radius }}
      />
      <span className="pointer-events-none absolute text-[13px] font-semibold text-[var(--text-primary)]">
        Miso&apos;s Halo
      </span>
    </div>
  );
}
