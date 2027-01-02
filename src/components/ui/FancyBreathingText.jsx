import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function FancyBreathingText({
  children,
  as: Component = 'span',
  fromFontVariationSettings = "'wght' 300",
  toFontVariationSettings = "'wght' 700",
  transition = { duration: 1.4, ease: 'easeInOut' },
  staggerDuration = 0.08,
  staggerFrom = 'first',
  repeatDelay = 0.1,
  className = '',
  ...props
}) {
  const prefersReducedMotion = useReducedMotion();
  const text = String(children);
  const letters = text.split('');

  const getCustomIndex = (index, total) => {
    if (typeof staggerFrom === 'number') return Math.abs(index - staggerFrom);
    if (staggerFrom === 'last') return total - 1 - index;
    if (staggerFrom === 'center') return Math.abs(index - Math.floor(total / 2));
    return index;
  };

  return (
    <Component className={`relative inline-block ${className}`} data-text={text} {...props}>
      {letters.map((letter, i) => (
        <motion.span
          key={i}
          className="inline-block whitespace-pre"
          aria-hidden="true"
          initial={{ fontVariationSettings: fromFontVariationSettings }}
          animate={
            prefersReducedMotion
              ? { fontVariationSettings: fromFontVariationSettings }
              : {
                  fontVariationSettings: toFontVariationSettings,
                  transition: {
                    ...transition,
                    repeat: Infinity,
                    repeatType: 'mirror',
                    delay: getCustomIndex(i, letters.length) * staggerDuration,
                    repeatDelay,
                  },
                }
          }
        >
          {letter}
        </motion.span>
      ))}
      <span className="sr-only">{text}</span>
    </Component>
  );
}
