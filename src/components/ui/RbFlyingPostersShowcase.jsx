import React from 'react';
import RbFlyingPosters from './RbFlyingPosters';

export default function RbFlyingPostersShowcase() {
  return (
    <div className="flex w-full max-w-[520px] flex-col items-center gap-3 px-4">
      <RbFlyingPosters />
      <p className="text-[12px] text-[var(--text-secondary)]">
        Click any poster to bring it to center stage.
      </p>
    </div>
  );
}
