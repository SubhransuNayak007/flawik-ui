import React, { useId, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function RbBlobCursor({ className = '' }) {
  const filterId = useId();
  const reduced = useReducedMotion();
  const boxRef = useRef(null);
  const [pos, setPos] = useState({ x: 180, y: 90 });

  const handleMove = (e) => {
    if (reduced || !boxRef.current) return;
    const rect = boxRef.current.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={boxRef}
      onPointerMove={handleMove}
      className={`relative flex h-[190px] w-full items-center justify-center overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)] ${className}`}
    >
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter id={filterId}>
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
            />
          </filter>
        </defs>
      </svg>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ filter: `url(#${filterId})` }}
      >
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            animate={{ x: pos.x - 22 + i * 6, y: pos.y - 22 + i * 4 }}
            transition={{
              type: 'spring',
              stiffness: 220 - i * 55,
              damping: 20 + i * 4,
            }}
            className="absolute top-0 left-0 rounded-full bg-[var(--component-accent,#007aff)]"
            style={{ width: 44 - i * 8, height: 44 - i * 8 }}
          />
        ))}
      </div>

      <span className="pointer-events-none relative z-10 text-[13px] text-[var(--text-secondary)]">
        Move pointer for gooey blob
      </span>
    </div>
  );
}
