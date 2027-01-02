import React from 'react';
import SmoothFadeThrough from './SmoothFadeThrough';

const PHRASES = ['calm cat shelves', 'crisp spring motion', 'monochrome clarity'];

export function SmoothFadeThroughShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <p className="text-center text-lg font-semibold text-[var(--text-primary)]">
        Built for{' '}
        <SmoothFadeThrough
          phrases={PHRASES}
          className="text-[var(--component-accent,#007aff)]"
        />
      </p>
    </div>
  );
}

export default SmoothFadeThroughShowcase;
