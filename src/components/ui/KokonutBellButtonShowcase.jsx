import React from 'react';
import KokonutBellButton from './KokonutBellButton';

export default function KokonutBellButtonShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <KokonutBellButton label="Cat alerts" subscribedLabel="Watching" count={428} />
    </div>
  );
}
