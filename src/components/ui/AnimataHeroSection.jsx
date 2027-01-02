import React, { useState } from 'react';
import { BookOpen, Compass, Droplets } from 'lucide-react';

const cn = (...classes) => classes.filter(Boolean).join(' ');

const CARD_META = {
  card1: {
    label: 'Reading Log',
    metric: '14 chapters',
    Icon: BookOpen,
  },
  card2: {
    label: 'Shelf Compass',
    metric: 'Aisle B4',
    Icon: Compass,
  },
  card3: {
    label: 'Water Bowl',
    metric: '85% full',
    Icon: Droplets,
  },
};

function StackCard({ card, index, stackAlign }) {
  const meta = CARD_META[card];
  const Icon = meta.Icon;

  return (
    <div
      className={cn(
        'absolute inset-0 my-4 flex h-full w-full flex-col items-center justify-between rounded-2xl border border-[var(--border-strong)] p-5 text-center shadow-md transition-transform duration-500 ease-out',
        card === 'card2' && (!stackAlign ? '-rotate-[12deg]' : '-translate-x-4 rotate-0'),
        card === 'card3' && (!stackAlign ? 'rotate-[12deg]' : 'translate-x-4 rotate-0'),
        index === 0 && 'scale-90 bg-[var(--sunken)] text-[var(--text-secondary)]',
        index === 1 && 'scale-95 bg-[var(--elevated)] text-[var(--text-primary)]',
        index === 2 && 'scale-100 bg-[var(--surface)] text-[var(--text-primary)]',
      )}
      style={{ zIndex: index + 1 }}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--sunken)] text-[var(--component-accent)]">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>
      <div>
        <div className="text-2xl font-semibold tabular-nums">{meta.metric}</div>
        <div className="mt-1 text-xs text-[var(--text-secondary)]">Feline reading room</div>
      </div>
      <div className="w-full rounded-lg bg-[var(--text-primary)] px-3 py-2 text-xs font-semibold text-[var(--text-inverse)]">
        {meta.label}
      </div>
    </div>
  );
}

/**
 * AnimataHeroSection — split hero layout whose underlined keywords reorder a 3-card widget deck.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataHeroSection({ className }) {
  const [stackAlign, setStackAlign] = useState(false);
  const [cardStack, setCardStack] = useState(['card3', 'card2', 'card1']);

  const cardStacks = {
    card1: ['card3', 'card2', 'card1'],
    card2: ['card3', 'card1', 'card2'],
    card3: ['card1', 'card2', 'card3'],
  };

  const changeStackAlign = (card) => {
    setStackAlign(true);
    if (cardStacks[card]) {
      setCardStack(cardStacks[card]);
    }
  };

  const keyword = (text, card) => (
    <button
      type="button"
      onMouseEnter={() => changeStackAlign(card)}
      onFocus={() => changeStackAlign(card)}
      className="cursor-pointer border-0 bg-transparent p-0 font-semibold text-[var(--text-primary)] underline decoration-[var(--component-accent)] decoration-wavy underline-offset-4 focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
    >
      {text}
    </button>
  );

  return (
    <div
      className={cn(
        'w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-6 py-10',
        className,
      )}
    >
      <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-10 md:flex-row">
        <div className="flex flex-col items-center text-center md:w-3/5 md:items-start md:text-left">
          <h2 className="text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            FLAWIK
          </h2>
          <p className="mt-4 max-w-md text-base leading-7 text-[var(--text-secondary)]">
            Hand-crafted motion primitives designed to be {keyword('Readable', 'card1')},{' '}
            {keyword('Navigable', 'card2')}, and {keyword('Interactive', 'card3')}. Copy directly
            into your archive.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
            <button
              type="button"
              className="h-10 cursor-pointer rounded-lg bg-[var(--component-accent-fill)] px-5 text-sm font-semibold text-[var(--text-inverse)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)]"
            >
              Documentation
            </button>
            <button
              type="button"
              className="h-10 cursor-pointer rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)]"
            >
              Browse Catalog
            </button>
          </div>
        </div>

        <div className="flex items-center justify-center md:w-2/5">
          <div className="relative flex h-64 w-56 items-center justify-center">
            {cardStack.map((card, index) => (
              <StackCard key={card} card={card} index={index} stackAlign={stackAlign} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
