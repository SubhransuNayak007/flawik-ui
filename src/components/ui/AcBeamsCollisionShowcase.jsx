import React from 'react';
import AcBeamsCollision from './AcBeamsCollision';

export default function AcBeamsCollisionShowcase() {
  return (
    <div className="w-full p-4">
      <AcBeamsCollision className="min-h-[240px]">
        <div className="mx-auto max-w-sm space-y-1.5">
          <h3 className="text-base font-semibold text-[var(--text-primary)]">
            Collision Floor
          </h3>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            Vertical cat-radar beams dispersing across the bottom library rail on impact.
          </p>
        </div>
      </AcBeamsCollision>
    </div>
  );
}
