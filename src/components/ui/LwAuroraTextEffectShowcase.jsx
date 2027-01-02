import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import { AuroraTextEffect as Comp } from './LwAuroraTextEffect';

export default function LwAuroraTextEffectShowcase() {
  return (
    <ErrorBoundary>
      <div className="relative h-full min-h-[220px] w-full overflow-hidden rounded-2xl">
        <Comp text="Flawik UI" />
      </div>
    </ErrorBoundary>
  );
}
