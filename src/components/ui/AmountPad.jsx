import React, { useState } from 'react';
import { Delete } from 'lucide-react';

/**
 * AmountPad — crisp monochrome numeric keypad with tabular readout and backspace.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function AmountPad({ unit = 'treats' }) {
  const [val, setVal] = useState('4');

  const press = (key) => {
    if (key === 'del') {
      setVal((v) => (v.length <= 1 ? '0' : v.slice(0, -1)));
      return;
    }
    setVal((v) => (v === '0' ? key : v.length < 4 ? v + key : v));
  };

  return (
    <div className="w-[228px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm">
      <div className="mb-3 rounded-xl bg-[var(--sunken)] px-3 py-2 text-right">
        <span className="text-[28px] font-semibold tabular-nums text-[var(--text-primary)]">{val}</span>
        <span className="ml-1.5 text-[12px] text-[var(--text-secondary)]">{unit}</span>
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', 'del'].map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => press(key)}
            aria-label={key === 'del' ? 'Delete digit' : `Enter ${key}`}
            className={`flex h-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--sunken)] text-[14px] font-semibold text-[var(--text-primary)] active:scale-95 focus-visible:outline-2 focus-visible:outline-[var(--component-accent)] ${
              key === '0' ? 'col-span-2' : ''
            }`}
          >
            {key === 'del' ? <Delete className="h-4 w-4" aria-hidden="true" /> : key}
          </button>
        ))}
      </div>
    </div>
  );
}
