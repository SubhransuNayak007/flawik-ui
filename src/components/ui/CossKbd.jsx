import React from 'react';

export function Kbd({ className = '', children, ...props }) {
  return (
    <kbd
      data-slot="kbd"
      className={`pointer-events-none inline-flex h-5.5 min-w-5.5 select-none items-center justify-center gap-1 rounded-[4px] border border-[var(--border-strong)] bg-[var(--sunken)] px-1.5 text-[11px] font-semibold text-[var(--text-primary)] ${className}`}
      {...props}
    >
      {children}
    </kbd>
  );
}

export function KbdGroup({ className = '', children, ...props }) {
  return (
    <span data-slot="kbd-group" className={`inline-flex items-center gap-1 ${className}`} {...props}>
      {children}
    </span>
  );
}

/**
 * CossKbd — keyboard shortcut cap and grouped shortcut hint.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossKbd() {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 py-4 text-[13px] text-[var(--text-secondary)]">
      <div className="flex items-center justify-between gap-6">
        <span>Open command palette</span>
        <KbdGroup>
          <Kbd>Ctrl</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </div>
      <div className="flex items-center justify-between gap-6">
        <span>Jump to next cat note</span>
        <KbdGroup>
          <Kbd>J</Kbd>
        </KbdGroup>
      </div>
      <div className="flex items-center justify-between gap-6">
        <span>Close dialog</span>
        <KbdGroup>
          <Kbd>Esc</Kbd>
        </KbdGroup>
      </div>
    </div>
  );
}
