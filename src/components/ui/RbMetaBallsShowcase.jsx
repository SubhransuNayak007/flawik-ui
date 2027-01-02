import React from 'react';
import RbMetaBalls from './RbMetaBalls';

export default function RbMetaBallsShowcase() {
  return (
    <div className="flex w-full max-w-[520px] flex-col items-center gap-3 px-4">
      <RbMetaBalls />
      <p className="text-[12px] text-[var(--text-secondary)]">
        Move your pointer to merge the liquid ink droplets.
      </p>
    </div>
  );
}
