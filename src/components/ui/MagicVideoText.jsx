import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * MagicVideoText — display headline masked over a live moving monochrome/blue wave texture.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function MagicVideoText({ text = 'FLAWIK' }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.span
      animate={reduceMotion ? undefined : { backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'] }}
      transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut' }}
      style={{
        backgroundImage:
          'repeating-radial-gradient(circle at 20% 50%, #007AFF 0, #0A0A0A 18px, #4DA3FF 36px, #FFFFFF 52px)',
        backgroundSize: '200% 200%',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
      }}
      className="select-none text-[64px] font-semibold leading-none tracking-[-0.04em] text-transparent sm:text-[78px]"
    >
      {text}
    </motion.span>
  );
}
