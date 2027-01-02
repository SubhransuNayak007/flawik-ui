import React from 'react';
import RbNeonLogo from './RbNeonLogo';

export default function RbNeonLogoShowcase() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <div className="relative h-64 w-full max-w-[440px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[#0A0A0A]">
        <RbNeonLogo text="MEOW" baseColor="#404040" scale={0.76} idle="drift" />
        <p className="pointer-events-none absolute inset-x-0 bottom-3 text-center text-[11px] font-medium text-neutral-400">
          Hover to light up · click to ignite flare
        </p>
      </div>
    </div>
  );
}
