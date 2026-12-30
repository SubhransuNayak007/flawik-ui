import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * MagicAnimatedGradientText — monochrome & blue shimmer pill heading.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function MagicAnimatedGradientText({ text = 'Flawik v5.0' }) {
  const reduceMotion = useReducedMotion();
  return (
    <div className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-1.5 shadow-xs">
      <motion.span
        animate={reduceMotion ? undefined : { backgroundPosition: ['0% 50%', '200% 50%'] }}
        transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
        style={{
          backgroundImage: 'linear-gradient(90deg, #0A0A0A, #007AFF, #4DA3FF, #0A0A0A)',
          backgroundSize: '200% auto',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
        }}
        className="text-[14px] font-semibold text-transparent"
      >
        {text}
      </motion.span>
    </div>
  );
}
