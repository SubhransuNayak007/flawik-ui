import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * AnimatedGroup — staggered entrance wrapper supporting fade, slide, scale,
 * and blur presets. Adapted from ibelick/motion-primitives (MIT).
 */
const PRESETS = {
  fade: { hidden: { opacity: 0 }, visible: { opacity: 1 } },
  slide: { hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } },
  scale: { hidden: { opacity: 0, scale: 0.86 }, visible: { opacity: 1, scale: 1 } },
  blur: { hidden: { opacity: 0, filter: 'blur(8px)', y: 8 }, visible: { opacity: 1, filter: 'blur(0px)', y: 0 } },
};

export default function AnimatedGroup({ preset = 'slide', children, className = '' }) {
  const reduceMotion = useReducedMotion();
  const variant = PRESETS[preset] || PRESETS.slide;

  return (
    <motion.div
      initial={reduceMotion ? false : 'hidden'}
      animate="visible"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.06 } },
      }}
      className={className}
    >
      {React.Children.map(children, (child, i) => (
        <motion.div key={i} variants={variant} transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}>
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
}
