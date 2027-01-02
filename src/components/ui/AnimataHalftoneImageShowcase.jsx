import React from 'react';
import AnimataHalftoneImage from './AnimataHalftoneImage';

export default function AnimataHalftoneImageShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <AnimataHalftoneImage className="h-64 w-64 rounded-2xl border border-[var(--border)] object-cover" />
    </div>
  );
}
