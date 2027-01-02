import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function RbSplitText({
  text = 'Miso naps on the sunny shelf',
  by = 'chars',
  stagger = 0.035,
  delay = 0,
  yOffset = 22,
  className = '',
  as: Tag = 'p',
}) {
  const reduced = useReducedMotion();
  const segments =
    by === 'words'
      ? text.split(' ').map((w, i, arr) => (i < arr.length - 1 ? `${w}\u00A0` : w))
      : Array.from(text);

  return (
    <Tag className={`inline-flex flex-wrap font-semibold tracking-tight text-[var(--text-primary)] ${className}`}>
      <span className="sr-only">{text}</span>
      {segments.map((seg, i) => (
        <span key={`${i}-${seg}`} className="inline-block overflow-hidden" aria-hidden="true">
          <motion.span
            className="inline-block"
            initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: yOffset }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduced ? 0 : 0.48,
              delay: reduced ? 0 : delay + i * stagger,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {seg === ' ' ? '\u00A0' : seg}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
