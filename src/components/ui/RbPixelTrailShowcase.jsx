import React from 'react';
import RbPixelTrail from './RbPixelTrail';

export default function RbPixelTrailShowcase() {
  return (
    <div className="flex w-full max-w-[520px] flex-col items-center gap-3 px-4">
      <RbPixelTrail pixelSize={20} />
    </div>
  );
}
