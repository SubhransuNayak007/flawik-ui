import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import { LW_IMAGES, LW_ITEMS, LW_NODES, LW_CONNECTIONS } from './lw/demoData';
import Comp from './LwConnectionGraph';

export default function LwConnectionGraphShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp nodes={LW_NODES} connections={LW_CONNECTIONS} />
      </div>
    </ErrorBoundary>
  );
}
