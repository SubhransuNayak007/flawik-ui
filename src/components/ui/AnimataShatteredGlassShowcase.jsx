import React from 'react';
import AnimataShatteredGlass from './AnimataShatteredGlass';

export default function AnimataShatteredGlassShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <AnimataShatteredGlass className="h-64 w-64 rounded-2xl border border-[var(--border)] object-cover" />
    </div>
  );
}
