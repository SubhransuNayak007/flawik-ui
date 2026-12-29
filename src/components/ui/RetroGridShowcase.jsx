import React from 'react';
import RetroGrid from './RetroGrid';

export default function RetroGridShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <div className="relative flex h-[280px] w-full max-w-[520px] items-center justify-center overflow-hidden rounded-[26px] border border-[var(--border)] bg-[var(--surface)]">
        <RetroGrid />
        <h3 className="relative z-10 text-[28px] font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
          Perspective grid
        </h3>
      </div>
    </div>
  );
}
