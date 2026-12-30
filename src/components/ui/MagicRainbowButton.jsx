import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * MagicRainbowButton — dark button bordered by an animated blue-to-white shimmer rim (monochrome-compliant).
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function MagicRainbowButton({ label = 'Get started' }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.button
      type="button"
      animate={reduceMotion ? undefined : { backgroundPosition: ['0% 50%', '200% 50%'] }}
      transition={{ repeat: Infinity, duration: 3.5, ease: 'linear' }}
      style={{
        backgroundImage: 'linear-gradient(90deg, #0071EB, #FFFFFF, #4DA3FF, #0071EB)',
        backgroundSize: '200% auto',
      }}
      className="rounded-xl p-[2px] shadow-md active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)]"
    >
      <span className="block rounded-[10px] bg-neutral-950 px-5 py-2.5 text-[14px] font-semibold text-white">
        {label}
      </span>
    </motion.button>
  );
}
