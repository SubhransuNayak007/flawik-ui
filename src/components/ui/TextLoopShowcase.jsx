import React from 'react';
import TextLoop from './TextLoop';

export default function TextLoopShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-6">
      <p className="text-center text-[26px] font-semibold tracking-[-0.025em] text-[var(--text-primary)] sm:text-[32px]">
        Miso is currently{' '}
        <TextLoop
          items={['napping', 'purring', 'watching birds', 'claiming boxes']}
          className="text-[var(--component-accent,#007aff)]"
        />
      </p>
    </div>
  );
}
