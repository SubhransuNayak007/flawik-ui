import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const splitText = (text, word = false) => {
  if (word) return String(text).split(/(?:\b)/u);
  return String(text).split(/(?:)/u);
};

/**
 * AnimataJumpingTextInstagram — spring-bounced word or character entrance with initial tilt.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataJumpingTextInstagram({
  text = 'Quiet library mornings',
  mode = 'word',
  className = '',
}) {
  const reduceMotion = useReducedMotion();
  const isWordMode = mode === 'word';
  const nodes = splitText(text, isWordMode);

  return (
    <div className={`text-2xl font-semibold text-[var(--text-primary)] ${className}`} key={text}>
      {nodes.map((node, index) => (
        <motion.span
          key={index}
          initial={reduceMotion ? false : { y: 24, rotate: -18, opacity: 0 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : {
                  type: 'spring',
                  damping: 10,
                  mass: 2,
                  delay: (isWordMode ? 0.05 : 0.01) * index,
                }
          }
          className="inline-block origin-center"
        >
          {node === ' ' ? '\u00A0' : node}
        </motion.span>
      ))}
      <span className="sr-only">{text}</span>
    </div>
  );
}
