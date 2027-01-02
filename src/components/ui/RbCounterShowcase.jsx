import { useState } from 'react';
import RbCounter from './RbCounter';

export default function RbCounterShowcase() {
  const [count, setCount] = useState(142);

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center gap-6 overflow-hidden p-6">
      <RbCounter value={count} fontSize={72} textColor="var(--text-primary)" />
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setCount((c) => Math.max(0, c - 17))}
          className="cursor-pointer rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-1.5 text-[13px] font-semibold text-[var(--text-primary)] hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
        >
          -17
        </button>
        <button
          type="button"
          onClick={() => setCount((c) => c + 1)}
          className="cursor-pointer rounded-xl bg-[var(--component-accent-fill,#0071EB)] px-4 py-1.5 text-[13px] font-semibold text-white hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
        >
          +1 nap
        </button>
        <button
          type="button"
          onClick={() => setCount((c) => c + 48)}
          className="cursor-pointer rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-1.5 text-[13px] font-semibold text-[var(--text-primary)] hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
        >
          +48
        </button>
      </div>
    </div>
  );
}
