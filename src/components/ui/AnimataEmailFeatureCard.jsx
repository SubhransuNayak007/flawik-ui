import React from 'react';
import { Check, Send } from 'lucide-react';

const DEFAULT_FIELDS = [
  { label: 'From', value: 'miso@flawik.lib' },
  { label: 'To', value: 'soba@flawik.lib' },
  { label: 'Subject', value: 'New feline folklore books on Shelf B' },
];

/**
 * AnimataEmailFeatureCard — interactive email composer card that reveals a sent confirmation on hover.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataEmailFeatureCard({ fields = DEFAULT_FIELDS }) {
  return (
    <div className="group/email relative w-[400px] max-w-full rounded-3xl border border-[var(--border)] bg-[var(--sunken)] p-5 shadow-md">
      <div className="relative flex flex-col gap-3.5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 text-[var(--text-primary)] transition-transform duration-200 ease-in-out group-hover/email:scale-95">
        <div className="flex flex-col gap-1">
          <h2 className="text-lg font-semibold leading-tight">Send a Library Note</h2>
          <p className="text-xs text-[var(--text-secondary)]">
            Fill out the details below to dispatch an archive memo.
          </p>
        </div>

        {fields.map((field) => (
          <div key={field.label} className="flex flex-col gap-1">
            <span className="text-xs font-semibold text-[var(--text-secondary)]">
              {field.label}
            </span>
            <p className="rounded-md border border-[var(--border)] bg-[var(--elevated)] px-3 py-1.5 text-sm text-[var(--text-primary)]">
              {field.value}
            </p>
          </div>
        ))}

        <div className="flex flex-col gap-1">
          <span className="text-xs font-semibold text-[var(--text-secondary)]">Body</span>
          <p className="h-16 rounded-md border border-[var(--border)] bg-[var(--elevated)] px-3 py-2 text-sm text-[var(--text-secondary)]">
            Cataloged three quiet editions for the evening reading room.
          </p>
        </div>

        <div className="flex h-9 w-9 items-center justify-center self-end rounded-full bg-[var(--text-primary)] text-[var(--text-inverse)] transition-colors duration-200 group-hover/email:bg-[var(--component-accent-fill)]">
          <Send className="h-4 w-4" aria-hidden="true" />
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-3xl bg-[var(--component-accent-fill)] text-[var(--text-inverse)] opacity-0 transition-opacity duration-300 group-hover/email:opacity-100">
        <div className="flex scale-75 items-center gap-2 transition-transform duration-300 group-hover/email:scale-100">
          <Check className="h-5 w-5" aria-hidden="true" />
          <span className="text-lg font-semibold leading-tight">Note Dispatched</span>
        </div>
      </div>
    </div>
  );
}
