import React, { useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export default function RbMagnetLines({
  rows = 7,
  columns = 9,
  className = '',
}) {
  const reduced = useReducedMotion();
  const gridRef = useRef(null);
  const [pointer, setPointer] = useState(null);

  const handleMove = (e) => {
    if (reduced || !gridRef.current) return;
    const rect = gridRef.current.getBoundingClientRect();
    setPointer({ x: e.clientX - rect.left, y: e.clientY - rect.top, w: rect.width, h: rect.height });
  };

  const items = Array.from({ length: rows * columns }, (_, idx) => idx);

  return (
    <div
      ref={gridRef}
      onPointerMove={handleMove}
      onPointerLeave={() => setPointer(null)}
      className={`grid w-full place-items-center gap-3 rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-6 ${className}`}
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
      aria-label="Magnetic line field"
    >
      {items.map((idx) => {
        const r = Math.floor(idx / columns);
        const c = idx % columns;
        let deg = -35;
        let near = false;

        if (pointer) {
          const cx = ((c + 0.5) / columns) * pointer.w;
          const cy = ((r + 0.5) / rows) * pointer.h;
          const dx = pointer.x - cx;
          const dy = pointer.y - cy;
          deg = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
          near = Math.hypot(dx, dy) < 85;
        }

        return (
          <div
            key={idx}
            className="h-5 w-[2px] rounded-full transition-transform duration-150 ease-out"
            style={{
              transform: `rotate(${deg.toFixed(1)}deg)`,
              backgroundColor: near ? 'var(--component-accent, #007aff)' : 'var(--text-primary)',
              opacity: near ? 1 : 0.35,
            }}
          />
        );
      })}
    </div>
  );
}
