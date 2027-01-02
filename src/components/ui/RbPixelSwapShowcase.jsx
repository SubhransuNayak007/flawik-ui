import React from 'react';
import RbPixelSwap from './RbPixelSwap';

export default function RbPixelSwapShowcase() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <RbPixelSwap
        trigger="hover"
        pattern="pointer"
        pixelSize={28}
        pixelRadius={16}
        duration={360}
        className="max-w-[380px] cursor-pointer rounded-xl border border-[var(--border)]"
        firstContent={
          <div className="flex h-full w-full flex-col items-center justify-center bg-[var(--surface)] px-6 text-center">
            <span className="text-sm font-semibold text-[var(--text-primary)]">Hover to dissolve</span>
            <span className="mt-1 text-xs text-[var(--text-secondary)]">Spring-driven pixel clip mask</span>
          </div>
        }
        secondContent={
          <div className="flex h-full w-full flex-col items-center justify-center bg-[var(--component-accent,#007AFF)] px-6 text-center text-white">
            <span className="text-sm font-semibold">Second frame revealed</span>
            <span className="mt-1 text-xs text-white/80">Miso says hi from the library</span>
          </div>
        }
      />
    </div>
  );
}
