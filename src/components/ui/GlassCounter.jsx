import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

/**
 * GlassCounter — spinning drum digit counter inside a frosted liquid glass
 * capsule.
 * Adapted from bilalgursen/liquid-glass (MIT).
 */
function DrumDigit({ char, reduceMotion }) {
  return (
    <span className="relative inline-flex h-12 w-7 items-center justify-center overflow-hidden tabular-nums">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={char}
          initial={reduceMotion ? false : { y: -22, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reduceMotion ? { opacity: 0 } : { y: 22, opacity: 0 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="font-mono text-[28px] font-semibold text-[var(--text-primary)]"
        >
          {char}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function GlassCounter({ value = 0, label, className = '' }) {
  const reduceMotion = useReducedMotion();
  const chars = String(value).padStart(3, '0').split('');

  return (
    <div
      className={`inline-flex flex-col items-center gap-1.5 rounded-[26px] border border-[var(--border-strong)] bg-[var(--surface)]/75 px-6 py-4 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_16px_36px_-18px_rgba(0,0,0,0.4)] ${className}`}
    >
      <div className="flex items-center">
        {chars.map((c, idx) => (
          <DrumDigit key={idx} char={c} reduceMotion={reduceMotion} />
        ))}
      </div>
      {label && (
        <span className="text-[11.5px] font-medium text-[var(--text-subtle)]">{label}</span>
      )}
    </div>
  );
}
