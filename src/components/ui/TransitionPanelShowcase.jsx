import React, { useState } from 'react';
import TransitionPanel from './TransitionPanel';
import GlassButton from './GlassButton';

const PANELS = [
  <div key="1"><h3 className="text-[17px] font-semibold text-[var(--text-primary)]">01. Morning patrol</h3><p className="mt-1.5 text-[13.5px] text-[var(--text-secondary)]">Inspect every window ledge for stray pigeons and warm light.</p></div>,
  <div key="2"><h3 className="text-[17px] font-semibold text-[var(--text-primary)]">02. Noon loaf</h3><p className="mt-1.5 text-[13.5px] text-[var(--text-secondary)]">Tuck all paws cleanly beneath the chest on the reading rug.</p></div>,
  <div key="3"><h3 className="text-[17px] font-semibold text-[var(--text-primary)]">03. Dusk sprint</h3><p className="mt-1.5 text-[13.5px] text-[var(--text-secondary)]">Three unscheduled laps from the bookshelf to the kitchen mat.</p></div>,
];

export default function TransitionPanelShowcase() {
  const [idx, setIdx] = useState(0);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 px-4">
      <TransitionPanel activeIndex={idx} panels={PANELS} className="w-full max-w-[400px]" />
      <div className="flex items-center gap-2">
        <GlassButton size="sm" variant="glass" onClick={() => setIdx((i) => (i - 1 + PANELS.length) % PANELS.length)}>Previous</GlassButton>
        <GlassButton size="sm" variant="accent" onClick={() => setIdx((i) => (i + 1) % PANELS.length)}>Next</GlassButton>
      </div>
    </div>
  );
}
