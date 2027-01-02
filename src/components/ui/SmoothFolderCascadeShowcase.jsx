import React from 'react';
import SmoothFolderCascade from './SmoothFolderCascade';

const FOLDER = {
  name: 'Library',
  children: [
    {
      name: 'Cats',
      children: [{ name: 'Miso' }, { name: 'Clover' }],
    },
    { name: 'Archive' },
  ],
};

export function SmoothFolderCascadeShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <SmoothFolderCascade file="miso-notes.md" folder={FOLDER} />
    </div>
  );
}

export default SmoothFolderCascadeShowcase;
