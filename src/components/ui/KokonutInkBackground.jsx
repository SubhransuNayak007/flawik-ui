import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * KokonutInkBackground — interactive ink-wash backdrop where stirring disperses ink droplets that gently gather back.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutInkBackground({
  text = 'INK & QUIET',
  interactive = true,
  children,
  className = '',
  ...props
}) {
  const containerRef = useRef(null);
  const [drops, setDrops] = useState([
    { id: 1, x: 24, y: 38, r: 54 },
    { id: 2, x: 74, y: 62, r: 44 },
  ]);
  const [stir, setStir] = useState({ x: 0, y: 0, active: false });
  const reduceMotion = useReducedMotion();

  const handleClick = (e) => {
    if (!interactive) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setDrops((prev) => [...prev.slice(-5), { id: Date.now(), x, y, r: 36 + (prev.length % 3) * 14 }]);
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={(e) => {
        if (!interactive) return;
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect) return;
        setStir({
          x: ((e.clientX - rect.left) / rect.width - 0.5) * 24,
          y: ((e.clientY - rect.top) / rect.height - 0.5) * 24,
          active: true,
        });
      }}
      onPointerLeave={() => setStir({ x: 0, y: 0, active: false })}
      onClick={handleClick}
      className={`relative flex min-h-[240px] w-full cursor-crosshair items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 ${className}`}
      {...props}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {drops.map((d, i) => (
          <motion.span
            key={d.id}
            initial={reduceMotion ? false : { scale: 0.4, opacity: 0.5 }}
            animate={{
              scale: 1,
              opacity: 0.22,
              x: reduceMotion ? 0 : stir.x * (i % 2 === 0 ? 1 : -0.7),
              y: reduceMotion ? 0 : stir.y * (i % 2 === 0 ? -0.7 : 1),
            }}
            transition={{ type: 'spring', stiffness: 90, damping: 18 }}
            style={{
              left: `${d.x}%`,
              top: `${d.y}%`,
              width: d.r * 2,
              height: d.r * 2,
              transform: 'translate(-50%, -50%)',
            }}
            className={`absolute rounded-full blur-2xl ${
              i === drops.length - 1
                ? 'bg-[var(--component-accent,#007aff)]'
                : 'bg-neutral-900 dark:bg-neutral-100'
            }`}
          />
        ))}
      </div>

      <div className="relative z-10 text-center">
        <motion.div
          animate={
            reduceMotion
              ? undefined
              : {
                  letterSpacing: stir.active ? '0.06em' : '0.02em',
                  x: stir.x * 0.25,
                  y: stir.y * 0.25,
                }
          }
          transition={{ type: 'spring', stiffness: 140, damping: 20 }}
          className="text-[28px] font-semibold tracking-tight text-[var(--text-primary)] select-none"
        >
          {text}
        </motion.div>
        {children ?? (
          <p className="mt-1.5 text-[12px] text-[var(--text-secondary)]">
            Stir across the wash or click to drop a new dab of ink.
          </p>
        )}
      </div>
    </div>
  );
}
