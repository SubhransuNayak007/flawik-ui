import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const cn = (...classes) => classes.filter(Boolean).join(' ');

const INITIAL_CARDS = [
  {
    id: 11,
    title: 'Neutral Ramp',
    subtitle: 'Pure R=G=B steps for light and dark surfaces.',
    tone: 'bg-[var(--sunken)]',
    rows: [
      { title: 'Canvas', value: '--bg', swatch: 'bg-[var(--bg)] border border-[var(--border)]' },
      { title: 'Surface', value: '--surface', swatch: 'bg-[var(--surface)] border border-[var(--border)]' },
      { title: 'Border', value: '--border-strong', swatch: 'bg-[var(--border-strong)]' },
      { title: 'Accent', value: '--component-accent', swatch: 'bg-[var(--component-accent)]' },
    ],
  },
  {
    id: 22,
    title: 'Feline Lore',
    subtitle: 'Shelf taxonomy for nocturnal cat essays.',
    tone: 'bg-[var(--elevated)]',
    rows: [
      { title: 'Tabby', value: 'Shelf A1', swatch: 'bg-[var(--text-primary)]' },
      { title: 'Calico', value: 'Shelf B4', swatch: 'bg-[var(--text-secondary)]' },
      { title: 'Siamese', value: 'Shelf C2', swatch: 'bg-[var(--text-subtle)]' },
      { title: 'Featured', value: 'Reading Room', swatch: 'bg-[var(--component-accent)]' },
    ],
  },
  {
    id: 33,
    title: 'Archive Tokens',
    subtitle: 'Semantic ink and elevation pairings.',
    tone: 'bg-[var(--surface)]',
    rows: [
      { title: 'Primary Ink', value: '--text-primary', swatch: 'bg-[var(--text-primary)]' },
      { title: 'Secondary Ink', value: '--text-secondary', swatch: 'bg-[var(--text-secondary)]' },
      { title: 'Subtle Ink', value: '--text-subtle', swatch: 'bg-[var(--text-subtle)]' },
      { title: 'Action Fill', value: '--component-accent-fill', swatch: 'bg-[var(--component-accent-fill)]' },
    ],
  },
];

function Row({ swatch, title, value }) {
  return (
    <div className="flex min-h-11 w-full items-center justify-between gap-3 rounded-xl bg-[var(--surface)]/80 px-3 border border-[var(--border)]">
      <div className="flex items-center gap-3 text-[14px] font-semibold text-[var(--text-primary)]">
        <span className={cn('h-4 w-4 rounded-sm', swatch)} />
        {title}
      </div>
      <span className="text-[12px] text-[var(--text-secondary)]">{value}</span>
    </div>
  );
}

/**
 * AnimataBlurStackCard — interactive stacked deck where clicking any card cycles it to the back.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataBlurStackCard({ className }) {
  const [cards, setCards] = useState(INITIAL_CARDS);
  const prefersReduced = useReducedMotion();

  const handleCardClick = (index) => {
    setCards((prev) => {
      const updated = [...prev];
      const [clicked] = updated.splice(index, 1);
      updated.push(clicked);
      return updated;
    });
  };

  return (
    <div className={cn('h-[26rem] w-full', className)}>
      <div className="relative flex h-full w-full items-center justify-center">
        {cards.map((card, index) => (
          <button
            type="button"
            key={`blur_card_${card.id}`}
            aria-label={`Cycle ${card.title} card`}
            className={cn(
              'absolute mx-auto cursor-pointer border-0 bg-transparent p-0 text-left focus-visible:outline-2 focus-visible:outline-[var(--component-accent)] rounded-3xl',
              index !== 0 && 'blur-[1.5px]',
            )}
            style={{
              transform: `translateY(${index * 4}px) translateX(-${index * 36}px)`,
              zIndex: cards.length - index,
              height: 336 - index * 36,
              width: 360 - index * 36,
            }}
            onClick={() => handleCardClick(index)}
          >
            <motion.div
              whileTap={prefersReduced ? undefined : { y: -24, transition: { duration: 0.25 } }}
              className={cn(
                'h-full w-full overflow-y-auto rounded-3xl border border-[var(--border-strong)] p-5 text-[var(--text-primary)] shadow-lg',
                card.tone,
              )}
            >
              <div className="h-full">
                <h2 className="text-lg font-semibold leading-tight">{card.title}</h2>
                <p className="mt-1 text-[13px] text-[var(--text-secondary)]">{card.subtitle}</p>
                <div className="mt-4 flex flex-col gap-2">
                  {card.rows.map((row) => (
                    <Row key={row.title} {...row} />
                  ))}
                </div>
              </div>
            </motion.div>
          </button>
        ))}
      </div>
    </div>
  );
}
