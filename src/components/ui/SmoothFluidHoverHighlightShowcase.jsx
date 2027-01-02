import React, { useRef, useState } from 'react';
import SmoothFluidHoverHighlight from './SmoothFluidHoverHighlight';

const ITEMS = ['Miso (Tabby)', 'Clover (Calico)', 'Biscuit (Tuxedo)', 'Wren (Siamese)'];

export function SmoothFluidHoverHighlightShowcase() {
  const listRef = useRef(null);
  const sessionRef = useRef(0);
  const [rect, setRect] = useState(null);

  const handleEnter = (e) => {
    const parent = listRef.current?.getBoundingClientRect();
    const el = e.currentTarget.getBoundingClientRect();
    if (!parent) return;
    if (!rect) sessionRef.current += 1;
    setRect({
      left: el.left - parent.left,
      top: el.top - parent.top,
      width: el.width,
      height: el.height,
    });
  };

  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <div
        ref={listRef}
        onMouseLeave={() => setRect(null)}
        className="relative w-full max-w-[260px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-2"
      >
        <SmoothFluidHoverHighlight rect={rect} session={sessionRef.current} />
        <ul className="relative z-10 space-y-0.5">
          {ITEMS.map((item) => (
            <li key={item}>
              <button
                type="button"
                onMouseEnter={handleEnter}
                onFocus={handleEnter}
                className="w-full cursor-pointer rounded-lg px-3 py-2 text-left text-sm font-semibold text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
              >
                {item}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default SmoothFluidHoverHighlightShowcase;
