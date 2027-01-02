import React from 'react';
import KokonutExtrudedText from './KokonutExtrudedText';

export default function KokonutExtrudedTextShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <KokonutExtrudedText text="MEOW" depth={10} />
    </div>
  );
}
