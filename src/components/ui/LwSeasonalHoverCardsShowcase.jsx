import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import { LW_IMAGES, LW_ITEMS, LW_NODES, LW_CONNECTIONS } from './lw/demoData';
import { SeasonalHoverCards as Comp } from './LwSeasonalHoverCards';

export default function LwSeasonalHoverCardsShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp cards={LW_ITEMS} imageSrc={LW_IMAGES[0]} subtitle="East Window" description="Sunlit perch beside the north shelf." />
      </div>
    </ErrorBoundary>
  );
}
