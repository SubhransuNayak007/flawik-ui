import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function RbFallingText({
  text = 'Miso knocked three books off the top shelf',
  highlightWords = ['Miso', 'three', 'shelf'],
  trigger = 'click',
  className = '',
}) {
  const reduced = useReducedMotion();
  const [fallen, setFallen] = useState(false);
  const words = text.split(' ');

  const activate = () => {
    if (!fallen) setFallen(true);
  };

  return (
    <div
      onClick={trigger === 'click' ? activate : undefined}
      onMouseEnter={trigger === 'hover' ? activate : undefined}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setFallen((f) => !f);
        }
      }}
      className={`relative flex min-h-[168px] w-full cursor-pointer flex-wrap items-start justify-center gap-x-2 gap-y-2 overflow-hidden rounded-[20px] border border-[var(--border)] bg-[var(--surface)] p-6 text-[20px] font-semibold select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${className}`}
    >
      {words.map((word, i) => {
        const isAccent = highlightWords.includes(word);
        const dropY = 82 + ((i * 13) % 24);
        const rot = ((i % 2 === 0 ? 1 : -1) * (8 + ((i * 7) % 18)));
        const driftX = ((i % 3) - 1) * 12;

        return (
          <motion.span
            key={`${i}-${word}`}
            animate={
              fallen && !reduced
                ? { y: dropY, x: driftX, rotate: rot }
                : { y: 0, x: 0, rotate: 0 }
            }
            transition={{
              type: 'spring',
              stiffness: 180,
              damping: 14,
              delay: fallen ? i * 0.03 : 0,
            }}
            className={`inline-block rounded-md px-1.5 py-0.5 ${
              isAccent
                ? 'bg-[var(--component-accent,#007aff)]/12 text-[var(--component-accent,#007aff)]'
                : 'text-[var(--text-primary)]'
            }`}
          >
            {word}
          </motion.span>
        );
      })}
      {!fallen && (
        <span className="pointer-events-none absolute bottom-3 text-[11px] font-normal text-[var(--text-subtle)]">
          Click to drop words
        </span>
      )}
    </div>
  );
}
