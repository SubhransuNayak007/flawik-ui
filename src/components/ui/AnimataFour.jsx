import React from 'react';

const cn = (...classes) => classes.filter(Boolean).join(' ');

function BentoCard({ children, className }) {
  return (
    <div
      className={cn(
        'relative h-full w-full overflow-hidden rounded-xl border border-[var(--border)] p-6 text-lg font-semibold leading-tight',
        className,
      )}
    >
      {children}
    </div>
  );
}

/**
 * AnimataFour — 4-tile asymmetric 3x3 bento grid layout.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataFour({ className }) {
  return (
    <div className={cn('w-full max-w-2xl p-2', className)}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:grid-rows-3">
        <BentoCard className="bg-[var(--component-accent-fill)] text-[var(--text-inverse)] sm:col-span-2">
          <div className="flex flex-col">Cat Reading List</div>
        </BentoCard>

        <BentoCard className="bg-[var(--elevated)] text-[var(--text-primary)]">
          <div className="flex flex-col">Nap Schedule</div>
        </BentoCard>

        <BentoCard className="bg-[var(--sunken)] text-[var(--text-primary)] sm:col-span-1 sm:row-span-2">
          <div className="flex flex-col">Library Archive</div>
        </BentoCard>

        <BentoCard className="bg-[var(--surface)] text-[var(--text-primary)] sm:col-span-2 sm:row-span-2">
          <div className="flex flex-col">Curated Feline Essays</div>
        </BentoCard>
      </div>
    </div>
  );
}
