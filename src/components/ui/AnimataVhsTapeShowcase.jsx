import React from 'react';
import AnimataVhsTape from './AnimataVhsTape';

export default function AnimataVhsTapeShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <AnimataVhsTape className="h-64 w-64 rounded-2xl border border-[var(--border)] object-cover" />
    </div>
  );
}
