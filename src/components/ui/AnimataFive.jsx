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
 * AnimataFive — 5-tile 3x3 bento grid with a tall right-hand column.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataFive({ className }) {
  return (
    <div className={cn('grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3 sm:grid-rows-3', className)}>
      <BentoCard className="bg-[var(--elevated)] text-[var(--text-primary)] sm:col-span-2">
        <div className="flex flex-col">Reading Queue</div>
      </BentoCard>

      <BentoCard className="bg-[var(--component-accent-fill)] text-[var(--text-inverse)] sm:row-span-3">
        <div className="flex flex-col">Daily Cat Log</div>
      </BentoCard>

      <BentoCard className="bg-[var(--surface)] text-[var(--text-primary)] sm:col-span-1 sm:row-span-2">
        <div className="flex flex-col">Quiet Study</div>
      </BentoCard>

      <BentoCard className="bg-[var(--sunken)] text-[var(--text-primary)]">
        <div className="flex flex-col">Bookmarks</div>
      </BentoCard>

      <BentoCard className="bg-[var(--surface)] text-[var(--text-secondary)] sm:col-start-2">
        <div className="flex flex-col">Add Shelf</div>
      </BentoCard>
    </div>
  );
}
