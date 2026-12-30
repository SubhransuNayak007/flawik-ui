import React from 'react';
import MorphingText from './MorphingText';

export default function MorphingTextShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <MorphingText
        words={['Quiet', 'Tactile', 'Reactive', 'Minimal']}
        className="text-[42px] tracking-[-0.04em] text-[var(--text-primary)] sm:text-[52px]"
      />
    </div>
  );
}
