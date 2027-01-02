import React from 'react';
import RbScrollExpand from './RbScrollExpand';

const ARTWORK = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 520">
    <rect width="800" height="520" fill="#171717"/>
    <circle cx="400" cy="260" r="190" fill="none" stroke="#404040" stroke-width="2"/>
    <circle cx="400" cy="260" r="120" fill="none" stroke="#007AFF" stroke-width="3" opacity="0.8"/>
    <path d="M290 290 L330 200 L370 250 L430 250 L470 200 L510 290 Q400 350 290 290Z" fill="#262626" stroke="#D4D4D4" stroke-width="2"/>
    <circle cx="360" cy="272" r="8" fill="#FAFAFA"/>
    <circle cx="440" cy="272" r="8" fill="#FAFAFA"/>
  </svg>`
)}`;

export default function RbScrollExpandShowcase() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <div className="h-64 w-full max-w-[460px] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg)]">
        <RbScrollExpand
          src={ARTWORK}
          alt="Flawik monochrome cat silhouette"
          title="Night Cat"
          scrollHint="Scroll inside frame"
          startWidth={52}
          startHeight={68}
          startRadius={18}
          endRadius={0}
          scrollDistance={0.9}
        >
          <p className="text-sm font-semibold text-white">Full bleed reached</p>
          <p className="mt-1 text-xs text-white/75">Clip-path expands smoothly with scroll</p>
        </RbScrollExpand>
      </div>
    </div>
  );
}
