import React from 'react';
import GlareHover from './GlareHover';

export default function GlareHoverShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <GlareHover className="w-[300px] p-6">
        <p className="text-[12px] font-semibold text-[var(--component-accent)]">Specular card</p>
        <h3 className="mt-1.5 text-[18px] font-semibold text-[var(--text-primary)]">Hover for glare sweep</h3>
        <p className="mt-1 text-[13px] text-[var(--text-secondary)]">GPU translateX sheen with zero layout thrash.</p>
      </GlareHover>
    </div>
  );
}
