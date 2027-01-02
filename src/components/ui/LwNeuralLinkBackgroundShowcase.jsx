import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import { LW_IMAGES, LW_ITEMS, LW_NODES, LW_CONNECTIONS } from './lw/demoData';
import Comp from './LwNeuralLinkBackground';

export default function LwNeuralLinkBackgroundShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp nodes={LW_NODES} color="#007aff" />
      </div>
    </ErrorBoundary>
  );
}
