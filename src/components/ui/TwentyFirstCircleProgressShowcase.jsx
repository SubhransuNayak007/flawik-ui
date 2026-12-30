import React from 'react';
import TwentyFirstCircleProgress from './TwentyFirstCircleProgress';

export default function TwentyFirstCircleProgressShowcase() {
  return <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6"><TwentyFirstCircleProgress /><span className="text-[11px] text-[var(--text-secondary)]">Click to step %</span></div>;
}
