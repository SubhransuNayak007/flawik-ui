import React from 'react';
import DotGridBlocks from './DotGridBlocks';

export default function DotGridBlocksShowcase() {
  return (
    <div className="flex w-full flex-col items-center gap-3 px-4">
      <DotGridBlocks />
      <p className="text-[12px] text-[var(--text-subtle)]">
        Sweep your cursor across the grid blocks
      </p>
    </div>
  );
}
