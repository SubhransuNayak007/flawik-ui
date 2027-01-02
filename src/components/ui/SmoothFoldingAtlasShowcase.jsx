import React from 'react';
import SmoothFoldingAtlas from './SmoothFoldingAtlas';

export function SmoothFoldingAtlasShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <SmoothFoldingAtlas aria-label="Unfold cat atlas" src="/images/cats/moon-cat.jpg" />
    </div>
  );
}

export default SmoothFoldingAtlasShowcase;
