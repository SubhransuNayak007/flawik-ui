import React from 'react';
import SpoilerText from './SpoilerText';

export default function SpoilerTextShowcase() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center">
      <p className="text-[18px] font-semibold text-[var(--text-primary)]">
        Secret spot:{' '}
        <SpoilerText>Behind the top bookshelf carton.</SpoilerText>
      </p>
      <p className="text-[12.5px] text-[var(--text-subtle)]">Click the blurred phrase to toggle</p>
    </div>
  );
}
