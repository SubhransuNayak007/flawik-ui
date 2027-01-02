// Adapted from Lightswind UI (https://github.com/codingstella/Lightswind-UI-Library, MIT)
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const CARDS = [
  { id: '01', title: 'Miso', desc: 'Sunlit perch beside the north shelf.' },
  { id: '02', title: 'Biscuit', desc: 'Stacked paper boxes near the desk.' },
  { id: '03', title: 'Pepper', desc: 'Listening to rain from the radiator.' },
];

export function ScrollCards() {
  const [active, setActive] = useState(0);

  return (
    <div className="w-full max-w-[360px] space-y-2.5">
      {CARDS.map((card, i) => {
        const isFront = i === active;
        return (
          <motion.button
            key={card.id}
            type="button"
            onClick={() => setActive(i)}
            animate={{ scale: isFront ? 1 : 0.96, opacity: isFront ? 1 : 0.72 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className={`block w-full rounded-2xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] ${
              isFront
                ? 'border-[var(--component-accent)] bg-[var(--surface)] shadow-md'
                : 'border-[var(--border)] bg-[var(--sunken)]'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[14px] font-semibold text-[var(--text-primary)]">{card.title}</span>
              <span className="font-mono text-[11px] text-[var(--text-subtle)]">{card.id}</span>
            </div>
            <p className="mt-1 text-[12px] text-[var(--text-secondary)]">{card.desc}</p>
          </motion.button>
        );
      })}
    </div>
  );
}

export default ScrollCards;
