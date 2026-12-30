import React, { useState } from 'react';
import { Check } from 'lucide-react';

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * TwentyFirstPricingCard — minimal studio tier card toggling between Monthly
 * and Yearly billing with live tabular total.
 * Inspired by serafimcloud/21st (MIT).
 */
export default function TwentyFirstPricingCard({ className = '' }) {
  const [yearly, setYearly] = useState(true);
  const price = yearly ? 16 : 20;

  return (
    <div className={`w-full max-w-[320px] rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)] p-5 shadow-xl ${className}`}>
      <div className="flex items-center justify-between">
        <span className="text-[14px] font-semibold text-[var(--text-primary)]">Studio Pass</span>
        <button
          type="button"
          onClick={() => setYearly((y) => !y)}
          className={`rounded-full bg-[var(--sunken)] px-2.5 py-1 font-mono text-[10px] font-semibold text-[var(--component-accent)] ${FOCUS}`}
        >
          {yearly ? 'Yearly (-20%)' : 'Monthly'}
        </button>
      </div>

      <div className="mt-3 flex items-baseline gap-1">
        <span className="text-[36px] font-semibold leading-none tracking-[-0.04em] tabular-nums text-[var(--text-primary)]">
          ${price}
        </span>
        <span className="text-[12px] text-[var(--text-subtle)]">/month</span>
      </div>

      <ul className="mt-4 space-y-2 text-[12px] text-[var(--text-secondary)]">
        {['518 live React components', 'Animated SVG icon sets', 'Token recipes and CSS vars'].map((p) => (
          <li key={p} className="flex items-center gap-2">
            <Check className="h-3.5 w-3.5 text-[var(--component-accent)]" />
            {p}
          </li>
        ))}
      </ul>

      <button
        type="button"
        className={`mt-5 w-full rounded-2xl bg-[var(--component-accent-fill)] py-2.5 text-[13px] font-semibold text-white transition-transform active:scale-95 ${FOCUS}`}
      >
        Start studio pass
      </button>
    </div>
  );
}
