import React, { useState } from 'react';
import { GlassBadge } from '../index';

export function GlassBadgeDemo() {
  const [month] = useState(() => new Intl.DateTimeFormat('en-US', { month: 'long' }).format(new Date()));

  return (
    <div className="relative w-full max-w-xs rounded-[28px] border border-neutral-950/15 p-6 dark:border-white/20">
      <p className="text-2xl font-semibold text-neutral-950 dark:text-white">{month}</p>
      <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
        Sliders, switches and checkboxes, now in liquid glass.
      </p>
      <GlassBadge className="absolute -top-2.5 -right-2.5 bg-orange-600">New</GlassBadge>
    </div>
  );
}
