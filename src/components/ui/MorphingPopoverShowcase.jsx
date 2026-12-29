import React, { useState } from 'react';
import MorphingPopover from './MorphingPopover';

export default function MorphingPopoverShowcase() {
  const [saved, setSaved] = useState('No notes saved yet');
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-6">
      <MorphingPopover triggerLabel="Add cat note" onSubmit={(msg) => setSaved(msg)} />
      <p className="max-w-[260px] truncate text-[12px] text-[var(--text-secondary)]">{saved}</p>
    </div>
  );
}
