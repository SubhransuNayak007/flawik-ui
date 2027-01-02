import React from 'react';
import RbMetallicPaint from './RbMetallicPaint';

export default function RbMetallicPaintShowcase() {
  return (
    <div className="flex w-full max-w-[480px] flex-col items-center gap-3 px-4">
      <RbMetallicPaint label="FLAWIK" />
      <p className="text-[12px] text-[var(--text-secondary)]">
        Move your pointer across the emblem to shift the liquid metal sheen.
      </p>
    </div>
  );
}
