import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const DEFAULT_CARDS = [
  { id: 'miso', title: 'Miso', note: 'Sleeps on chapter four.' },
  { id: 'biscuit', title: 'Biscuit', note: 'Inspects every keyboard.' },
  { id: 'nori', title: 'Nori', note: 'Owns the sunny cardboard box.' },
];

export default function RbCardSwap({ cards = DEFAULT_CARDS, className = '' }) {
  const reduced = useReducedMotion();
  const [order, setOrder] = useState(cards.map((_, i) => i));

  const cycle = () => {
    setOrder((prev) => [...prev.slice(1), prev[0]]);
  };

  return (
    <div className={`flex flex-col items-center gap-4 ${className}`}>
      <div className="relative h-[180px] w-[280px]">
        {order.map((cardIdx, pos) => {
          const card = cards[cardIdx];
          const isTop = pos === 0;
          return (
            <motion.button
              key={card.id}
              type="button"
              onClick={cycle}
              animate={
                reduced
                  ? { y: pos * 10, scale: 1 - pos * 0.05, zIndex: cards.length - pos }
                  : { y: pos * 12, x: pos * 6, scale: 1 - pos * 0.05, zIndex: cards.length - pos }
              }
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              className={`absolute inset-0 flex cursor-pointer flex-col justify-between rounded-[24px] border p-5 text-left shadow-[var(--shadow-md)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                isTop
                  ? 'border-[var(--component-accent,#007aff)] bg-[var(--surface)]'
                  : 'border-[var(--border)] bg-[var(--elevated)]'
              }`}
            >
              <span className="text-[11px] font-semibold text-[var(--component-accent,#007aff)]">
                Card 0{cardIdx + 1}
              </span>
              <div>
                <p className="text-[18px] font-semibold text-[var(--text-primary)]">{card.title}</p>
                <p className="mt-1 text-[12px] text-[var(--text-secondary)]">{card.note}</p>
              </div>
            </motion.button>
          );
        })}
      </div>
      <p className="text-[12px] text-[var(--text-secondary)]">Click the top card to swap</p>
    </div>
  );
}
