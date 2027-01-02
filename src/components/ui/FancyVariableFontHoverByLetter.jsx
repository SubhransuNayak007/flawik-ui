import React, { useRef } from 'react';
import { motion, stagger, useAnimate, useReducedMotion } from 'framer-motion';

export default function FancyVariableFontHoverByLetter({
  label,
  fromFontVariationSettings = "'wght' 400",
  toFontVariationSettings = "'wght' 800",
  transition = { type: 'spring', duration: 0.6 },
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
    animate('.letter', { fontVariationSettings: toFontVariationSettings }, mergeTransition);
  };

  const hoverEnd = () => {
    if (prefersReducedMotion) return;
    isHoveredRef.current = false;
    animate('.letter', { fontVariationSettings: fromFontVariationSettings }, mergeTransition);
  };

  return (
    <motion.span
      ref={scope}
      onHoverStart={hoverStart}
      onHoverEnd={hoverEnd}
      onClick={onClick}
      className={`inline-block ${className}`}
      {...props}
    >
      <span className="sr-only">{label}</span>
      {label.split('').map((letter, i) => (
        <motion.span
          key={i}
          className="letter inline-block whitespace-pre"
          style={{ fontVariationSettings: fromFontVariationSettings }}
          aria-hidden="true"
        >
          {letter}
        </motion.span>
      ))}
    </motion.span>
  );
}
