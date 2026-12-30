import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * MagicShineBorder — crisp card encircled by a travelling metallic-blue sheen border.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function MagicShineBorder() {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      animate={reduceMotion ? undefined : { backgroundPosition: ['0% 50%', '200% 50%'] }}
      transition={{ repeat: Infinity, duration: 4.5, ease: 'linear' }}
      style={{
        backgroundImage: 'linear-gradient(120deg, var(--border), #007AFF, var(--border), #4DA3FF, var(--border))',
        backgroundSize: '250% 250%',
      }}
      className="rounded-2xl p-[1.5px]"
    >
      <div className="w-[290px] rounded-[14.5px] bg-[var(--surface)] p-5 text-center">
        <p className="text-[16px] font-semibold text-[var(--text-primary)]">Shine Border</p>
        <p className="mt-1 text-[12px] text-[var(--text-secondary)]">Continuous border gradient sweep</p>
      </div>
    </motion.div>
  );
}
