import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * PullCord — tactile vertical lamp cord switch toggling light/dim state on pull.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function PullCord({ defaultOn = true, onToggle }) {
  const [on, setOn] = useState(defaultOn);
  const [pulled, setPulled] = useState(false);
  const reduceMotion = useReducedMotion();

  const pull = () => {
    setPulled(true);
    setOn((v) => {
      onToggle?.(!v);
      return !v;
    });
    window.setTimeout(() => setPulled(false), 220);
  };

  return (
    <div className="flex flex-col items-center">
      <div className={`mb-2 h-14 w-24 rounded-full border border-[var(--border)] transition-colors ${on ? 'bg-[var(--component-accent)]/20 shadow-[0_0_24px_rgba(0,122,255,0.28)]' : 'bg-[var(--sunken)]'}`} />
      <motion.button
        type="button"
        aria-pressed={on}
        aria-label={on ? 'Turn lamp off' : 'Turn lamp on'}
        onClick={pull}
        animate={reduceMotion ? undefined : { y: pulled ? 16 : 0 }}
        transition={{ type: 'spring', stiffness: 420, damping: 18 }}
        className="flex flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--component-accent)]"
      >
        <span className="h-16 w-[2px] bg-[var(--border-strong)]" />
        <span className={`h-5 w-5 rounded-full border ${on ? 'border-[var(--component-accent)] bg-[var(--component-accent-fill)]' : 'border-[var(--border-strong)] bg-[var(--surface)]'}`} />
      </motion.button>
      <p className="mt-3 text-[12px] font-semibold text-[var(--text-primary)]">{on ? 'Lamp on' : 'Lamp off'}</p>
    </div>
  );
}
