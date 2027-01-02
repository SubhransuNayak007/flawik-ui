import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import Comp from './LwAuroraShader';

export default function LwAuroraShaderShowcase() {
  return (
    <ErrorBoundary>
      <div className="relative h-[320px] w-full max-w-[600px] overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950">
        <Comp amplitude={1.1} blend={0.55} speed={0.85} />
      </div>
    </ErrorBoundary>
  );
}
