import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import { GlowingLights } from './LwGlowingLights';

export default function LwGlowingLightsShowcase() {
  return (
    <ErrorBoundary>
      <div className="relative h-full min-h-[220px] w-full overflow-hidden rounded-2xl">
        <GlowingLights className="h-full w-full">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-[13px] font-medium text-[var(--text-primary)]">
            Glowing Lights
          </div>
        </GlowingLights>
      </div>
    </ErrorBoundary>
  );
}
