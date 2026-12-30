import React from 'react';
import { Mic, Plus } from 'lucide-react';
import { GlassButton } from '../index';

const TICKS = 61;

export function GlassButtonPullDemo() {
  return (
    <div className="relative isolate flex h-72 w-full max-w-xl items-center justify-center gap-4 overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 -z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-[7px]">
        {Array.from({ length: TICKS }, (_, i) => (
          <span
            key={i}
            className={`w-px bg-black/15 dark:bg-white/15 ${i % 10 === 0 ? 'h-28' : i % 5 === 0 ? 'h-20' : 'h-10'}`}
            style={{ opacity: Math.min(1, (1 - Math.abs(i - (TICKS - 1) / 2) / ((TICKS - 1) / 2)) / 0.4) }}
          />
        ))}
      </div>
      <GlassButton size="lg" aria-label="Add" className="w-12 !px-0">
        <Plus className="size-5" aria-hidden="true" />
      </GlassButton>
      <GlassButton size="lg">Hold and drag</GlassButton>
      <GlassButton size="lg" material="tinted" aria-label="Record" className="w-12 bg-neutral-900 !px-0 text-white dark:bg-white dark:text-neutral-900">
        <Mic className="size-5" aria-hidden="true" />
      </GlassButton>
    </div>
  );
}
