import React from 'react';
import { Home, Library, Search, ShoppingBag } from 'lucide-react';
import { GlassBadge } from '../index';

const items = [
  { label: 'Home', icon: Home, active: true },
  { label: 'Search', icon: Search },
  { label: 'Library', icon: Library },
  { label: 'Store', icon: ShoppingBag, badge: 'New' },
];

export function GlassBadgeDockDemo() {
  return (
    <nav aria-label="Dock" className="flex items-center gap-1.5 rounded-full bg-white p-2 shadow-sm dark:bg-neutral-800">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <button
            key={item.label}
            type="button"
            aria-label={item.label}
            className={`relative flex size-14 cursor-pointer items-center justify-center rounded-full ${
              item.active ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900' : 'text-neutral-500 dark:text-neutral-400'
            }`}
          >
            <Icon className="size-6" aria-hidden="true" />
            {item.badge && (
              <GlassBadge className="absolute -top-3 left-8 bg-orange-500" dotColor="#fff7ed">
                {item.badge}
              </GlassBadge>
            )}
          </button>
        );
      })}
    </nav>
  );
}
