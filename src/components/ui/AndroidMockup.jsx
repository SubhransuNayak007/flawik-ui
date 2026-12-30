import React from 'react';

/**
 * AndroidMockup — minimalist monochrome Android phone bezel frame for app previews.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function AndroidMockup({ children, className = '' }) {
  return (
    <div className={`relative w-[176px] rounded-[28px] border-[6px] border-neutral-800 bg-[var(--surface)] p-2 shadow-lg ${className}`}>
      <div className="mx-auto mb-2 h-2 w-2 rounded-full bg-neutral-800" aria-hidden="true" />
      <div className="h-[220px] overflow-hidden rounded-[18px] border border-[var(--border)] bg-[var(--sunken)]">
        {children}
      </div>
    </div>
  );
}
