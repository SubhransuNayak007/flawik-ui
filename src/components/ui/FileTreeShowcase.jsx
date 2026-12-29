import React from 'react';
import FileTree from './FileTree';

const NODES = [
  {
    name: 'cats',
    defaultOpen: true,
    children: [
      { name: 'Miso.md' },
      { name: 'Nori.md' },
      {
        name: 'naps',
        defaultOpen: true,
        children: [{ name: 'windowsill.json' }, { name: 'rug.json' }],
      },
    ],
  },
  { name: 'README.md' },
];

export default function FileTreeShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <FileTree nodes={NODES} />
    </div>
  );
}
