import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import { LW_IMAGES, LW_ITEMS, LW_NODES, LW_CONNECTIONS } from './lw/demoData';
import Comp from './LwThreeDImageCarousel';

export default function LwThreeDImageCarouselShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp slides={LW_ITEMS} items={LW_ITEMS} src={LW_IMAGES[0]} />
      </div>
    </ErrorBoundary>
  );
}
