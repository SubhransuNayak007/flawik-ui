import React, { useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export default function RbTextPressure({
  text = 'WHISKERS',
  maxScaleY = 1.45,
  className = '',
}) {
  const reduced = useReducedMotion();
  const containerRef = useRef(null);
  const [pointer, setPointer] = useState(null);
  const chars = Array.from(text);

  const handleMove = (e) => {
    if (reduced || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setPointer({ x: e.clientX - rect.left, w: rect.width || 1 });
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handleMove}
      onPointerLeave={() => setPointer(null)}
      className={`inline-flex cursor-default items-center justify-center select-none ${className}`}
      aria-label={text}
    >
      {chars.map((ch, i) => {
        let influence = 0;
        if (pointer) {
          const charCenter = ((i + 0.5) / chars.length) * pointer.w;
          const dist = Math.abs(pointer.x - charCenter);
          influence = Math.max(0, 1 - dist / (pointer.w * 0.32));
        }
        const scaleY = 1 + influence * (maxScaleY - 1);
        const scaleX = 1 - influence * 0.14;
        return (
          <span
            key={`${i}-${ch}`}
            aria-hidden="true"
            className="inline-block font-semibold tracking-tight text-[var(--text-primary)] transition-transform duration-100 ease-out"
            style={{
              transform: `scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`,
              color: influence > 0.55 ? 'var(--component-accent, #007aff)' : 'var(--text-primary)',
            }}
          >
            {ch === ' ' ? '\u00A0' : ch}
          </span>
        );
      })}
    </div>
  );
}
