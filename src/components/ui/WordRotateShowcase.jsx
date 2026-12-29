import React from 'react';
import WordRotate from './WordRotate';

export default function WordRotateShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-6">
      <div className="flex flex-col items-center gap-1 text-center">
        <span className="text-[13px] font-medium text-[var(--text-subtle)]">Daily schedule</span>
        <WordRotate
          words={['Stretch', 'Breakfast', 'Sunbeam', 'Zoomies', 'Sleep']}
          className="text-[36px] font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-[46px]"
        />
      </div>
    </div>
  );
}
