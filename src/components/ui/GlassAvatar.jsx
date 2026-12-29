import React from 'react';

/**
 * GlassAvatar — frosted liquid glass avatar frame and overlapping stack with
 * crisp ring separators and status label.
 * Adapted from liquefy-ui (MIT).
 */
export default function GlassAvatar({ initials = 'MI', name = 'Miso', status, size = 48, className = '' }) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <div
        style={{ width: size, height: size }}
        className="relative grid shrink-0 place-items-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/80 font-semibold text-[var(--text-primary)] backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_10px_24px_-12px_rgba(0,0,0,0.45)]"
      >
        <span className="text-[14px]">{initials}</span>
        {status && (
          <span
            aria-label={status}
            className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-[var(--surface)] bg-[var(--component-accent,#007aff)]"
          />
        )}
      </div>
      {name && (
        <div className="min-w-0">
          <p className="truncate text-[13.5px] font-semibold text-[var(--text-primary)]">{name}</p>
          {status && <p className="text-[12px] text-[var(--text-subtle)]">{status}</p>}
        </div>
      )}
    </div>
  );
}
