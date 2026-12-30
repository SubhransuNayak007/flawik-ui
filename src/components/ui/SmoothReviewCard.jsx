import React from 'react';
import { Star } from 'lucide-react';

/**
 * SmoothReviewCard — restrained monochrome testimonial card without fabricated metrics.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothReviewCard() {
  return (
    <div className="w-full max-w-[320px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
      <div className="flex gap-0.5 text-[var(--component-accent)]" aria-label="5 out of 5">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
        ))}
      </div>
      <p className="mt-3 text-[13px] leading-relaxed text-[var(--text-primary)]">
        Sunniest corner of the house. Consistently approves afternoon naps and clean typography.
      </p>
      <p className="mt-3 text-[12px] font-semibold text-[var(--text-secondary)]">Miso, Windowsill Reviewer</p>
    </div>
  );
}
