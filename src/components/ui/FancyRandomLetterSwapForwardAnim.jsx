import React, { useState } from 'react';
import { motion, useAnimate, useReducedMotion } from 'framer-motion';

export default function FancyRandomLetterSwapForwardAnim({
  label,
  reverse = true,
  transition = { type: 'spring', duration: 0.7 },
  staggerDuration = 0.025,
  className = '',
  onClick,
  ...props
}) {
  const [scope, animate] = useAnimate();
  const [blocked, setBlocked] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const hoverStart = () => {
    if (blocked || prefersReducedMotion) return;
    setBlocked(true);

    const shuffledIndices = Array.from({ length: label.length }, (_, i) => i).sort(
      () => Math.random() - 0.5
    );

    shuffledIndices.forEach((randomIndex, i) => {
      const t = { ...transition, delay: i * staggerDuration };
      animate(`.letter-${randomIndex}`, { y: reverse ? '100%' : '-100%' }, t).then(() => {
        animate(`.letter-${randomIndex}`, { y: '0%' }, { duration: 0 });
      });

      animate(`.letter-secondary-${randomIndex}`, { y: '0%' }, t).then(() => {
        animate(
          `.letter-secondary-${randomIndex}`,
          { y: reverse ? '-100%' : '100%' },
          { duration: 0 }
        ).then(() => {
          if (i === shuffledIndices.length - 1) setBlocked(false);
        });
      });
    });
  };

  return (
    <motion.span
      ref={scope}
      onHoverStart={hoverStart}
      onClick={onClick}
      className={`relative inline-flex items-center justify-center overflow-hidden ${className}`}
      {...props}
    >
      <span className="sr-only">{label}</span>
      {label.split('').map((letter, i) => (
        <span key={i} className="relative flex whitespace-pre" aria-hidden="true">
          <motion.span className={`letter-${i} relative inline-block`} initial={{ y: '0%' }}>
            {letter}
          </motion.span>
          <motion.span
            className={`letter-secondary-${i} absolute top-0 left-0 inline-block`}
            initial={{ y: reverse ? '-100%' : '100%' }}
          >
            {letter}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
