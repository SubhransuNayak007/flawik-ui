import React from 'react';
import RbNoise from './RbNoise';

export default function RbNoiseShowcase() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <div className="relative flex h-64 w-full max-w-[440px] flex-col items-center justify-center overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
        <RbNoise opacity={0.28} contrast={0.7} dust={0.35} scratches={0.25} scanlines={0.14} fps={24} />
        <p className="relative z-10 text-sm font-semibold text-[var(--text-primary)]">Animated Film Grain</p>
        <p className="relative z-10 mt-1 text-xs text-[var(--text-secondary)]">Procedural grain, dust specks, and scanlines</p>
      </div>
    </div>
  );
}
