import React from 'react';
import TagPicker from './TagPicker';

const TAGS = ['Tabby', 'Purrs loud', 'Window watcher', 'Box enthusiast', 'Calm', 'Night runner'];

export default function TagPickerShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <TagPicker available={TAGS} />
    </div>
  );
}
