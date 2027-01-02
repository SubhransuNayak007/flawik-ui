import React from 'react';
import RbGhostCursor from './RbGhostCursor';

export default function RbGhostCursorShowcase() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <div className="relative h-64 w-full max-w-[440px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[#0A0A0A]">
        <RbGhostCursor color="#007AFF" size={64} bloomStrength={0.65} />
        <div className="pointer-events-none flex h-full w-full flex-col items-center justify-center text-center">
          <p className="text-sm font-semibold text-white">Ghost Cursor</p>
          <p className="mt-1 text-xs text-neutral-400">Move to trail wisps · click for a puff</p>
        </div>
      </div>
    </div>
  );
}
