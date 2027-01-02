import React, { useEffect, useId, useState } from 'react';
import { X } from 'lucide-react';

/**
 * CossDrawer — bottom/side slide-in drawer preview with drag-bar affordance and Escape-to-close.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossDrawer({ position = 'bottom' }) {
  const [open, setOpen] = useState(true);
  const titleId = useId();

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <div className="relative flex h-[260px] w-full max-w-[380px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--sunken)] p-4">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="cursor-pointer rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-[13px] font-semibold text-[var(--text-primary)] outline-none hover:bg-[var(--elevated)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
      >
        Open {position} drawer
      </button>

      {open && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/20"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            data-slot="drawer-popup"
            className={`absolute flex flex-col border-[var(--border)] bg-[var(--surface)] shadow-lg ${
              position === 'bottom'
                ? 'inset-x-0 bottom-0 rounded-t-2xl border-t'
                : position === 'right'
                  ? 'inset-y-0 end-0 w-[260px] rounded-s-2xl border-s'
                  : 'inset-y-0 start-0 w-[260px] rounded-e-2xl border-e'
            }`}
          >
            {position === 'bottom' && (
              <div aria-hidden="true" data-slot="drawer-bar" className="flex justify-center pt-2.5 pb-1">
                <span className="h-1 w-10 rounded-full bg-[var(--border-strong)]" />
              </div>
            )}
            <div data-slot="drawer-header" className="flex items-start justify-between gap-3 px-5 py-3">
              <div>
                <h3 id={titleId} data-slot="drawer-title" className="text-[15px] font-semibold text-[var(--text-primary)]">
                  Nap schedule
                </h3>
                <p data-slot="drawer-description" className="mt-0.5 text-[12px] text-[var(--text-secondary)]">
                  Nori usually picks the warm radiator after lunch.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close drawer"
                onClick={() => setOpen(false)}
                className="inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[var(--text-secondary)] outline-none hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
            <div data-slot="drawer-footer" className="flex justify-end gap-2 border-t border-[var(--border)] bg-[var(--elevated)] px-5 py-3">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="cursor-pointer rounded-lg border border-[var(--component-accent-fill,#0071EB)] bg-[var(--component-accent-fill,#0071EB)] px-3.5 py-1.5 text-[12px] font-semibold text-white outline-none hover:opacity-92 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
              >
                Done
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
