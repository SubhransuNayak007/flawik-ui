import React from 'react';
import AnimataAnimatedBorderTrail from './AnimataAnimatedBorderTrail';

export default function AnimataAnimatedBorderTrailShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <AnimataAnimatedBorderTrail duration="6s" trailSize="lg">
        <div className="max-w-[260px] p-5">
          <p className="text-xs font-semibold text-[var(--component-accent)]">Library Archive</p>
          <h3 className="mt-1 text-base font-semibold text-[var(--text-primary)]">Moon Cat Specimen</h3>
          <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
            Quiet evening observation notes from the sunlit library sill.
          </p>
        </div>
      </AnimataAnimatedBorderTrail>
    </div>
  );
}
