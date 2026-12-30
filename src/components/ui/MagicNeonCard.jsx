import React from 'react';

/**
 * MagicNeonCard — monochrome card with restrained luminous blue rim halo.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function MagicNeonCard() {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-[#007AFF] via-neutral-200 to-[#4DA3FF] p-[2px] shadow-[0_0_28px_rgba(0,122,255,0.28)] dark:via-neutral-800">
      <div className="w-[280px] rounded-[14px] bg-[var(--surface)] p-6 text-center">
        <p className="text-[18px] font-semibold text-[var(--text-primary)]">Neon Rim Card</p>
        <p className="mt-1 text-[12px] text-[var(--text-secondary)]">Pure blue accent frame</p>
      </div>
    </div>
  );
}
