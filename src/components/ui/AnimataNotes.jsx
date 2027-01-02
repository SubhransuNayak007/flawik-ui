import React from 'react';

const cn = (...c) => c.filter(Boolean).join(' ');

export function NotesCard({ className = '', title = 'Note', children }) {
  return (
    <div
      className={cn(
        'flex size-52 flex-col overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--sunken)] shadow-md',
        className,
      )}
    >
      <div className="h-2 w-full bg-[var(--component-accent-fill)]" aria-hidden="true" />
      <div className="flex min-h-0 flex-1 flex-col p-4">
        <p className="shrink-0 text-[15px] font-semibold leading-none text-[var(--text-primary)]">{title}</p>
        <div className="mt-3 flex min-h-0 flex-1 flex-col gap-1.5 overflow-y-auto text-[13px] leading-snug text-[var(--text-secondary)]">
          {children}
        </div>
      </div>
    </div>
  );
}

const DEFAULT_LINES = [
  'Prefers the east reading sill',
  'Naps from 08:15 to 12:00',
  'Quiet around folio pages',
  'Responds to gentle clicks',
];

/**
 * AnimataNotes — compact library-note tile with a top accent band and scrollable observations.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataNotes({
  className = '',
  title = 'About Miso',
  lines = DEFAULT_LINES,
}) {
  return (
    <NotesCard className={className} title={title}>
      {lines.map((line) => (
        <p key={line}>{line}</p>
      ))}
    </NotesCard>
  );
}
