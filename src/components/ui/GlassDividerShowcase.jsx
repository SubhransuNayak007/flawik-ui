import React from 'react';
import GlassDivider from './GlassDivider';

export default function GlassDividerShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <div className="flex w-full max-w-[380px] flex-col gap-5 rounded-[26px] border border-[var(--border)] bg-[var(--surface)] p-6">
        <p className="text-[13.5px] text-[var(--text-primary)]">Morning sunbeam shift</p>
        <GlassDivider label="Afternoon" />
        <p className="text-[13.5px] text-[var(--text-primary)]">Living room rug nap</p>
        <GlassDivider />
        <p className="text-[13.5px] text-[var(--text-secondary)]">Evening treat check</p>
      </div>
    </div>
  );
}
