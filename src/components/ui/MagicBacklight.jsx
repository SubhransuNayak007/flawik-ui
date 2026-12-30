import React from 'react';

/**
 * MagicBacklight — soft blue radial glow illuminating a framed card from behind.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function MagicBacklight() {
  return (
    <div className="relative flex items-center justify-center">
      <div aria-hidden="true" className="absolute -inset-6 rounded-full bg-[var(--component-accent)]/25 blur-2xl" />
      <div className="relative w-[280px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 text-center shadow-lg">
        <p className="text-[15px] font-semibold text-[var(--text-primary)]">Backlit Surface</p>
        <p className="mt-1 text-[12px] text-[var(--text-secondary)]">Diffused accent light halo</p>
      </div>
    </div>
  );
}
