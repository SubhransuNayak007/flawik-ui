import React from 'react';
import MagicKineticText from './MagicKineticText';

export default function MagicKineticTextShowcase() {
  return <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6"><MagicKineticText /><span className="text-[11px] text-[var(--text-secondary)]">Hover to expand tracking</span></div>;
}
