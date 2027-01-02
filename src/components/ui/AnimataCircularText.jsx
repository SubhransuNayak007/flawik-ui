import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const cn = (...c) => c.filter(Boolean).join(' ');

/**
 * AnimataCircularText — rotating ring of characters positioned radially around a center point.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataCircularText({
  text = 'FLAWIK LIBRARY / MOON CAT / ',
  spinDuration = 24,
  radius = 8,
  className = '',
}) {
  const reduceMotion = useReducedMotion();
  const characters = useMemo(() => [...text], [text]);

  return (
    <motion.div
      key={spinDuration}
      className={cn(
        'relative mx-auto flex aspect-square h-44 origin-center items-center justify-center rounded-full text-center text-sm font-semibold text-[var(--text-primary)]',
        className,
      )}
      initial={{ rotate: 0 }}
      animate={reduceMotion ? { rotate: 0 } : { rotate: 360 }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : { ease: 'linear', duration: spinDuration, repeat: Infinity }
      }
    >
      {characters.map((char, index) => {
        const angle = (360 / characters.length) * index;
        const transform = `rotate(${angle}deg) translateY(-${radius}px)`;
        return (
          <span
            key={`${char}-${index}`}
            style={{ transform }}
            className="absolute inset-0 inline-block font-semibold"
          >
            {char}
          </span>
        );
      })}
    </motion.div>
  );
}
