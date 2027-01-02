import React from 'react';
import { BookOpen, Cat, Folder, Search } from 'lucide-react';
import SmoothFlowHint from './SmoothFlowHint';

const ITEMS = [
  { id: 'cats', label: 'Cat Archive', shortcut: '1', icon: <Cat /> },
  { id: 'library', label: 'Library', shortcut: '2', icon: <BookOpen /> },
  { id: 'folders', label: 'Shelves', shortcut: '3', icon: <Folder /> },
  { id: 'search', label: 'Search', shortcut: 'K', icon: <Search /> },
];

export function SmoothFlowHintShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <SmoothFlowHint defaultSelected="cats" items={ITEMS} />
    </div>
  );
}

export default SmoothFlowHintShowcase;
