import React from 'react';
import LightRays from './LightRays';

export default function LightRaysShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="relative flex h-52 w-full max-w-[360px] items-center justify-center overflow-hidden rounded-2xl border border-neutral-800">
        <LightRays />
        <span className="relative z-10 text-[18px] font-semibold tracking-[-0.02em] text-white">Light Rays</span>
      </div>
    </div>
  );
}
