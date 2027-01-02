import React from 'react';
import KokonutCartButton from './KokonutCartButton';

export default function KokonutCartButtonShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <KokonutCartButton name="Catnip Bookmark" defaultQuantity={1} max={5} />
    </div>
  );
}
