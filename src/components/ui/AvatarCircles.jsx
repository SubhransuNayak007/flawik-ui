import React from 'react';

/**
 * AvatarCircles — overlapping monochrome avatar group with overflow counter.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function AvatarCircles({ items = [], extraCount = 0, className = '' }) {
  return (
    <div className={`inline-flex items-center -space-x-3 ${className}`}>
      {items.map((item) => (
        <div
          key={item.name}
          title={item.name}
          className="grid h-12 w-12 place-items-center rounded-full border-2 border-[var(--surface)] bg-[var(--elevated)] text-[13px] font-semibold text-[var(--text-primary)] transition-transform duration-150 hover:z-10 hover:-translate-y-0.5"
        >
          {item.initials}
        </div>
      ))}
      {extraCount > 0 && (
        <div className="grid h-12 w-12 place-items-center rounded-full border-2 border-[var(--surface)] bg-[var(--accent)] text-[12.5px] font-semibold text-[var(--accent-contrast)]">
          +{extraCount}
        </div>
      )}
    </div>
  );
}
