import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

function deterministicShuffle(length) {
  const arr = Array.from({ length }, (_, i) => i);
  let seed = length * 131 + 17;
  for (let i = arr.length - 1; i > 0; i -= 1) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function FancyVariableFontHoverByRandomLetter({
  label,
  fromFontVariationSettings = "'wght' 300",
  toFontVariationSettings = "'wght' 800",
  transition = { type: 'spring', duration: 0.6 },
  staggerDuration = 0.03,
  className = '',
  onClick,
  ...props
}) {
  const prefersReducedMotion = useReducedMotion();
  const shuffledIndices = useMemo(() => deterministicShuffle(label.length), [label.length]);

  const letterVariants = {
    hover: (index) => ({
      fontVariationSettings: toFontVariationSettings,
      transition: prefersReducedMotion
        ? { duration: 0 }
        : { ...transition, delay: staggerDuration * index },
    }),
    initial: (index) => ({
      fontVariationSettings: fromFontVariationSettings,
      transition: prefersReducedMotion
        ? { duration: 0 }
        : { ...transition, delay: staggerDuration * index },
    }),
  };

  return (
    <motion.span
      className={`inline-block ${className}`}
      onClick={onClick}
      whileHover="hover"
      initial="initial"
      {...props}
    >
      <span className="sr-only">{label}</span>
      {label.split('').map((letter, i) => (
        <motion.span
          key={i}
          className="inline-block whitespace-pre"
          aria-hidden="true"
          variants={letterVariants}
          custom={shuffledIndices[i]}
        >
          {letter}
        </motion.span>
      ))}
    </motion.span>
  );
}
