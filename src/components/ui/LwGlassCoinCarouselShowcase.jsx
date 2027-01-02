import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import Comp from './LwGlassCoinCarousel';

export default function LwGlassCoinCarouselShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp  />
      </div>
    </ErrorBoundary>
  );
}
