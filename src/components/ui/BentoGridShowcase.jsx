import React from 'react';
import { Bell, BookOpen, Cat, Sparkles } from 'lucide-react';
import BentoGrid from './BentoGrid';

const ITEMS = [
  { title: 'Sunbeam map', body: 'Best window seats by hour.', icon: Cat, wide: true },
  { title: 'Quiet notes', body: 'Library tips.', icon: BookOpen },
  { title: 'Chime', body: 'Treat alerts.', icon: Bell },
  { title: 'Motion', body: 'Calm spring physics tuned for reading.', icon: Sparkles, wide: true },
];

export default function BentoGridShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <BentoGrid items={ITEMS} />
    </div>
  );
}
