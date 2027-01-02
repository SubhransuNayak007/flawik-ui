import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import { LW_IMAGES, LW_ITEMS, LW_NODES, LW_CONNECTIONS } from './lw/demoData';
import Comp from './Lw3dSlider';

export default function Lw3dSliderShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp cards={LW_ITEMS} events={LW_ITEMS.map((x, i) => ({ ...x, year: String(2023 + i) }))} items={LW_ITEMS} imageUrl={LW_IMAGES[0]} />
      </div>
    </ErrorBoundary>
  );
}
