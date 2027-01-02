import React from 'react';
import KokonutCommandButton from './KokonutCommandButton';

export default function KokonutCommandButtonShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <KokonutCommandButton shortcut="mod+k">Find cat breeds</KokonutCommandButton>
    </div>
  );
}
