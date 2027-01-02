import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function RbAnimatedContent({
  children,
  distance = 28,
  direction = 'vertical',
  delay = 0,
  duration = 0.55,
  scale = 0.96,
  className = '',
}) {
  const reduced = useReducedMotion();
  const initialOffset = direction === 'horizontal' ? { x: distance, y: 0 } : { x: 0, y: distance };

  return (
    <motion.div
      initial={reduced ? { opacity: 1, x: 0, y: 0, scale: 1 } : { opacity: 0, ...initialOffset, scale }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: reduced ? 0 : duration,
        delay: reduced ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
