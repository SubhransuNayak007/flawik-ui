import React, { useState } from 'react';
import { BookOpen, Cat, Heart, Search } from 'lucide-react';
import GlassTabBar from './GlassTabBar';

const ITEMS = [
  { id: 'feed', label: 'Feed', icon: Cat },
  { id: 'search', label: 'Search', icon: Search },
  { id: 'saved', label: 'Saved', icon: Heart },
  { id: 'library', label: 'Library', icon: BookOpen },
];

export default function GlassTabBarShowcase() {
  const [active, setActive] = useState('feed');
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <GlassTabBar items={ITEMS} activeId={active} onChange={setActive} />
    </div>
  );
}
