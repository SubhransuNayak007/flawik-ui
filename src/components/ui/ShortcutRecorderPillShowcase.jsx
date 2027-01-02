import React from 'react';
import ShortcutRecorderPill from './ShortcutRecorderPill';

export default function ShortcutRecorderPillShowcase() {
  return (
    <div className="flex w-full justify-center px-4 py-8">
      <ShortcutRecorderPill initialKeys={['Mod', 'K']} label="Open cat catalog" />
    </div>
  );
}
