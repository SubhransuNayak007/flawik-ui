import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const LINKS = ['Home', 'Catalog', 'Icons', 'Styles', 'Docs'];
const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * KokonutMorphicNavbar — floating pill navbar with spring-sliding active
 * indicator and smooth hover elevation.
 * Inspired by kokonut-labs/kokonutui (MIT).
 */
export default function KokonutMorphicNavbar({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState('Catalog');

  return (
    <div className={`flex flex-col items-center gap-3 ${className}`}>
      <nav aria-label="Primary morphic navigation" className="flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] p-1.5 shadow-xl">
        {LINKS.map((link) => {
          const isAct = active === link;
          return (
            <button
              key={link}
              type="button"
              aria-current={isAct ? 'page' : undefined}
              onClick={() => setActive(link)}
              className={`relative z-10 rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                isAct ? 'text-white' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              } ${FOCUS}`}
            >
              {isAct && (
                <motion.span
                  layoutId="morphicNavPill"
                  transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-full bg-[var(--component-accent-fill)]"
                />
              )}
              {link}
            </button>
          );
        })}
      </nav>
      <p className="font-mono text-[11px] text-[var(--text-secondary)]">Active route: /{active.toLowerCase()}</p>
    </div>
  );
}
