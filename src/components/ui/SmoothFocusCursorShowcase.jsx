import React from 'react';
import SmoothFocusCursor from './SmoothFocusCursor';

export function SmoothFocusCursorShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <SmoothFocusCursor
        src="/images/cats/moon-cat.jpg"
        alt="Moonlight cat portrait"
        className="flex h-[240px] w-full max-w-[360px] items-end rounded-2xl border border-[var(--border)] p-4"
      >
        <span className="rounded-full bg-[var(--surface)]/85 px-3 py-1 text-xs font-semibold text-[var(--text-primary)] backdrop-blur-sm">
          Move cursor to focus
        </span>
      </SmoothFocusCursor>
    </div>
  );
}

export default SmoothFocusCursorShowcase;
