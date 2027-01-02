import React from 'react';
import AnimataGlassImage from './AnimataGlassImage';

export default function AnimataGlassImageShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <AnimataGlassImage className="h-64 w-64 rounded-2xl border border-[var(--border)] object-cover" />
    </div>
  );
}
