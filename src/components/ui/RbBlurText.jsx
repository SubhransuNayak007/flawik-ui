import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function RbBlurText({
  text = 'Quiet purrs fill the reading room',
  by = 'words',
  direction = 'up',
  stagger = 0.08,
  className = '',
}) {
  const reduced = useReducedMotion();
  const units = by === 'chars' ? Array.from(text) : text.split(' ');
  const yStart = direction === 'down' ? -14 : 14;

  return (
    <p className={`inline-flex flex-wrap font-semibold tracking-tight text-[var(--text-primary)] ${className}`}>
      <span className="sr-only">{text}</span>
      {units.map((unit, i) => (
        <motion.span
          key={`${i}-${unit}`}
          aria-hidden="true"
          className="inline-block"
          initial={
            reduced
              ? { opacity: 1, filter: 'blur(0px)', y: 0 }
              : { opacity: 0, filter: 'blur(10px)', y: yStart }
          }
          animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
          transition={{
            duration: reduced ? 0 : 0.55,
            delay: reduced ? 0 : i * stagger,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {unit === ' ' ? '\u00A0' : unit}
          {by === 'words' && i < units.length - 1 ? '\u00A0' : ''}
        </motion.span>
      ))}
    </p>
  );
}
