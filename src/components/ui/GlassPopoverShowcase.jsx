import React, { useState } from 'react';
import { Bell, Copy, Heart, Sparkles } from 'lucide-react';
import GlassPopover from './GlassPopover';

const ITEMS = [
  { id: 'save', label: 'Save to shelf', icon: Heart },
  { id: 'copy', label: 'Copy cat note', icon: Copy },
  { id: 'remind', label: 'Remind at noon', icon: Bell },
  { id: 'polish', label: 'Brush coat', icon: Sparkles },
];

export default function GlassPopoverShowcase() {
  const [picked, setPicked] = useState('None yet');
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 px-4">
      <GlassPopover triggerLabel="Cat actions" items={ITEMS} onSelect={(id) => setPicked(id)} />
      <p className="text-[12.5px] text-[var(--text-subtle)]">
        Last action: <span className="font-semibold text-[var(--text-primary)]">{picked}</span>
      </p>
    </div>
  );
}
