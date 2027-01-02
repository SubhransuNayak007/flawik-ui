import React from 'react';
import AnimataZigzag from './AnimataZigzag';

export default function AnimataZigzagShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <AnimataZigzag className="w-full max-w-md rounded-xl border border-[var(--border)] overflow-hidden" />
    </div>
  );
}
