import React from 'react';
import SmoothExpandableNavbar from './SmoothExpandableNavbar';

const ITEMS = [
  {
    id: 'catalog',
    label: 'Catalog',
    panel: (
      <div className="grid grid-cols-2 gap-2 text-xs">
        <button
          type="button"
          className="cursor-pointer rounded-lg bg-[var(--sunken)] p-2.5 text-left hover:bg-[var(--elevated)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          <p className="font-semibold text-[var(--text-primary)]">Cat Cards</p>
          <p className="text-[var(--text-secondary)]">Interactive shelf previews</p>
        </button>
        <button
          type="button"
          className="cursor-pointer rounded-lg bg-[var(--sunken)] p-2.5 text-left hover:bg-[var(--elevated)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          <p className="font-semibold text-[var(--text-primary)]">Motion Primitives</p>
          <p className="text-[var(--text-secondary)]">Spring-driven controls</p>
        </button>
      </div>
    ),
  },
  {
    id: 'library',
    label: 'Library',
    panel: (
      <p className="p-1 text-xs text-[var(--text-secondary)]">
        Every Flawik component ships with zero external theme lock-in and full keyboard support.
      </p>
    ),
  },
  {
    id: 'cats',
    label: 'Cats',
    panel: (
      <p className="p-1 text-xs text-[var(--text-secondary)]">
        Miso, Biscuit, and Clover approve of predictable focus rings and calm monochrome chrome.
      </p>
    ),
  },
];

export function SmoothExpandableNavbarShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <SmoothExpandableNavbar items={ITEMS} width={440} />
    </div>
  );
}

export default SmoothExpandableNavbarShowcase;
