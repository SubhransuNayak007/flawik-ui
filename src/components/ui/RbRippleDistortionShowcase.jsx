import React from 'react';
import RbRippleDistortion from './RbRippleDistortion';

export default function RbRippleDistortionShowcase() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <div className="relative h-64 w-full max-w-[440px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[#0A0A0A]">
        <RbRippleDistortion tint="#007AFF" tintAmount={0.28} glint={0.4} strength={0.075} />
        <p className="pointer-events-none absolute inset-x-0 bottom-3 text-center text-[11px] font-medium text-neutral-400">
          Move or click to send ripples across the surface
        </p>
      </div>
    </div>
  );
}
