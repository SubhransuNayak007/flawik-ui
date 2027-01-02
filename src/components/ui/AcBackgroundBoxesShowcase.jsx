import React from 'react';
import AcBackgroundBoxes from './AcBackgroundBoxes';

export default function AcBackgroundBoxesShowcase() {
  return (
    <div className="w-full p-4">
      <AcBackgroundBoxes className="min-h-[240px]">
        <div className="mx-auto max-w-xs rounded-xl border border-[var(--border)] bg-[var(--elevated)]/90 px-4 py-3 shadow-sm backdrop-blur-sm">
          <h3 className="text-sm font-semibold text-[var(--text-primary)]">
            Isometric Tile Grid
          </h3>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Move your pointer across the skewed tiles to illuminate Nori&apos;s paw-step grid.
          </p>
        </div>
      </AcBackgroundBoxes>
    </div>
  );
}
