import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import Comp from './LwPlasmaGlobe';

export default function LwPlasmaGlobeShowcase() {
  return (
    <ErrorBoundary>
      <div className="relative h-[340px] w-full max-w-[520px] overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950">
        <Comp speed={1.0} intensity={1.15} />
      </div>
    </ErrorBoundary>
  );
}
