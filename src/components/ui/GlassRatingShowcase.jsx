import React, { useState } from 'react';
import GlassRating from './GlassRating';

export default function GlassRatingShowcase() {
  const [rating, setRating] = useState(4);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-4">
      <GlassRating value={rating} onChange={setRating} />
      <p className="text-[12.5px] text-[var(--text-subtle)]">
        Box quality: <span className="font-semibold text-[var(--text-primary)]">{rating} / 5 stars</span>
      </p>
    </div>
  );
}
