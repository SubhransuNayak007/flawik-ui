import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function RbCircularText({
  text = 'FLAWIK * CATS * LIBRARY * ',
  size = 164,
  duration = 16,
  onHover = 'slow',
  className = '',
}) {
  const reduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const chars = Array.from(text);
  const angleStep = 360 / Math.max(1, chars.length);
  const radius = size * 0.4;

  const activeDuration =
    hovered && onHover === 'slow'
      ? duration * 2.4
      : hovered && onHover === 'fast'
        ? duration * 0.45
        : duration;

  const paused = reduced || (hovered && onHover === 'pause');

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
      aria-label={text}
    >
      <motion.div
        className="relative h-full w-full"
        animate={paused ? undefined : { rotate: 360 }}
        transition={
          paused
            ? { duration: 0 }
            : { repeat: Infinity, ease: 'linear', duration: activeDuration }
        }
      >
        {chars.map((ch, i) => (
          <span
            key={`${i}-${ch}`}
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 text-[12px] font-semibold tracking-wider text-[var(--text-primary)]"
            style={{
              transform: `translate(-50%, -50%) rotate(${i * angleStep}deg) translateY(-${radius}px)`,
            }}
          >
            {ch === ' ' ? '\u00A0' : ch}
          </span>
        ))}
      </motion.div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-3 w-3 rounded-full bg-[var(--component-accent,#007aff)]"
      />
    </div>
  );
}
