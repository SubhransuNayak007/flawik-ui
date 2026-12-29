import React from 'react';
import SortableList from './SortableList';

const ITEMS = [
  { id: '1', label: 'Refill salmon bowl' },
  { id: '2', label: 'Open sunny blinds' },
  { id: '3', label: 'Swap feather wand' },
  { id: '4', label: 'Log afternoon nap' },
];

export default function SortableListShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <SortableList initialItems={ITEMS} />
    </div>
  );
}
