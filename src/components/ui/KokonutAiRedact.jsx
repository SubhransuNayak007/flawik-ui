import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

const SEGMENTS = [
  { text: 'Owner: ' },
  { text: 'Miso Tabby', secret: true },
  { text: ' · Shelf key: ' },
  { text: 'FLW-204-SUN', secret: true },
  { text: ' · Bench open until 18:00.' },
];

/**
 * KokonutAiRedact — interactive privacy redaction card allowing readers
 * to mask or reveal sensitive segments globally or individually.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiRedact({ className = '' }) {
  const [hidden, setHidden] = useState(true);

  return (
    <div className={`w-full max-w-[340px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}>
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[12px] font-semibold text-[var(--text-secondary)]">
          {hidden ? 'Sensitive tokens masked' : 'All tokens visible'}
        </span>
        <button
          type="button"
          onClick={() => setHidden((v) => !v)}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[var(--sunken)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-primary)] hover:bg-[var(--border)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          {hidden ? <Eye className="h-3 w-3" aria-hidden="true" /> : <EyeOff className="h-3 w-3" aria-hidden="true" />}
          {hidden ? 'Reveal' : 'Redact'}
        </button>
      </div>

      <p className="text-[13px] leading-relaxed text-[var(--text-primary)]">
        {SEGMENTS.map((seg, i) =>
          seg.secret ? (
            <span
              key={i}
              className={`rounded-md px-1.5 py-0.5 font-semibold transition-colors ${
                hidden
                  ? 'select-none bg-[var(--text-primary)] text-transparent'
                  : 'bg-[var(--sunken)] text-[var(--component-accent,#007aff)]'
              }`}
            >
              {seg.text}
            </span>
          ) : (
            <React.Fragment key={i}>{seg.text}</React.Fragment>
          ),
        )}
      </p>
    </div>
  );
}
