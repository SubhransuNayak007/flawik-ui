import React, { useState } from 'react';

/**
 * MagicPixelImage — mosaic pixel-block reveal sharpening cleanly into crisp typography on toggle.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function MagicPixelImage() {
  const [sharp, setSharp] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setSharp((v) => !v)}
      className="relative grid h-36 w-[280px] grid-cols-7 grid-rows-4 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm"
      aria-label="Toggle pixel reveal"
    >
      {Array.from({ length: 28 }).map((_, i) => (
        <span
          key={i}
          className="transition-opacity duration-300"
          style={{
            opacity: sharp ? 0 : 0.25 + ((i * 13) % 60) / 100,
            backgroundColor: i % 5 === 0 ? 'var(--component-accent)' : 'var(--text-primary)',
          }}
        />
      ))}
      <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-[15px] font-semibold text-[var(--text-primary)]">
        {sharp ? 'Crisp frame' : 'Click to sharpen'}
      </span>
    </button>
  );
}
