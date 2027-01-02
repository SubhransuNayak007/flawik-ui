import React, { useState } from 'react';
import { Cat } from 'lucide-react';
import SmoothEmpty from './SmoothEmpty';

export function SmoothEmptyShowcase() {
  const [cleared, setCleared] = useState(false);

  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <div className="w-full max-w-[380px] rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
        <SmoothEmpty
          icon={<Cat />}
          title={cleared ? 'Shelf reset for new cats' : 'No cats in this drawer'}
          description="Add a cat card or adjust your filter to browse the Flawik catalog."
          action={
            <button
              type="button"
              onClick={() => setCleared((c) => !c)}
              className="cursor-pointer rounded-full bg-[var(--component-accent-fill,#0071eb)] px-4 py-2 text-xs font-semibold text-white transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
            >
              {cleared ? 'Restore default' : 'Reset shelf'}
            </button>
          }
        />
      </div>
    </div>
  );
}

export default SmoothEmptyShowcase;
