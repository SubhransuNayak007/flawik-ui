import React from 'react';
import { BookOpen, Cat, Sparkles } from 'lucide-react';

const cn = (...classes) => classes.filter(Boolean).join(' ');

const DEFAULT_ACTIVITY = [
  { day: 'M', count: 7 },
  { day: 'T', count: 3 },
  { day: 'W', count: 5 },
  { day: 'T', count: 4 },
  { day: 'F', count: 12 },
  { day: 'Sa', count: 6 },
  { day: 'Su', count: 8 },
];

function BentoCard({ children, className }) {
  return (
    <div className={cn('relative h-full w-full overflow-hidden rounded-xl p-6', className)}>
      {children}
    </div>
  );
}

function ActivityWidget({ items = DEFAULT_ACTIVITY }) {
  const maxVal = Math.max(...items.map((i) => i.count), 1);
  const total = items.reduce((acc, item) => acc + item.count, 0);

  return (
    <div className="flex h-full min-h-52 w-full flex-col rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-[var(--text-primary)] shadow-sm">
      <div className="flex shrink-0 items-center justify-between">
        <p className="text-[15px] font-semibold leading-none">Reading log</p>
        <BookOpen className="h-4 w-4 text-[var(--text-subtle)]" aria-hidden="true" />
      </div>
      <div className="group/bars mt-4 flex flex-1 items-end justify-between gap-2">
        {items.map((item, index) => (
          <div
            key={`${item.day}-${index}`}
            className="flex flex-1 flex-col items-center transition-opacity hover:!opacity-100 group-hover/bars:opacity-50"
          >
            <div className="mb-1 text-[12px] leading-none text-[var(--text-subtle)]">
              {item.day}
            </div>
            <div className="relative h-20 w-3 overflow-hidden rounded-full bg-[var(--sunken)]">
              <div
                className="absolute bottom-0 left-0 w-full rounded-full bg-[var(--component-accent)]"
                style={{ height: `${Math.round((item.count / maxVal) * 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex shrink-0 items-baseline justify-between gap-2">
        <p className="text-[13px] leading-none text-[var(--text-secondary)]">This week</p>
        <p className="text-[20px] font-semibold leading-none tabular-nums tracking-tight">
          {total} chapters
        </p>
      </div>
    </div>
  );
}

/**
 * AnimataThree — 3-tile bento layout pairing a weekly bar widget with summary cards.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataThree({ className }) {
  return (
    <div
      className={cn(
        'grid w-full max-w-xl min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 sm:grid-rows-2',
        className,
      )}
    >
      <BentoCard className="p-0 sm:row-span-2">
        <ActivityWidget />
      </BentoCard>
      <BentoCard className="flex flex-col gap-2 border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] shadow-sm">
        <span className="text-[13px] font-semibold text-[var(--text-secondary)]">
          Books cataloged
        </span>
        <div className="text-[34px] font-semibold leading-none tabular-nums tracking-tight text-[var(--component-accent)]">
          1,240
        </div>
      </BentoCard>
      <BentoCard className="flex flex-col gap-2 border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] shadow-sm">
        <span className="text-[13px] font-semibold text-[var(--text-secondary)]">
          Top shelves
        </span>
        <div className="flex w-full items-center gap-2">
          <Cat className="h-4 w-4 text-[var(--text-primary)]" aria-hidden="true" />
          <span className="text-[15px]">Feline lore</span>
          <span className="ml-auto text-[15px] font-semibold tabular-nums text-[var(--text-secondary)]">
            412
          </span>
        </div>
        <div className="flex w-full items-center gap-2">
          <Sparkles className="h-4 w-4 text-[var(--text-primary)]" aria-hidden="true" />
          <span className="text-[15px]">Field notes</span>
          <span className="ml-auto text-[15px] font-semibold tabular-nums text-[var(--text-secondary)]">
            289
          </span>
        </div>
      </BentoCard>
    </div>
  );
}
