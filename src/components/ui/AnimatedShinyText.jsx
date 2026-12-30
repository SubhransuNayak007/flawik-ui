import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * AnimatedShinyText — crisp status pill with a travelling specular light band across the label.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function AnimatedShinyText({ children = 'New release', className = '' }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.span
      animate={reduceMotion ? undefined : { backgroundPosition: ['200% 0', '-200% 0'] }}
      transition={{ repeat: Infinity, duration: 3.4, ease: 'linear' }}
      style={{
        backgroundImage:
          'linear-gradient(110deg, var(--text-secondary) 35%, var(--text-primary) 50%, var(--text-secondary) 65%)',
        backgroundSize: '220% 100%',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
      }}
      className={`inline-block font-semibold text-transparent ${className}`}
    >
      {children}
    </motion.span>
  );
}
