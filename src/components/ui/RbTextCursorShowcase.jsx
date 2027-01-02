import React, { useState } from 'react';
import RbTextCursor from './RbTextCursor';

export default function RbTextCursorShowcase() {
  const [word, setWord] = useState('MEOW');

  return (
    <div className="flex w-full max-w-[520px] flex-col items-center gap-4 px-4">
      <RbTextCursor text={word} />
      <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
        {['MEOW', 'PURR', 'FLAWIK'].map((w) => (
          <button
            key={w}
            type="button"
            onClick={() => setWord(w)}
            className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
              word === w
                ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {w}
          </button>
        ))}
      </div>
    </div>
  );
}
