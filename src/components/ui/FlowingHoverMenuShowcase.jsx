import React, { useState } from 'react';
import FlowingHoverMenu from './FlowingHoverMenu';

export default function FlowingHoverMenuShowcase() {
  const [picked, setPicked] = useState('Typography');

  return (
    <div className="flex w-full flex-col items-center gap-3 px-4 py-4">
      <FlowingHoverMenu onSelect={(item) => setPicked(item.label)} />
      <p className="text-[12px] text-[var(--text-secondary)]">
        Active shelf: <span className="font-semibold text-[var(--text-primary)]">{picked}</span>
      </p>
    </div>
  );
}
