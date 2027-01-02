import React, { useEffect, useId, useRef, useState } from 'react';
import { X } from 'lucide-react';

/**
 * CossPopover — anchored floating panel with click toggle, Escape dismiss, and outside-click handling.
 * Adapted from cosscom/ui (MIT).
 */
export function PopoverTitle({ className = '', children, ...props }) {
  return (
    <h3
      data-slot="popover-title"
      className={`text-[15px] font-semibold leading-none text-[var(--text-primary)] ${className}`}
      {...props}
    >
      {children}
    </h3>
  );
}

export function PopoverDescription({ className = '', children, ...props }) {
  return (
    <p
      data-slot="popover-description"
      className={`text-[13px] leading-relaxed text-[var(--text-secondary)] ${className}`}
      {...props}
    >
      {children}
    </p>
  );
}

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]';

export default function CossPopover({
  triggerLabel = 'Cat care note',
  title = 'Evening feeding',
  description = 'Miso gets a scoop of wet food after the library closes at dusk.',
  side = 'bottom',
  defaultOpen = false,
}) {
  const [open, setOpen] = useState(defaultOpen);
  const [note, setNote] = useState('Left near the sunny windowsill');
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const titleId = useId();
  const descId = useId();
  const panelId = useId();

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const positionClass =
    side === 'top'
      ? 'bottom-full mb-2 left-1/2 -translate-x-1/2 origin-bottom'
      : 'top-full mt-2 left-1/2 -translate-x-1/2 origin-top';

  return (
    <div ref={rootRef} className="relative inline-flex items-center justify-center">
      <button
        ref={triggerRef}
        type="button"
        data-slot="popover-trigger"
        aria-expanded={open}
        aria-controls={panelId}
        aria-haspopup="dialog"
        onClick={() => setOpen((prev) => !prev)}
        className={`inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 text-[13px] font-semibold text-[var(--text-primary)] shadow-xs transition-[background-color,border-color] duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--elevated)] ${focusRing}`}
      >
        {triggerLabel}
      </button>

      {open && (
        <div
          id={panelId}
          role="dialog"
          aria-labelledby={titleId}
          aria-describedby={descId}
          data-slot="popover-popup"
          className={`absolute z-50 w-72 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-[var(--text-primary)] shadow-lg ${positionClass}`}
        >
          <div className="flex items-start justify-between gap-2">
            <PopoverTitle id={titleId}>{title}</PopoverTitle>
            <button
              type="button"
              data-slot="popover-close"
              aria-label="Close popover"
              onClick={() => {
                setOpen(false);
                triggerRef.current?.focus();
              }}
              className={`-m-1 inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-md text-[var(--text-subtle)] transition-[background-color,color] duration-150 hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] ${focusRing}`}
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
          <PopoverDescription id={descId} className="mt-2">
            {description}
          </PopoverDescription>
          <div className="mt-3 flex flex-col gap-1.5">
            <label
              htmlFor={`${panelId}-note`}
              className="text-[12px] font-semibold text-[var(--text-primary)]"
            >
              Keeper note
            </label>
            <input
              id={`${panelId}-note`}
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className={`h-8 w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] ${focusRing}`}
            />
          </div>
        </div>
      )}
    </div>
  );
}
