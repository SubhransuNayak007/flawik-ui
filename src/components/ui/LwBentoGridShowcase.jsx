import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import { LW_IMAGES, LW_ITEMS, LW_NODES, LW_CONNECTIONS } from './lw/demoData';
import { BentoGrid as Comp } from './LwBentoGrid';

export default function LwBentoGridShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp cards={LW_ITEMS} description="Sunlit perch beside the north shelf." />
      </div>
    </ErrorBoundary>
  );
}
