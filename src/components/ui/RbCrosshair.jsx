import React, { useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export default function RbCrosshair({ children, className = '' }) {
  const reduced = useReducedMotion();
  const boxRef = useRef(null);
  const [pos, setPos] = useState(null);

  const handleMove = (e) => {
    if (reduced || !boxRef.current) return;
    const rect = boxRef.current.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={boxRef}
      onPointerMove={handleMove}
      onPointerLeave={() => setPos(null)}
      className={`relative flex min-h-[180px] w-full items-center justify-center overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)] ${className}`}
    >
      {children}
      {pos && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 left-0 w-px bg-[var(--component-accent,#007aff)]/60"
            style={{ transform: `translateX(${pos.x}px)` }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 left-0 top-0 h-px bg-[var(--component-accent,#007aff)]/60"
            style={{ transform: `translateY(${pos.y}px)` }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 h-2.5 w-2.5 rounded-full border border-[var(--component-accent,#007aff)] bg-[var(--surface)]"
            style={{ transform: `translate(${pos.x - 5}px, ${pos.y - 5}px)` }}
          />
        </>
      )}
    </div>
  );
}
