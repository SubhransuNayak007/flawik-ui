import React, { useState } from 'react';
import RbDecryptedText from './RbDecryptedText';

export default function RbDecryptedTextShowcase() {
  const [phrase, setPhrase] = useState('INDEX: FELINE-042');

  return (
    <div className="flex w-full max-w-[520px] flex-col items-center gap-5 px-4">
      <div className="flex min-h-[128px] w-full items-center justify-center rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 py-8">
        <RbDecryptedText text={phrase} className="text-[20px]" />
      </div>
      <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
        {['INDEX: FELINE-042', 'SHELF: SUNBEAM-09'].map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setPhrase(p)}
            className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
              phrase === p
                ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {p}
          </button>
        ))}
      </div>
    </div>
  );
}
