import React from 'react';
import HyperText from './HyperText';

export default function HyperTextShowcase() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6">
      <HyperText text="WHISKER LAB" className="text-[34px] tracking-tight text-[var(--text-primary)] sm:text-[40px]" />
      <p className="text-[12px] text-[var(--text-secondary)]">Hover or click to decrypt</p>
    </div>
  );
}
