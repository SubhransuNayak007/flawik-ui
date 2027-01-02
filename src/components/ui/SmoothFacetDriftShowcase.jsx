import React from 'react';
import SmoothFacetDrift from './SmoothFacetDrift';

export function SmoothFacetDriftShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <SmoothFacetDrift className="h-[240px] w-full max-w-[360px] rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
        <img
          src="/images/cats/moon-cat.jpg"
          alt="Moonlight cat portrait"
          className="h-full w-full object-cover"
          draggable={false}
        />
      </SmoothFacetDrift>
    </div>
  );
}

export default SmoothFacetDriftShowcase;
