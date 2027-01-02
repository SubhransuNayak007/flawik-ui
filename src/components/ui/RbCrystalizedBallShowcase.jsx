import React from 'react';
import RbCrystalizedBall from './RbCrystalizedBall';

export default function RbCrystalizedBallShowcase() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <div className="relative h-64 w-full max-w-[360px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[#0A0A0A]">
        <RbCrystalizedBall color="#007AFF" strands={5} crackle={0.8} glow={0.95} particleCount={190} />
        <p className="pointer-events-none absolute inset-x-0 bottom-3 text-center text-[11px] font-medium text-neutral-400">
          Hover rim to heat · click to spark an arc
        </p>
      </div>
    </div>
  );
}
