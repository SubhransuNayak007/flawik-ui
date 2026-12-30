import React from 'react';
import FumaHeadingAnchor from './FumaHeadingAnchor';

export default function FumaHeadingAnchorShowcase() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6">
      <FumaHeadingAnchor text="Color architecture" />
      <span className="text-[12px] text-[var(--text-secondary)]">Click heading to copy anchor</span>
    </div>
  );
}
