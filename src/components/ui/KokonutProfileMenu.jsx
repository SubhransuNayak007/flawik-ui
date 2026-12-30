import React, { useState } from 'react';
import { ChevronDown, Settings, LogOut, User } from 'lucide-react';

/**
 * KokonutProfileMenu — compact member account trigger opening a monochrome action menu.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutProfileMenu() {
  const [open, setOpen] = useState(true);
  return (
    <div className="w-[240px]">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 shadow-sm focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
      >
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--component-accent-fill)] text-[12px] font-semibold text-white">M</div>
          <div className="text-left">
            <p className="text-[13px] font-semibold text-[var(--text-primary)]">Miso</p>
            <p className="text-[11px] text-[var(--text-secondary)]">Curator</p>
          </div>
        </div>
        <ChevronDown className={`h-4 w-4 text-[var(--text-secondary)] transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      {open && (
        <div className="mt-1.5 space-y-0.5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-lg">
          {[
            { label: 'Profile', Icon: User },
            { label: 'Settings', Icon: Settings },
            { label: 'Sign out', Icon: LogOut },
          ].map(({ label, Icon }) => (
            <button
              key={label}
              type="button"
              onClick={() => setOpen(false)}
              className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-[13px] text-[var(--text-primary)] hover:bg-[var(--sunken)]"
            >
              <Icon className="h-3.5 w-3.5 text-[var(--text-secondary)]" aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
