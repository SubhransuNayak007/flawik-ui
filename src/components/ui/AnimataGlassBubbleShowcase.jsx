import React from 'react';
import AnimataGlassBubble from './AnimataGlassBubble';

export default function AnimataGlassBubbleShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <AnimataGlassBubble className="h-64 w-64 rounded-2xl border border-[var(--border)] object-cover" />
    </div>
  );
}
