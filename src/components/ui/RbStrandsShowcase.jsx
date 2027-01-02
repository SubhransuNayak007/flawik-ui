import React from 'react';
import RbStrands from './RbStrands';

export default function RbStrandsShowcase() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <div className="relative h-64 w-full max-w-[380px] overflow-hidden rounded-xl border border-[var(--border)] bg-[#0A0A0A]">
        <RbStrands glass glassSize={0.95} intensity={1.05} />
      </div>
    </div>
  );
}
