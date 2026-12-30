import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const CARDS = [
  { id: 'c1', label: 'Miso', sub: 'East sill', rot: -14, x: -72, y: 12 },
  { id: 'c2', label: 'Clover', sub: 'Paper box', rot: -4, x: -24, y: 0 },
  { id: 'c3', label: 'Juniper', sub: 'Quiet shelf', rot: 6, x: 24, y: 2 },
  { id: 'c4', label: 'Nori', sub: 'Hallway', rot: 15, x: 72, y: 14 },
];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface)]';

/**
 * AnimataCardSpread — radial fan-out card deck spreading smoothly on hover or
 * toggle with click-to-focus selection.
 * Inspired by codse/animata (MIT).
 */
export default function AnimataCardSpread({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [spread, setSpread] = useState(true);
  const [focusId, setFocusId] = useState('c2');

  return (
    <div className={`flex w-full max-w-[440px] flex-col items-center gap-5 ${className}`}>
      <div
        onMouseEnter={() => setSpread(true)}
        className="relative flex h-[196px] w-full items-center justify-center"
      >
        {CARDS.map((card, i) => {
          const isFocus = card.id === focusId;
          const x = spread ? card.x : (i - 1.5) * 8;
          const y = spread ? (isFocus ? -16 : card.y) : i * 2;
          const rot = spread ? (isFocus ? 0 : card.rot) : (i - 1.5) * 2;
          return (
            <motion.button
              key={card.id}
              type="button"
              onClick={() => setFocusId(card.id)}
              aria-pressed={isFocus}
              animate={{
                x,
                y,
                rotate: reduceMotion ? 0 : rot,
                scale: isFocus ? 1.06 : 1,
              }}
              transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 280, damping: 24 }}
              style={{ zIndex: isFocus ? 30 : 10 + i }}
              className={`absolute flex h-[148px] w-[112px] flex-col justify-between rounded-2xl border p-3.5 text-left shadow-xl ${
                isFocus
                  ? 'border-[var(--component-accent)] bg-[var(--component-accent-fill)] text-white'
                  : 'border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)]'
              } ${FOCUS}`}
            >
              <span className={`font-mono text-[10px] font-semibold ${isFocus ? 'text-white/80' : 'text-[var(--text-subtle)]'}`}>
                0{i + 1}
              </span>
              <div>
                <p className="text-[14px] font-semibold leading-tight">{card.label}</p>
                <p className={`mt-0.5 text-[11px] ${isFocus ? 'text-white/85' : 'text-[var(--text-secondary)]'}`}>
                  {card.sub}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setSpread((s) => !s)}
          className={`rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] hover:border-[var(--component-accent)] ${FOCUS}`}
        >
          {spread ? 'Stack deck' : 'Spread fan'}
        </button>
      </div>
    </div>
  );
}
