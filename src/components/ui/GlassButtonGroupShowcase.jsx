import React, { useState } from 'react';
import { Copy, Download, Heart, Share2 } from 'lucide-react';
import GlassButtonGroup from './GlassButtonGroup';

const ITEMS = [
  { id: 'save', label: 'Save', icon: Heart },
  { id: 'copy', label: 'Copy', icon: Copy },
  { id: 'export', label: 'Export', icon: Download },
  { id: 'share', label: 'Share', icon: Share2 },
];

export default function GlassButtonGroupShowcase() {
  const [active, setActive] = useState('save');
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 px-4">
      <GlassButtonGroup items={ITEMS} activeId={active} onSelect={setActive} />
      <p className="text-[12.5px] text-[var(--text-subtle)]">
        Selected action: <span className="font-semibold text-[var(--text-primary)]">{active}</span>
      </p>
    </div>
  );
}
