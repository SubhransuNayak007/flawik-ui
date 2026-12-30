import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const NODES = [
  { x: 20, y: 24, t: '0' },
  { x: 76, y: 30, t: '1' },
  { x: 35, y: 72, t: '2' },
  { x: 72, y: 78, t: '3' },
];

/**
 * MagicParticles — floating soft neutral & blue particle backdrop.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function MagicParticles() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="relative flex h-44 w-full max-w-[340px] items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
      {NODES.map((n, i) => (
        <motion.span
          key={n.t}
          aria-hidden="true"
          style={{ left: `${n.x}%`, top: `${n.y}%` }}
          animate={reduceMotion ? undefined : { y: [0, -14, 0], opacity: [0.35, 0.9, 0.35] }}
          transition={{ repeat: Infinity, duration: 3 + i * 0.6, ease: 'easeInOut' }}
          className={`absolute h-2.5 w-2.5 rounded-full ${i % 2 === 0 ? 'bg-[var(--component-accent)]' : 'bg-[var(--text-primary)]'}`}
        />
      ))}
      <span className="relative z-10 text-[16px] font-semibold text-[var(--text-primary)]">Particle Field</span>
    </div>
  );
}
