import React from 'react';
import { X } from 'lucide-react';

/**
 * GlassBadge — frosted liquid glass badge and removable chip.
 * Adapted from bilalgursen/liquid-glass & liquefy-ui (MIT).
 */
export default function GlassBadge({ label, active = false, onRemove, onClick, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[12.5px] font-semibold backdrop-blur-xl transition-colors ${
        active
          ? 'border-[var(--component-accent,#007aff)] bg-[var(--component-accent-fill,#0071eb)] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]'
          : 'border-[var(--border-strong)] bg-[var(--surface)]/75 text-[var(--text-primary)] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]'
      } ${className}`}
    >
      {onClick ? (
        <button
          type="button"
          onClick={onClick}
          className="cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] rounded-full"
        >
          {label}
        </button>
      ) : (
        <span>{label}</span>
      )}
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove ${label}`}
          className="grid h-4 w-4 cursor-pointer place-items-center rounded-full opacity-75 hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          <X className="h-3 w-3" />
        </button>
      )}
    </span>
  );
}
