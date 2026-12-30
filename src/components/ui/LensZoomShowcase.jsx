import React from 'react';
import LensZoom from './LensZoom';

export default function LensZoomShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <LensZoom zoom={1.6} size={104} className="w-[330px]">
        <div className="p-6">
          <p className="text-[12px] font-semibold text-[var(--component-accent)]">Optical loupe</p>
          <h3 className="mt-1 text-[20px] font-semibold text-[var(--text-primary)]">Fine print specimen</h3>
          <p className="mt-2 text-[12px] leading-relaxed text-[var(--text-secondary)]">
            Hover across this paragraph to magnify the typography directly under your cursor.
          </p>
        </div>
      </LensZoom>
    </div>
  );
}
