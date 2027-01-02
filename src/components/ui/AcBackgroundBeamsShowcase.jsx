import React from 'react';
import AcBackgroundBeams from './AcBackgroundBeams';

export default function AcBackgroundBeamsShowcase() {
  return (
    <div className="w-full p-4">
      <AcBackgroundBeams className="min-h-[240px]">
        <div className="mx-auto max-w-sm space-y-2 rounded-xl border border-[var(--border)] bg-[var(--elevated)]/90 px-5 py-4 backdrop-blur-sm">
          <h3 className="text-base font-semibold text-[var(--text-primary)]">
            Ambient Beams
          </h3>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            Quiet SVG light trails drifting behind Oliver&apos;s midnight library index.
          </p>
        </div>
      </AcBackgroundBeams>
    </div>
  );
}
