import React, { useState } from 'react';
import { Star } from 'lucide-react';

/**
 * KiboRating — interactive accessible star rating control highlighting picks in blue.
 * Adapted from shadcnblocks/kibo (MIT).
 */
export default function KiboRating({ initial = 4 }) {
  const [rating, setRating] = useState(initial);
  const [hover, setHover] = useState(0);
  const shown = hover || rating;

  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className="flex items-center gap-1" onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            aria-label={`Rate ${n} stars`}
            aria-pressed={rating === n}
            onMouseEnter={() => setHover(n)}
            onClick={() => setRating(n)}
            className="rounded-lg p-1 transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
          >
            <Star
              className={`h-6 w-6 ${
                n <= shown ? 'fill-[var(--component-accent)] text-[var(--component-accent)]' : 'text-[var(--border-strong)]'
              }`}
              aria-hidden="true"
            />
          </button>
        ))}
      </div>
      <span className="text-[12px] font-semibold tabular-nums text-[var(--text-secondary)]">{rating} / 5 comfort</span>
    </div>
  );
}
