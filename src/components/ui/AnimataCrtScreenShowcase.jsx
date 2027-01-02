import React from 'react';
import AnimataCrtScreen from './AnimataCrtScreen';

export default function AnimataCrtScreenShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <AnimataCrtScreen className="h-64 w-64 rounded-2xl border border-[var(--border)] object-cover" />
    </div>
  );
}
