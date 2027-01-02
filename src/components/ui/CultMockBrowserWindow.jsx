import React from 'react';
import { Lock } from 'lucide-react';

/**
 * CultMockBrowserWindow — clean monochrome browser chrome frame with address bar and optional sidebar.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultMockBrowserWindow({
  url = 'flawik.dev/archive/moon-cat',
  showSidebar = true,
  children,
  className = '',
}) {
  return (
    <div
      className={`w-full max-w-[460px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-md ${className}`}
    >
      <div className="flex items-center gap-3 border-b border-[var(--border)] bg-[var(--sunken)] px-3.5 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
        </div>
        <div className="flex flex-1 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[11px] text-[var(--text-secondary)]">
          <Lock size={11} aria-hidden="true" className="text-[var(--component-accent,#007AFF)]" />
          <span className="truncate font-mono">{url}</span>
        </div>
      </div>

      <div className="flex min-h-[180px]">
        {showSidebar && (
          <aside className="w-28 shrink-0 border-r border-[var(--border)] bg-[var(--elevated)] p-2.5">
            <p className="mb-2 text-[10.5px] font-semibold text-[var(--text-subtle)]">Shelves</p>
            <ul className="space-y-1 text-[11.5px]">
              <li className="rounded-md bg-[var(--surface)] px-2 py-1 font-semibold text-[var(--component-accent,#007AFF)] shadow-2xs">
                Moon Cat
              </li>
              <li className="px-2 py-1 text-[var(--text-secondary)]">Tabbies</li>
              <li className="px-2 py-1 text-[var(--text-secondary)]">Tokens</li>
            </ul>
          </aside>
        )}
        <div className="flex-1 p-4">{children}</div>
      </div>
    </div>
  );
}
