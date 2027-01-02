import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * KokonutBalloonText — puffy foil-styled letters that bob and scatter away from pointer hover.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutBalloonText({
  text = 'purr',
  interactive = true,
  className = '',
}) {
  const letters = Array.from(text);
  const [hovered, setHovered] = useState(-1);
  const reduceMotion = useReducedMotion();

  return (
    <div className={`inline-flex items-center gap-1.5 select-none ${className}`}>
      {letters.map((char, i) => {
        const isHot = hovered === i;
        const push = hovered >= 0 && hovered !== i ? (i < hovered ? -6 : 6) : 0;
        return (
          <motion.span
            key={i}
            onMouseEnter={() => interactive && setHovered(i)}
            onMouseLeave={() => interactive && setHovered(-1)}
            animate={
              reduceMotion
                ? undefined
                : {
                    y: isHot ? -12 : [0, -4, 0],
                    x: push,
                    scale: isHot ? 1.12 : 1,
                    rotate: isHot ? (i % 2 === 0 ? -6 : 6) : i % 2 === 0 ? -2 : 2,
                  }
            }
            transition={
              isHot
                ? { type: 'spring', stiffness: 320, damping: 18 }
                : { duration: 2.8, repeat: Infinity, delay: i * 0.25, ease: 'easeInOut' }
            }
            className="inline-flex h-12 min-w-10 cursor-pointer items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-gradient-to-b from-[var(--elevated)] to-[var(--sunken)] px-2.5 text-[24px] font-semibold text-[var(--text-primary)] shadow-[inset_0_2px_4px_rgba(255,255,255,0.4),0_6px_14px_-6px_rgba(0,0,0,0.28)]"
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        );
      })}
    </div>
  );
}
