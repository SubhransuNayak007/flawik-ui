import React, { useState } from 'react';

const FAQS = [
  { id: '1', q: 'Are all components monochrome?', a: 'Yes — pure neutral greyscale paired with one blue accent for active focus and primary actions.' },
  { id: '2', q: 'Does it work with dark mode?', a: 'Every token reads from CSS variables swapping smoothly between light and dark themes.' },
  { id: '3', q: 'Do I own the source code?', a: 'Yes — every component is self-contained React code you can edit directly.' },
];

/**
 * SpotlightFaq — minimal editorial FAQ highlighting the open item with a left blue bar.
 * Adapted from serafimcloud/21st (MIT).
 */
export default function SpotlightFaq() {
  const [openId, setOpenId] = useState('1');
  return (
    <div className="w-full max-w-[360px] space-y-2">
      {FAQS.map((f) => {
        const open = openId === f.id;
        return (
          <button
            key={f.id}
            type="button"
            aria-expanded={open}
            onClick={() => setOpenId(open ? '' : f.id)}
            className={`w-full rounded-xl border-l-[3px] border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent)] ${
              open ? 'border-l-[var(--component-accent)]' : 'border-l-transparent hover:bg-[var(--sunken)]'
            }`}
          >
            <p className="text-[13px] font-semibold text-[var(--text-primary)]">{f.q}</p>
            {open && <p className="mt-1.5 text-[12px] leading-relaxed text-[var(--text-secondary)]">{f.a}</p>}
          </button>
        );
      })}
    </div>
  );
}
