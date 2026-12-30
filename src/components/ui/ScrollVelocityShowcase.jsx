import React from 'react';
import ScrollVelocity from './ScrollVelocity';

export default function ScrollVelocityShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-[400px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] py-6">
        <ScrollVelocity rowA="FLAWIK UI" rowB="PURE MONOCHROME" />
      </div>
    </div>
  );
}
