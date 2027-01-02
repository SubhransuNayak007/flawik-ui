import React from 'react';
import AnimataGrid from './AnimataGrid';

export default function AnimataGridShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <AnimataGrid className="w-full max-w-md rounded-xl border border-[var(--border)] overflow-hidden" />
    </div>
  );
}
