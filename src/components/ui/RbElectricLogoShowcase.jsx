import React from 'react';
import RbElectricLogo from './RbElectricLogo';

export default function RbElectricLogoShowcase() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <div className="relative h-64 w-full max-w-[360px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[#0A0A0A]">
        <RbElectricLogo color="#FFFFFF" glowColor="#007AFF" scale={0.78} strands={4} crackle={1.05} />
        <p className="pointer-events-none absolute inset-x-0 bottom-3 text-center text-[11px] font-medium text-neutral-400">
          Hover edges to surge · click for ripple pulse
        </p>
      </div>
    </div>
  );
}
