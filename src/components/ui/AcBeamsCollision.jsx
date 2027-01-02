import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const BEAMS = [
  { id: 'b1', x: '16%', duration: 2.8, delay: 0.2, accent: false },
  { id: 'b2', x: '34%', duration: 3.4, delay: 1.1, accent: true },
  { id: 'b3', x: '52%', duration: 2.5, delay: 0.6, accent: false },
  { id: 'b4', x: '70%', duration: 3.1, delay: 1.7, accent: true },
  { id: 'b5', x: '86%', duration: 2.9, delay: 0.9, accent: false },
];

/**
 * AcBeamsCollision — Vertical light beams falling toward a floor bar that
 * emit radial monochrome/blue spark bursts on impact.
 */
export default function AcBeamsCollision({
  children,
  className = '',
}) {
  const reduceMotion = useReducedMotion();
  const [sparks, setSparks] = useState([]);
  const idRef = useRef(0);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const timers = BEAMS.map((beam) => {
      const intervalMs = beam.duration * 1000;
      const startTimeout = setTimeout(() => {
        const trigger = () => {
          const sparkId = ++idRef.current;
          setSparks((prev) => [...prev.slice(-8), { id: sparkId, x: beam.x, accent: beam.accent }]);
          setTimeout(() => {
            setSparks((prev) => prev.filter((s) => s.id !== sparkId));
          }, 650);
        };
        trigger();
        const iv = setInterval(trigger, intervalMs);
        timers.push(iv);
      }, beam.delay * 1000);
      return startTimeout;
    });

    return () => {
      timers.forEach((t) => {
        clearTimeout(t);
        clearInterval(t);
      });
    };
  }, [reduceMotion]);

  return (
    <div
      className={`relative flex w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-6 py-10 ${className}`}
    >
      {/* Falling beams */}
      {!reduceMotion &&
        BEAMS.map((beam) => (
          <motion.span
            key={beam.id}
            aria-hidden="true"
            initial={{ y: -90, opacity: 0 }}
            animate={{ y: 240, opacity: [0, 1, 1, 0] }}
            transition={{
              duration: beam.duration,
              delay: beam.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="pointer-events-none absolute top-0 h-14 w-px"
            style={{
              left: beam.x,
              background: beam.accent
                ? 'linear-gradient(to bottom, transparent, var(--component-accent,#007aff))'
                : 'linear-gradient(to bottom, transparent, var(--text-primary))',
            }}
          />
        ))}

      {/* Content */}
      <div className="relative z-10 text-center">{children}</div>

      {/* Floor bar + spark bursts */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[var(--border-strong)]" />
      {sparks.map((s) => (
        <motion.span
          key={s.id}
          aria-hidden="true"
          initial={{ scale: 0.3, opacity: 0.9 }}
          animate={{ scale: 2.8, opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="pointer-events-none absolute bottom-0 h-4 w-4 -translate-x-1/2 translate-y-1/2 rounded-full"
          style={{
            left: s.x,
            background: s.accent
              ? 'radial-gradient(circle, var(--component-accent,#007aff) 0%, transparent 70%)'
              : 'radial-gradient(circle, var(--text-primary) 0%, transparent 70%)',
          }}
        />
      ))}
    </div>
  );
}
