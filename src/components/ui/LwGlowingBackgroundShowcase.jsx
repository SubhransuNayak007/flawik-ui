import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import { LW_IMAGES, LW_ITEMS, LW_NODES, LW_CONNECTIONS } from './lw/demoData';
import Comp from './LwGlowingBackground';

export default function LwGlowingBackgroundShowcase() {
  return (
    <ErrorBoundary>
      <div className="relative h-full min-h-[220px] w-full overflow-hidden rounded-2xl">
        <Comp events={LW_ITEMS.map((x, i) => ({ ...x, year: String(2023 + i) }))} items={LW_ITEMS} />
      </div>
    </ErrorBoundary>
  );
}
