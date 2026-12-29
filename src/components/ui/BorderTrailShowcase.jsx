import React from 'react';
import BorderTrail from './BorderTrail';

export default function BorderTrailShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <BorderTrail className="w-full max-w-[340px]">
        <p className="text-[12px] font-semibold text-[var(--component-accent,#007aff)]">Active card</p>
        <h3 className="mt-1 text-[18px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
          Window sill radar
        </h3>
        <p className="mt-1.5 text-[13.5px] leading-[1.5] text-[var(--text-secondary)]">
          A single blue beam glides steadily around the hairline perimeter.
        </p>
      </BorderTrail>
    </div>
  );
}
