import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import { LW_IMAGES, LW_ITEMS, LW_NODES, LW_CONNECTIONS } from './lw/demoData';
import { DragOrderList as Comp } from './LwDragOrderList';

export default function LwDragOrderListShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp items={LW_ITEMS} subtitle="East Window" />
      </div>
    </ErrorBoundary>
  );
}
