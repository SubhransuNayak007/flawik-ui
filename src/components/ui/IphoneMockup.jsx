import React from 'react';

/**
 * IphoneMockup — clean monochrome smartphone frame with Dynamic Island pill.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function IphoneMockup({ children, className = '' }) {
  return (
    <div className={`relative w-[178px] rounded-[34px] border-[6px] border-neutral-900 bg-[var(--surface)] p-2 shadow-lg ${className}`}>
      <div className="mx-auto mb-2 h-4 w-14 rounded-full bg-neutral-900" aria-hidden="true" />
      <div className="h-[214px] overflow-hidden rounded-[22px] border border-[var(--border)] bg-[var(--sunken)]">
        {children}
      </div>
      <div className="mx-auto mt-2 h-1 w-14 rounded-full bg-neutral-400/60" aria-hidden="true" />
    </div>
  );
}
