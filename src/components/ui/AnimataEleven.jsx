import React from 'react';

const cn = (...classes) => classes.filter(Boolean).join(' ');

function BentoCard({ children, className }) {
  return (
    <div
      className={cn(
        'relative h-full w-full overflow-hidden rounded-xl border border-[var(--border)] p-5 text-base font-semibold leading-tight',
        className,
      )}
    >
      {children}
    </div>
  );
}

/**
 * AnimataEleven — 11-tile 5-column dense dashboard bento grid.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataEleven({ className }) {
  return (
    <div className={cn('box-border w-full max-w-4xl p-2', className)}>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-5 sm:grid-rows-5">
        <div className="sm:col-span-2 sm:row-span-2">
          <BentoCard className="bg-[var(--elevated)] text-[var(--text-primary)]">
            <div className="flex flex-col">Cat Reading List</div>
          </BentoCard>
        </div>
        <div className="sm:col-span-1 sm:row-span-2">
          <BentoCard className="bg-[var(--surface)] text-[var(--text-primary)]">
            <div className="flex flex-col">Nap Planner</div>
          </BentoCard>
        </div>
        <div className="sm:col-span-2 sm:row-span-1">
          <BentoCard className="bg-[var(--sunken)] text-[var(--text-primary)]">
            <div className="flex flex-col">Water Bowl Reminder</div>
          </BentoCard>
        </div>
        <div className="sm:col-span-2 sm:row-span-1">
          <BentoCard className="bg-[var(--surface)] text-[var(--text-primary)]">
            <div className="flex flex-col">Library Journal</div>
          </BentoCard>
        </div>
        <div className="sm:col-span-2 sm:row-span-1">
          <BentoCard className="bg-[var(--sunken)] text-[var(--text-primary)]">
            <div className="flex flex-col">Purr Tracker</div>
          </BentoCard>
        </div>
        <div className="sm:col-span-2 sm:row-span-2">
          <BentoCard className="bg-[var(--component-accent-fill)] text-[var(--text-inverse)]">
            <div className="flex flex-col">
              <h4 className="sm:text-3xl sm:tracking-tight">flawikOS</h4>
            </div>
          </BentoCard>
        </div>
        <div className="sm:col-span-1 sm:row-span-2">
          <BentoCard className="bg-[var(--elevated)] text-[var(--text-primary)]">
            <div className="flex flex-col">Treat Ideas</div>
          </BentoCard>
        </div>
        <div className="sm:col-span-1 sm:row-span-2">
          <BentoCard className="bg-[var(--surface)] text-[var(--text-primary)]">
            <div className="flex flex-col">Kibble Log</div>
          </BentoCard>
        </div>
        <div className="sm:col-span-1 sm:row-span-1">
          <BentoCard className="bg-[var(--sunken)] text-[var(--text-primary)]">
            <div className="flex flex-col">Tasks</div>
          </BentoCard>
        </div>
        <div className="sm:col-span-2 sm:row-span-1">
          <BentoCard className="bg-[var(--elevated)] text-[var(--text-primary)]">
            <div className="flex flex-col">Reading dashboard</div>
            <small className="mt-1 text-xs font-normal text-[var(--text-secondary)]">
              Track chapters with clean charts
            </small>
          </BentoCard>
        </div>
        <div className="sm:col-span-2 sm:row-span-1">
          <BentoCard className="bg-[var(--surface)] text-[var(--text-primary)]">
            <div className="flex flex-col">Find catnip</div>
          </BentoCard>
        </div>
      </div>
    </div>
  );
}
