import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import Comp from './LwScrollSnapCarouselPin';

export default function LwScrollSnapCarouselPinShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp text="Flawik UI" />
      </div>
    </ErrorBoundary>
  );
}
