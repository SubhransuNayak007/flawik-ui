import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import { ExpandableSpeedDial as Comp } from './LwExpandableSpeedDial';

export default function LwExpandableSpeedDialShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp actions={[{ id: "1", label: "Copy", onClick: () => {} }, { id: "2", label: "Share", onClick: () => {} }]} />
      </div>
    </ErrorBoundary>
  );
}
