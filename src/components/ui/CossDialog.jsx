import React, { useEffect, useId, useState } from 'react';
import { X } from 'lucide-react';

/**
 * CossDialog — accessible modal dialog with Escape-to-close, header, panel, and footer actions.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossDialog() {
  const [open, setOpen] = useState(true);
  const [status, setStatus] = useState('Not saved');
  const titleId = useId();
  const descId = useId();

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  if (!open) {
    return (
      <div className="flex flex-col items-center gap-2">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="cursor-pointer rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-[13px] font-semibold text-[var(--text-primary)] outline-none hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
        >
          Open dialog
        </button>
        <span className="text-[12px] text-[var(--text-secondary)]">{status}</span>
      </div>
    );
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-describedby={descId}
      data-slot="dialog-popup"
      className="relative flex w-full max-w-[360px] flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-lg"
    >
      <button
        type="button"
        aria-label="Close"
        onClick={() => setOpen(false)}
        className="absolute end-3 top-3 inline-flex size-7 cursor-pointer items-center justify-center rounded-lg text-[var(--text-secondary)] outline-none hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
      >
        <X className="size-4" aria-hidden="true" />
      </button>

      <div data-slot="dialog-header" className="flex flex-col gap-1.5 p-5 pb-3">
        <h3 id={titleId} data-slot="dialog-title" className="text-[17px] font-semibold leading-none text-[var(--text-primary)]">
          Rename cat shelf
        </h3>
        <p id={descId} data-slot="dialog-description" className="text-[13px] text-[var(--text-secondary)]">
          Update the display title shown in the library sidebar.
        </p>
      </div>

      <div data-slot="dialog-panel" className="px-5 py-2">
        <label htmlFor={`${titleId}-input`} className="mb-1.5 block text-[12px] font-semibold text-[var(--text-primary)]">
          Shelf name
        </label>
        <input
          id={`${titleId}-input`}
          type="text"
          defaultValue="Sunny window cats"
          className="h-9 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-3 text-[13px] text-[var(--text-primary)] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
        />
      </div>

      <div
        data-slot="dialog-footer"
        className="mt-3 flex flex-col-reverse gap-2 border-t border-[var(--border)] bg-[var(--elevated)] px-5 py-3.5 sm:flex-row sm:justify-end"
      >
        <button
          type="button"
          onClick={() => {
            setStatus('Cancelled');
            setOpen(false);
          }}
          className="cursor-pointer rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-1.5 text-[13px] font-semibold text-[var(--text-primary)] outline-none hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={() => {
            setStatus('Shelf updated');
            setOpen(false);
          }}
          className="cursor-pointer rounded-lg border border-[var(--component-accent-fill,#0071EB)] bg-[var(--component-accent-fill,#0071EB)] px-3.5 py-1.5 text-[13px] font-semibold text-white outline-none hover:opacity-92 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
        >
          Save changes
        </button>
      </div>
    </div>
  );
}
