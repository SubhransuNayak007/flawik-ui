import React, { useMemo, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const cn = (...classes) => classes.filter(Boolean).join(' ');

const DEFAULT_ITEMS = [
  { vote: 48, itemName: 'Sunny window' },
  { vote: 29, itemName: 'Top shelf' },
  { vote: 16, itemName: 'Reading rug' },
];

/**
 * AnimataSurveyCard — poll card that expands proportional result bars on hover or focus.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataSurveyCard({
  items = DEFAULT_ITEMS,
  width,
  surveyTitle = 'Favorite reading spot',
  className,
}) {
  const totalVotes = useMemo(
    () => Math.max(1, items.reduce((acc, item) => acc + item.vote, 0)),
    [items],
  );
  const maxVote = useMemo(() => Math.max(...items.map((item) => item.vote)), [items]);
  const [isActive, setIsActive] = useState(false);
  const prefersReduced = useReducedMotion();

  return (
    <div
      tabIndex={0}
      className={cn(
        'relative flex w-72 flex-col items-start gap-4 overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 text-[var(--text-primary)] shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)]',
        className,
      )}
      style={width === undefined ? undefined : { width }}
      onMouseEnter={() => setIsActive(true)}
      onMouseLeave={() => setIsActive(false)}
      onFocus={() => setIsActive(true)}
      onBlur={() => setIsActive(false)}
    >
      <h3 className="text-lg font-semibold leading-tight">{surveyTitle}</h3>
      {items.map((item, index) => {
        const clamped = Math.max(0, item.vote);
        const ratio = isActive ? Math.max(0.12, clamped / totalVotes) : 0.35;
        const isWinner = maxVote === item.vote;
        return (
          <div key={`survey-item-${index}`} className="flex w-full items-center justify-between gap-3">
            <div className="relative h-5 flex-1 overflow-hidden rounded-full bg-[var(--sunken)]">
              <div
                className={cn(
                  'h-full w-full origin-left rounded-full transition-[transform,background-color] duration-500 ease-out',
                  !isActive && !prefersReduced && 'animate-pulse bg-[var(--border-strong)]',
                  isActive && isWinner && 'bg-[var(--component-accent)]',
                  isActive && !isWinner && 'bg-[var(--text-subtle)]',
                )}
                style={{ transform: `scaleX(${ratio})` }}
              />
            </div>
            <span className="min-w-0 shrink-0 text-right text-sm font-medium text-[var(--text-primary)]">
              {item.itemName}
            </span>
          </div>
        );
      })}
    </div>
  );
}
