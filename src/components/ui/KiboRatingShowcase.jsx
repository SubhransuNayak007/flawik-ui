import React from 'react';
import KiboRating from './KiboRating';

export default function KiboRatingShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <KiboRating initial={4} />
    </div>
  );
}
