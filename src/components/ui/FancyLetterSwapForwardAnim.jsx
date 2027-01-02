import React, { useState } from 'react';
import { motion, stagger, useAnimate, useReducedMotion } from 'framer-motion';

export default function FancyLetterSwapForwardAnim({
  label,
  reverse = true,
  transition = { type: 'spring', duration: 0.65 },
  staggerDuration = 0.03,
  staggerFrom = 'first',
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

    const mergeTransition = {
      ...transition,
      delay: stagger(staggerDuration, { from: staggerFrom }),
    };

    animate('.letter', { y: reverse ? '100%' : '-100%' }, mergeTransition).then(() => {
      animate('.letter', { y: '0%' }, { duration: 0 }).then(() => {
        setBlocked(false);
      });
    });

    animate('.letter-secondary', { y: '0%' }, mergeTransition).then(() => {
      animate('.letter-secondary', { y: reverse ? '-100%' : '100%' }, { duration: 0 });
    });
  };

  return (
    <span
      ref={scope}
      onMouseEnter={hoverStart}
      onClick={onClick}
      className={`relative inline-flex items-center justify-center overflow-hidden ${className}`}
      {...props}
    >
      <span className="sr-only">{label}</span>
      {label.split('').map((letter, i) => (
        <span key={i} className="relative flex whitespace-pre" aria-hidden="true">
          <motion.span className="letter relative inline-block" initial={{ y: '0%' }}>
            {letter}
          </motion.span>
          <motion.span
            className="letter-secondary absolute top-0 left-0 inline-block"
            initial={{ y: reverse ? '-100%' : '100%' }}
          >
            {letter}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
