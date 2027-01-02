// Adapted from Lightswind UI (https://github.com/codingstella/Lightswind-UI-Library, MIT)
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const NAV = ['Overview', 'Catalog', 'Tokens', 'Icons'];

export function SparkleNavbar() {
  const [active, setActive] = useState(NAV[0]);

  return (
    <nav className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-sm">
      {NAV.map((item) => {
        const selected = active === item;
        return (
          <button
            key={item}
            type="button"
            onClick={() => setActive(item)}
            className="relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)]"
          >
            {selected && (
              <motion.span
                layoutId="lw-sparkle-nav-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-full bg-[var(--component-accent-fill)]"
              />
            )}
            <span className={`relative z-10 ${selected ? 'text-white' : 'text-[var(--text-secondary)]'}`}>
              {item}
            </span>
          </button>
        );
      })}
    </nav>
  );
}

export default SparkleNavbar;
