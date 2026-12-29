import React from 'react';
import FlickeringGrid from './FlickeringGrid';

export default function FlickeringGridShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <div className="relative h-[280px] w-full max-w-[520px] overflow-hidden rounded-[26px] border border-[var(--border)] bg-[var(--surface)]">
        <FlickeringGrid squareSize={6} gap={6} />
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/85 px-5 py-2 text-[14px] font-semibold text-[var(--text-primary)] backdrop-blur-md">
            Flickering grid
          </span>
        </div>
      </div>
    </div>
  );
}
