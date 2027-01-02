import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import { LW_IMAGES, LW_ITEMS, LW_NODES, LW_CONNECTIONS } from './lw/demoData';
import Comp from './LwTypewriterInput';

export default function LwTypewriterInputShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp events={LW_ITEMS.map((x, i) => ({ ...x, year: String(2023 + i) }))} value="Flawik2026!" />
      </div>
    </ErrorBoundary>
  );
}
