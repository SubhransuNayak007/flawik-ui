import React, { useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export default function RbVariableProximity({
  text = 'Move close to wake Miso',
  radius = 90,
  className = '',
}) {
  const reduced = useReducedMotion();
  const containerRef = useRef(null);
  const [pointer, setPointer] = useState(null);
  const chars = Array.from(text);

  const handleMove = (e) => {
    if (reduced || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setPointer({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      w: rect.width || 1,
      h: rect.height || 40,
    });
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handleMove}
      onPointerLeave={() => setPointer(null)}
      className={`inline-flex flex-wrap justify-center select-none ${className}`}
      aria-label={text}
    >
      {chars.map((ch, i) => {
        let proximity = 0;
        if (pointer) {
          const cx = ((i + 0.5) / chars.length) * pointer.w;
          const cy = pointer.h / 2;
          const dist = Math.hypot(pointer.x - cx, pointer.y - cy);
          proximity = Math.max(0, 1 - dist / radius);
        }
        return (
          <span
            key={i}
            aria-hidden="true"
            className="inline-block transition-transform duration-100 ease-out"
            style={{
              fontWeight: Math.round(400 + proximity * 400),
              transform: `scale(${(1 + proximity * 0.28).toFixed(3)}) translateY(${(-proximity * 4).toFixed(1)}px)`,
              color: proximity > 0.5 ? 'var(--component-accent, #007aff)' : 'var(--text-primary)',
            }}
          >
            {ch === ' ' ? '\u00A0' : ch}
          </span>
        );
      })}
    </div>
  );
}
