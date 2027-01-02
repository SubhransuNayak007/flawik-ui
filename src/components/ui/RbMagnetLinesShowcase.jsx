import React from 'react';
import RbMagnetLines from './RbMagnetLines';

export default function RbMagnetLinesShowcase() {
  return (
    <div className="flex w-full max-w-[480px] flex-col items-center gap-3 px-4">
      <RbMagnetLines rows={6} columns={9} />
      <p className="text-[12px] text-[var(--text-secondary)]">
        Move your pointer over the grid to align the needles.
      </p>
    </div>
  );
}
