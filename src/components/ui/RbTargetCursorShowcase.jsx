import React from 'react';
import RbTargetCursor from './RbTargetCursor';

export default function RbTargetCursorShowcase() {
  return (
    <div className="flex w-full max-w-[520px] flex-col items-center gap-3 px-4">
      <RbTargetCursor />
      <p className="text-[12px] text-[var(--text-secondary)]">
        Hover or tab through the cat names to snap the target reticle.
      </p>
    </div>
  );
}
