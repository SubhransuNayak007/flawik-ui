import React, { useRef } from 'react';
import { motion, stagger, useAnimate, useReducedMotion } from 'framer-motion';

export default function FancyLetterSwapPingpongAnim({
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
  const isHoveredRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  const mergeTransition = {
    ...transition,
    delay: stagger(staggerDuration, { from: staggerFrom }),
  };

  const hoverStart = () => {
    if (isHoveredRef.current || prefersReducedMotion) return;
    isHoveredRef.current = true;
    animate('.letter', { y: reverse ? '100%' : '-100%' }, mergeTransition);
    animate('.letter-secondary', { y: '0%' }, mergeTransition);
  };

  const hoverEnd = () => {
    if (prefersReducedMotion) return;
    isHoveredRef.current = false;
    animate('.letter', { y: '0%' }, mergeTransition);
    animate('.letter-secondary', { y: reverse ? '-100%' : '100%' }, mergeTransition);
  };

  return (
    <motion.span
      ref={scope}
      onHoverStart={hoverStart}
      onHoverEnd={hoverEnd}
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
    </motion.span>
  );
}
