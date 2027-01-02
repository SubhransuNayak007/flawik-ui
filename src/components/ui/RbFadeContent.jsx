import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function RbFadeContent({
  children,
  blur = true,
  duration = 0.6,
  delay = 0,
  className = '',
}) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={
        reduced
          ? { opacity: 1, filter: 'blur(0px)' }
          : { opacity: 0, filter: blur ? 'blur(8px)' : 'blur(0px)' }
      }
      whileInView={{ opacity: 1, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: reduced ? 0 : duration, delay: reduced ? 0 : delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
