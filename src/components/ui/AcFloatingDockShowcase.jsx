import React from 'react';
import { BookOpen, Cat, Compass, Layers, Search, Sparkles } from 'lucide-react';
import AcFloatingDock from './AcFloatingDock';

const DOCK_ITEMS = [
  { title: 'Mochi Home', icon: Cat, href: '#mochi' },
  { title: 'Components', icon: Layers, href: '#components' },
  { title: 'Search', icon: Search, href: '#search' },
  { title: 'Docs', icon: BookOpen, href: '#docs' },
  { title: 'Explore', icon: Compass, href: '#explore' },
  { title: 'Tokens', icon: Sparkles, href: '#tokens' },
];

export default function AcFloatingDockShowcase() {
  return (
    <div className="flex min-h-[220px] w-full items-end justify-center p-6 pb-8">
      <AcFloatingDock items={DOCK_ITEMS} />
    </div>
  );
}
