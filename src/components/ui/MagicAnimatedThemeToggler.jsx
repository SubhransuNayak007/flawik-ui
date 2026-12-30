import React, { useState } from 'react';
import { Sun, Moon } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * MagicAnimatedThemeToggler — spinning sun/moon pill button cycling light/dark preview state.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function MagicAnimatedThemeToggler() {
  const [dark, setDark] = useState(false);
  const reduceMotion = useReducedMotion();
  return (
    <button
      type="button"
      aria-label="Toggle preview theme"
      aria-pressed={dark}
      onClick={() => setDark((d) => !d)}
      className={`flex h-14 w-14 items-center justify-center rounded-full border shadow-md transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent)] ${
        dark ? 'border-neutral-700 bg-neutral-950 text-[#4DA3FF]' : 'border-[var(--border)] bg-white text-neutral-900'
      }`}
    >
      <motion.span animate={reduceMotion ? undefined : { rotate: dark ? 180 : 0 }} transition={{ type: 'spring', stiffness: 320, damping: 22 }}>
        {dark ? <Moon className="h-6 w-6" aria-hidden="true" /> : <Sun className="h-6 w-6" aria-hidden="true" />}
      </motion.span>
    </button>
  );
}
