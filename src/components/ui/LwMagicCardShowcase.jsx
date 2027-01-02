import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import { LW_IMAGES, LW_ITEMS, LW_NODES, LW_CONNECTIONS } from './lw/demoData';
import { MagicCard as Comp } from './LwMagicCard';

export default function LwMagicCardShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp imageUrl={LW_IMAGES[0]} title="Miso on the sill" />
      </div>
    </ErrorBoundary>
  );
}
