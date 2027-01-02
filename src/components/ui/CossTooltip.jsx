import React, { useId, useState } from 'react';

/**
 * CossTooltip — accessible hover/focus tooltip with instant Escape dismissal.
 * Adapted from cosscom/ui (MIT).
 */
const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]';

export default function CossTooltip({
  triggerLabel = 'Quiet shelf',
  content = 'Miso sleeps here after lunch',
  side = 'top',
  defaultOpen = false,
}) {
  const [open, setOpen] = useState(defaultOpen);
  const tooltipId = useId();

  const positionClass =
    side === 'bottom'
      ? 'top-full mt-2 left-1/2 -translate-x-1/2'
      : 'bottom-full mb-2 left-1/2 -translate-x-1/2';

  return (
    <div
      className="relative inline-flex items-center justify-center"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        data-slot="tooltip-trigger"
        aria-describedby={open ? tooltipId : undefined}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') setOpen(false);
        }}
        className={`inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 text-[13px] font-semibold text-[var(--text-primary)] shadow-xs transition-[background-color,border-color] duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--elevated)] ${focusRing}`}
      >
        {triggerLabel}
      </button>

      {open && (
        <div
          id={tooltipId}
          role="tooltip"
          data-slot="tooltip-popup"
          className={`pointer-events-none absolute z-50 w-max max-w-56 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-center text-[12px] text-[var(--text-primary)] shadow-md ${positionClass}`}
        >
          {content}
        </div>
      )}
    </div>
  );
}
