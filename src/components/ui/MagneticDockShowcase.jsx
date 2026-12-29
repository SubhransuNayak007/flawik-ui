import React, { useState } from 'react';
import { BookOpen, Cat, Code2, Home, Search, Sparkles } from 'lucide-react';
import MagneticDock from './MagneticDock';

const ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'cats', label: 'Cats', icon: Cat },
  { id: 'components', label: 'Components', icon: Code2 },
  { id: 'docs', label: 'Docs', icon: BookOpen },
  { id: 'search', label: 'Search', icon: Search },
  { id: 'motion', label: 'Motion', icon: Sparkles },
];

export default function MagneticDockShowcase() {
  const [activeId, setActiveId] = useState('cats');
  const active = ITEMS.find((i) => i.id === activeId);

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-8 px-4">
      <p className="text-[13px] text-[var(--text-secondary)]">
        Active shelf: <span className="font-semibold text-[var(--text-primary)]">{active?.label}</span>
      </p>
      <MagneticDock items={ITEMS} activeId={activeId} onSelect={setActiveId} />
    </div>
  );
}
