import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

export default function RbTextCursor({
  text = 'PURR',
  maxPoints = 12,
  minDistance = 28,
  className = '',
}) {
  const reduced = useReducedMotion();
  const boxRef = useRef(null);
  const lastRef = useRef({ x: 0, y: 0, id: 0 });
  const [trail, setTrail] = useState([]);

  const handleMove = (e) => {
    if (reduced || !boxRef.current) return;
    const rect = boxRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const dx = x - lastRef.current.x;
    const dy = y - lastRef.current.y;
    if (Math.hypot(dx, dy) < minDistance) return;

    const id = lastRef.current.id + 1;
    lastRef.current = { x, y, id };
    const angle = Math.atan2(dy, dx) * (180 / Math.PI) * 0.25;

    setTrail((prev) => [...prev.slice(-(maxPoints - 1)), { id, x, y, angle }]);
  };

  return (
    <div
      ref={boxRef}
      onPointerMove={handleMove}
      onPointerLeave={() => setTrail([])}
      className={`relative flex min-h-[180px] w-full items-center justify-center overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)] select-none ${className}`}
    >
      <span className="pointer-events-none text-[13px] text-[var(--text-subtle)]">
        Glide pointer here
      </span>
      <AnimatePresence>
        {trail.map((pt, idx) => (
          <motion.span
            key={pt.id}
            initial={{ opacity: 0.95, scale: 0.7 }}
            animate={{ opacity: 0, scale: 1.15 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
            className="pointer-events-none absolute top-0 left-0 font-semibold tracking-wider"
            style={{
              transform: `translate(${pt.x}px, ${pt.y}px) translate(-50%, -50%) rotate(${pt.angle}deg)`,
              color:
                idx === trail.length - 1
                  ? 'var(--component-accent, #007aff)'
                  : 'var(--text-primary)',
            }}
          >
            {text}
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  );
}
