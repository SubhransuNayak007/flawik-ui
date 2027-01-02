import React from 'react';
import RbCrosshair from './RbCrosshair';

export default function RbCrosshairShowcase() {
  return (
    <div className="flex w-full max-w-[520px] flex-col items-center gap-3 px-4">
      <RbCrosshair>
        <div className="text-center">
          <p className="text-[15px] font-semibold text-[var(--text-primary)]">Catnip Coordinates</p>
          <p className="mt-1 text-[12px] text-[var(--text-secondary)]">Move pointer to inspect axes</p>
        </div>
      </RbCrosshair>
    </div>
  );
}
