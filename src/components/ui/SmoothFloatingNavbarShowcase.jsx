import React from 'react';
import { BookOpen, Cat, Sparkles } from 'lucide-react';
import SmoothFloatingNavbar from './SmoothFloatingNavbar';

const ITEMS = [
  { id: 'cats', label: 'Cats', icon: <Cat className="size-3.5" /> },
  { id: 'library', label: 'Library', icon: <BookOpen className="size-3.5" /> },
  { id: 'tokens', label: 'Tokens', icon: <Sparkles className="size-3.5" /> },
];

export function SmoothFloatingNavbarShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <SmoothFloatingNavbar
        items={ITEMS}
        hideOnScroll={false}
        actions={
          <button
            type="button"
            className="cursor-pointer rounded-full bg-[var(--component-accent-fill,#0071eb)] px-3 py-1.5 text-xs font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
          >
            Browse
          </button>
        }
      />
    </div>
  );
}

export default SmoothFloatingNavbarShowcase;
