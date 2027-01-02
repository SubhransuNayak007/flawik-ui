import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import { LW_IMAGES, LW_ITEMS, LW_NODES, LW_CONNECTIONS } from './lw/demoData';
import Comp from './Lw3dPerspectiveCard';

export default function Lw3dPerspectiveCardShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp items={LW_ITEMS} image={LW_IMAGES[0]} />
      </div>
    </ErrorBoundary>
  );
}
