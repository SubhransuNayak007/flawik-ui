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
 * AnimataTen — 10-tile 4-column bento grid with dual-row feature spans.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataTen({ className }) {
  return (
    <div className={cn('w-full max-w-3xl p-2', className)}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4 sm:grid-rows-3">
        <BentoCard className="bg-[var(--elevated)] text-[var(--text-primary)]">
          <div className="flex flex-col">Bookmarks</div>
        </BentoCard>

        <BentoCard className="bg-[var(--component-accent-fill)] text-[var(--text-inverse)] sm:col-span-2 sm:row-span-2">
          <div className="flex flex-col">Main Reading Room</div>
        </BentoCard>

        <BentoCard className="bg-[var(--surface)] text-[var(--text-primary)]">
          <div className="flex flex-col">Quiet Corner</div>
        </BentoCard>

        <BentoCard className="bg-[var(--sunken)] text-[var(--text-primary)]">
          <div className="flex flex-col">Nap Schedule</div>
        </BentoCard>

        <BentoCard className="bg-[var(--elevated)] text-[var(--text-primary)] sm:row-span-2">
          <div className="flex flex-col">Shelf Guide</div>
        </BentoCard>

        <BentoCard className="bg-[var(--surface)] text-[var(--text-primary)] sm:col-span-2">
          <div className="flex flex-col">Cat Reading List</div>
        </BentoCard>

        <BentoCard className="bg-[var(--sunken)] text-[var(--text-secondary)]">
          <div className="flex flex-col">Add Widget</div>
        </BentoCard>

        <BentoCard className="bg-[var(--surface)] text-[var(--text-primary)]">
          <div className="flex flex-col">Treats</div>
        </BentoCard>

        <BentoCard className="bg-[var(--elevated)] text-[var(--text-primary)]">
          <div className="flex flex-col">Notes</div>
        </BentoCard>

        <BentoCard className="bg-[var(--sunken)] text-[var(--text-secondary)] sm:col-span-2">
          <div className="flex flex-col">Add Shelf</div>
        </BentoCard>
      </div>
    </div>
  );
}
