import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * MagicAuroraText — oversized headline with flowing monochrome and blue aura gradient.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function MagicAuroraText({ text = 'Aurora' }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.span
      animate={reduceMotion ? undefined : { backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
      transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
      style={{
        backgroundImage: 'linear-gradient(120deg, var(--text-primary), #007AFF, #4DA3FF, var(--text-primary))',
        backgroundSize: '240% 240%',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
      }}
      className="text-[48px] font-semibold tracking-[-0.04em] text-transparent sm:text-[58px]"
    >
      {text}
    </motion.span>
  );
}
