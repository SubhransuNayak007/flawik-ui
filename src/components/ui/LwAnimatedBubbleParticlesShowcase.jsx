import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import Comp from './LwAnimatedBubbleParticles';

export default function LwAnimatedBubbleParticlesShowcase() {
  return (
    <ErrorBoundary>
      <div className="relative h-full min-h-[220px] w-full overflow-hidden rounded-2xl">
        <Comp color="#007aff" />
      </div>
    </ErrorBoundary>
  );
}
