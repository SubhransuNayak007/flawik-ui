import React from 'react';
import RbCubes from './RbCubes';

export default function RbCubesShowcase() {
  return (
    <div className="flex w-full max-w-[320px] flex-col items-center gap-3 px-4">
      <RbCubes gridSize={4} className="w-full" />
      <p className="text-[12px] text-[var(--text-secondary)]">
        Hover or focus any cube to tilt its neighbors.
      </p>
    </div>
  );
}
