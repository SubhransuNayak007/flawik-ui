import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * HighlighterText — inline marker highlight or animated underline sweep behind emphasis text.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function HighlighterText({ children, variant = 'highlight', replayKey = 0 }) {
  const reduceMotion = useReducedMotion();
  if (variant === 'underline') {
    return (
      <span className="relative inline-block">
        <span className="relative z-10 font-semibold text-[var(--text-primary)]">{children}</span>
        <motion.span
          key={replayKey}
          aria-hidden="true"
          initial={reduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-x-0 bottom-0 h-[3px] origin-left rounded-full bg-[var(--component-accent)]"
        />
      </span>
    );
  }
  return (
    <span className="relative inline-block px-1">
      <motion.span
        key={replayKey}
        aria-hidden="true"
        initial={reduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 origin-left rounded-md bg-[var(--component-accent)]/20"
      />
      <span className="relative z-10 font-semibold text-[var(--text-primary)]">{children}</span>
    </span>
  );
}
