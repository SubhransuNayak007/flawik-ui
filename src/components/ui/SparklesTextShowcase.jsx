import React from 'react';
import SparklesText from './SparklesText';

export default function SparklesTextShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <SparklesText className="text-[40px] tracking-[-0.03em] text-[var(--text-primary)] sm:text-[48px]">
        Flawik UI
      </SparklesText>
    </div>
  );
}
