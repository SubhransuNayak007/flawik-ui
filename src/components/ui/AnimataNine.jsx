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
 * AnimataNine — 9-tile 4-column bento grid layout.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataNine({ className }) {
  return (
    <div className={cn('w-full max-w-3xl p-2', className)}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4 sm:grid-rows-3">
        <BentoCard className="bg-[var(--elevated)] text-[var(--text-primary)]">
          <div className="flex flex-col">Bookmarks</div>
        </BentoCard>

        <BentoCard className="bg-[var(--component-accent-fill)] text-[var(--text-inverse)] sm:col-span-2">
          <div className="flex flex-col">Featured Archive</div>
        </BentoCard>

        <BentoCard className="bg-[var(--surface)] text-[var(--text-primary)] sm:row-span-2">
          <div className="flex flex-col">Reading Notes</div>
        </BentoCard>

        <BentoCard className="bg-[var(--sunken)] text-[var(--text-primary)]">
          <div className="flex flex-col">Cat Nap Log</div>
        </BentoCard>

        <BentoCard className="bg-[var(--surface)] text-[var(--text-secondary)]">
          <div className="flex flex-col">Add Shelf</div>
        </BentoCard>

        <BentoCard className="bg-[var(--elevated)] text-[var(--text-primary)]">
          <div className="flex flex-col">Treat Jar</div>
        </BentoCard>

        <BentoCard className="bg-[var(--sunken)] text-[var(--text-primary)]">
          <div className="flex flex-col">Index</div>
        </BentoCard>

        <BentoCard className="bg-[var(--surface)] text-[var(--text-primary)] sm:col-span-2">
          <div className="flex flex-col">Cat Reading List</div>
        </BentoCard>

        <BentoCard className="bg-[var(--sunken)] text-[var(--text-secondary)]">
          <div className="flex flex-col">Add Note</div>
        </BentoCard>
      </div>
    </div>
  );
}
