import React from 'react';
import AnimataCounter from './AnimataCounter';

export default function AnimataCounterShowcase() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-1 p-6">
      <AnimataCounter targetValue={1280} />
      <span className="text-xs font-medium text-[var(--text-secondary)]">Cataloged Specimens</span>
    </div>
  );
}
