import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const MAX_TRAIL = 14;

/**
 * Interactive stage that leaves a smooth fading trail of monochrome and blue dots behind the cursor.
 */
export default function CursorTrail({ className = '' }) {
  const stageRef = useRef(null);
  const idRef = useRef(0);
  const lastRef = useRef({ x: 0, y: 0, t: 0 });
  const timersRef = useRef(new Set());
  const [dots, setDots] = useState([]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timerId) => window.clearTimeout(timerId));
      timers.clear();
    };
  }, []);

  const handleMove = (e) => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = stageRef.current;
    if (!el) return;
    const now = performance.now();
    if (now - lastRef.current.t < 24) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const dist = Math.hypot(x - lastRef.current.x, y - lastRef.current.y);
    if (dist < 10) return;

    lastRef.current = { x, y, t: now };
    const id = ++idRef.current;
    const isBlue = id % 3 === 0;
    const size = 10 + (id % 4) * 5;
    setDots((prev) => [...prev.slice(-(MAX_TRAIL - 1)), { id, x, y, size, isBlue }]);

    const timerId = window.setTimeout(() => {
      timersRef.current.delete(timerId);
      setDots((prev) => prev.filter((d) => d.id !== id));
    }, 620);
    timersRef.current.add(timerId);
  };

  return (
    <div
      ref={stageRef}
      onPointerMove={handleMove}
      className={`relative flex h-[220px] w-full max-w-[460px] items-center justify-center overflow-hidden rounded-[26px] border border-[var(--border)] bg-[var(--surface)] shadow-[0_12px_32px_-20px_rgba(0,0,0,0.2)] ${className}`}
    >
      <p className="pointer-events-none select-none text-[13px] font-medium text-[var(--text-subtle)]">
        Move your cursor across this stage
      </p>
      <AnimatePresence>
        {dots.map((dot) => (
          <motion.span
            key={dot.id}
            aria-hidden="true"
            initial={{ opacity: 0.9, scale: 0.4 }}
            animate={{ opacity: 0, scale: 1.4 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute rounded-full"
            style={{
              left: dot.x - dot.size / 2,
              top: dot.y - dot.size / 2,
              width: dot.size,
              height: dot.size,
              backgroundColor: dot.isBlue ? 'var(--component-accent,#007aff)' : 'var(--text-primary)',
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
