import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const cn = (...c) => c.filter(Boolean).join(' ');

/**
 * AnimataStaggeredLetter — staggered per-character drop or rise entrance over an optional ghost mask.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataStaggeredLetter({
  applyMask = true,
  text = 'Flawik',
  delay = 0.08,
  direction = 'drop',
  className = '',
  ...props
}) {
  const reduceMotion = useReducedMotion();
  const common = 'text-5xl font-semibold tracking-tight';

  return (
    <div
      className={cn('relative flex flex-col items-center justify-center text-[var(--text-primary)]', className)}
      {...props}
    >
      {applyMask && <div className={cn(common, 'absolute text-[var(--text-subtle)]/30')}>{text}</div>}
      <div className="flex">
        {text.split('').map((letter, index) => (
          <motion.div
            className={common}
            initial={reduceMotion ? false : { opacity: 0, y: direction === 'up' ? 80 : -80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduceMotion ? 0 : index * delay }}
            key={`${letter}-${index}`}
          >
            {letter === ' ' ? <span>&nbsp;</span> : letter}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
