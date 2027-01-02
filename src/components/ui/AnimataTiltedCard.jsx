import React from 'react';

const cn = (...classes) => classes.filter(Boolean).join(' ');

/**
 * AnimataTiltedCard — pill badge that subtly tilts and scales on hover.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataTiltedCard({ title = 'Feline Archive', className }) {
  return (
    <div
      className={cn(
        'max-h-fit cursor-pointer rounded-full border border-[var(--border-strong)] bg-[var(--sunken)] px-6 py-2 text-[var(--text-primary)] transition-transform duration-300 ease-out hover:-rotate-2 hover:scale-105 hover:shadow-md',
        className,
      )}
    >
      <span className="text-sm font-semibold">{title}</span>
    </div>
  );
}
