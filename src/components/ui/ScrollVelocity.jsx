import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * ScrollVelocity — opposing dual-track kinetic marquee band styled in pure neutral ink.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function ScrollVelocity({ rowA = 'FLAWIK LIBRARY', rowB = 'CAT PATROL INDEX', className = '' }) {
  const reduceMotion = useReducedMotion();
  const track = (label) => Array.from({ length: 6 }, () => label).join('   ');

  return (
    <div className={`w-full overflow-hidden py-2 ${className}`}>
      <motion.div
        className="whitespace-nowrap text-[24px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]"
        animate={reduceMotion ? undefined : { x: ['0%', '-50%'] }}
        transition={{ repeat: Infinity, duration: 14, ease: 'linear' }}
      >
        {track(rowA)}&nbsp;&nbsp;&nbsp;{track(rowA)}
      </motion.div>
      <motion.div
        className="mt-1 whitespace-nowrap text-[24px] font-semibold tracking-[-0.02em] text-[var(--text-subtle)]"
        animate={reduceMotion ? undefined : { x: ['-50%', '0%'] }}
        transition={{ repeat: Infinity, duration: 16, ease: 'linear' }}
      >
        {track(rowB)}&nbsp;&nbsp;&nbsp;{track(rowB)}
      </motion.div>
    </div>
  );
}
