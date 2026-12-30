import React from 'react';
import { Heart, Library, Music, User } from 'lucide-react';
import { GlassTabBar, GlassTabBarPanel } from '../glass-tab-bar';
import { LiquidGlassGridBackdrop } from '../../ui/LiquidGlassGridBackdrop';

const items = [
  { value: 'music', label: 'Music', icon: <Music className="size-5" aria-hidden="true" /> },
  { value: 'library', label: 'Library', icon: <Library className="size-5" aria-hidden="true" /> },
  { value: 'saved', label: 'Saved', icon: <Heart className="size-5" aria-hidden="true" /> },
  { value: 'profile', label: 'Profile', icon: <User className="size-5" aria-hidden="true" /> },
];

export function GlassTabBarDemo() {
  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl items-center justify-center">
      <LiquidGlassGridBackdrop />
      <GlassTabBar items={items} aria-label="Music library">
        {items.map((item) => (
          <GlassTabBarPanel key={item.value} value={item.value} className="sr-only">
            {item.label}
          </GlassTabBarPanel>
        ))}
      </GlassTabBar>
    </div>
  );
}
