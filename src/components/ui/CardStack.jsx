import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * CardStack — layered stack of cards where clicking sends the front card
 * smoothly to the back. Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function CardStack({ initialCards = [], className = '' }) {
  const [cards, setCards] = useState(initialCards);
  const reduceMotion = useReducedMotion();

  const cycle = () => {
    setCards((prev) => (prev.length > 1 ? [...prev.slice(1), prev[0]] : prev));
  };

  return (
    <div className={`relative h-[220px] w-full max-w-[330px] ${className}`}>
      {cards.map((card, i) => {
        const isFront = i === 0;
        return (
          <motion.button
            key={card.id}
            type="button"
            onClick={isFront ? cycle : undefined}
            animate={{
              y: i * 12,
              scale: 1 - i * 0.055,
              opacity: i < 3 ? 1 - i * 0.18 : 0,
              zIndex: cards.length - i,
            }}
            transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 360, damping: 28 }}
            aria-label={isFront ? `Next card after ${card.title}` : undefined}
            className={`absolute inset-x-0 top-0 flex h-[178px] flex-col justify-between rounded-[26px] border p-5 text-left shadow-[0_18px_36px_-18px_rgba(0,0,0,0.4)] ${
              isFront
                ? 'cursor-pointer border-[var(--border-strong)] bg-[var(--surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]'
                : 'pointer-events-none border-[var(--border)] bg-[var(--elevated)]'
            }`}
          >
            <span className="text-[11.5px] font-semibold text-[var(--component-accent,#007aff)]">{card.tag}</span>
            <div>
              <h3 className="text-[18px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">{card.title}</h3>
              <p className="mt-1 text-[13px] text-[var(--text-secondary)]">{card.body}</p>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
