import React, { useRef, useState } from 'react';
import AcFloatingNavbar from './AcFloatingNavbar';

const NAV_ITEMS = [
  { label: 'Library', href: '#library' },
  { label: 'Mochi', href: '#mochi' },
  { label: 'Tokens', href: '#tokens' },
];

export default function AcFloatingNavbarShowcase() {
  const scrollRef = useRef(null);
  const [clicks, setClicks] = useState(0);

  return (
    <div className="w-full p-4">
      <div
        ref={scrollRef}
        className="relative h-64 w-full overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4"
      >
        <div className="sticky top-2 z-20 flex justify-center">
          <AcFloatingNavbar
            navItems={NAV_ITEMS}
            actionLabel={clicks > 0 ? `Saved (${clicks})` : 'Save Cat'}
            onAction={() => setClicks((c) => c + 1)}
            scrollContainerRef={scrollRef}
          />
        </div>

        <div className="mt-8 space-y-3 pb-16">
          {[
            'Scroll down inside this box to hide the floating pill navbar.',
            'Scroll back up even slightly and the pill glides back into view.',
            'Biscuit prefers clean monochrome bars with a single blue primary action.',
            'Oliver audited the keyboard focus ring on every link inside the pill.',
            'Luna verified that reduced motion disables vertical slide translation.',
          ].map((line, i) => (
            <div
              key={i}
              className="rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-3 text-xs text-[var(--text-secondary)]"
            >
              {line}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
