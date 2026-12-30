import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const DECK = [
  { id: 1, title: 'Sill patrol', note: '08:30 AM east window' },
  { id: 2, title: 'Cardboard fort', note: 'Living room corner' },
  { id: 3, title: 'Salmon snack', note: 'Kitchen counter at 4 PM' },
];

/**
 * KiboDeck — interactive swipe-feel deck cycling cards smoothly front-to-back.
 * Adapted from shadcnblocks/kibo (MIT).
 */
export default function KiboDeck() {
  const [cards, setCards] = useState(DECK);
  const reduceMotion = useReducedMotion();

  const next = () => setCards((prev) => [...prev.slice(1), prev[0]]);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative h-36 w-[250px]">
        {cards.map((card, i) => (
          <motion.button
            key={card.id}
            type="button"
            disabled={i !== 0}
            onClick={next}
            animate={reduceMotion ? undefined : { y: i * 8, scale: 1 - i * 0.05, opacity: 1 - i * 0.2 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            style={{ zIndex: cards.length - i }}
            className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 text-left shadow-md focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
          >
            <span className="text-[11px] font-semibold text-[var(--component-accent)]">Card 0{card.id}</span>
            <div>
              <p className="text-[16px] font-semibold text-[var(--text-primary)]">{card.title}</p>
              <p className="text-[12px] text-[var(--text-secondary)]">{card.note}</p>
            </div>
          </motion.button>
        ))}
      </div>
      <span className="text-[11px] text-[var(--text-secondary)]">Click top card to cycle</span>
    </div>
  );
}
