import React, { useState } from 'react';
import { CircleAlert, CircleCheck, Info, X } from 'lucide-react';

/**
 * CossToast — monochrome notification toast queue with icon, label, optional action, and dismiss.
 * Adapted from cosscom/ui (MIT).
 */
const TOAST_ICONS = {
  info: Info,
  success: CircleCheck,
  warning: CircleAlert,
};

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]';

export function ToastCard({
  title,
  description,
  type = 'info',
  actionLabel,
  onAction,
  onDismiss,
}) {
  const Icon = TOAST_ICONS[type] ?? Info;

  return (
    <div
      role="status"
      aria-live="polite"
      data-slot="toast-popup"
      data-type={type}
      className="flex w-full max-w-[340px] items-start justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-3 text-[var(--text-primary)] shadow-lg"
    >
      <div className="flex items-start gap-2.5">
        <span data-slot="toast-icon" className="mt-0.5 shrink-0 text-[var(--text-primary)]">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="flex flex-col gap-0.5">
          <span data-slot="toast-title" className="text-[13px] font-semibold leading-snug">
            {title}
          </span>
          {description && (
            <span
              data-slot="toast-description"
              className="text-[12px] leading-snug text-[var(--text-secondary)]"
            >
              {description}
            </span>
          )}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        {actionLabel && (
          <button
            type="button"
            data-slot="toast-action"
            onClick={onAction}
            className={`h-7 cursor-pointer rounded-md border border-[var(--border)] bg-[var(--bg)] px-2 text-[12px] font-semibold text-[var(--text-primary)] transition-[background-color] duration-150 hover:bg-[var(--sunken)] ${focusRing}`}
          >
            {actionLabel}
          </button>
        )}
        {onDismiss && (
          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={onDismiss}
            className={`inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-[var(--text-subtle)] transition-[background-color,color] duration-150 hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] ${focusRing}`}
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}

export default function CossToast() {
  const [visible, setVisible] = useState(true);
  const [count, setCount] = useState(1);

  return (
    <div className="flex w-full max-w-[340px] flex-col items-center gap-3">
      {visible ? (
        <ToastCard
          type="success"
          title="Bookmark saved"
          description={`Miso’s reading log updated (${count}).`}
          actionLabel="Undo"
          onAction={() => setVisible(false)}
          onDismiss={() => setVisible(false)}
        />
      ) : (
        <button
          type="button"
          onClick={() => {
            setCount((prev) => prev + 1);
            setVisible(true);
          }}
          className={`inline-flex h-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 text-[13px] font-semibold text-[var(--text-primary)] shadow-xs transition-[background-color,border-color] duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--elevated)] ${focusRing}`}
        >
          Show toast
        </button>
      )}
    </div>
  );
}
