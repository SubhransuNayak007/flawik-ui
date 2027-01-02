import React from 'react';
import AnimataScatterImage from './AnimataScatterImage';

export default function AnimataScatterImageShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <AnimataScatterImage className="h-64 w-64 rounded-2xl border border-[var(--border)] object-cover" />
    </div>
  );
}
