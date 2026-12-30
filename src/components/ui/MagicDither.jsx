import React from 'react';

/**
 * MagicDither — crisp monochrome Bayer-like dotted halftone texture panel.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function MagicDither() {
  return (
    <div
      className="flex h-44 w-full max-w-[340px] items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
      style={{
        backgroundImage: 'radial-gradient(var(--text-primary) 1px, transparent 1px)',
        backgroundSize: '8px 8px',
        backgroundPosition: '0 0',
      }}
    >
      <span className="rounded-xl border border-[var(--border)] bg-[var(--surface)]/95 px-4 py-1.5 text-[15px] font-semibold text-[var(--text-primary)]">
        Dither Field
      </span>
    </div>
  );
}
