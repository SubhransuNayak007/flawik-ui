import React from 'react';
import RbGlowCursor from './RbGlowCursor';

export default function RbGlowCursorShowcase() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <div className="relative h-64 w-full max-w-[440px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[#0A0A0A]">
        <RbGlowCursor color="#007AFF" secondaryColor="#4DA3FF" quality="medium">
          <div className="pointer-events-none flex h-full w-full flex-col items-center justify-center text-center">
            <p className="text-sm font-semibold text-white">Glow Cursor</p>
            <p className="mt-1 text-xs text-neutral-400">Move for fluid dye · click for a burst</p>
          </div>
        </RbGlowCursor>
      </div>
    </div>
  );
}
