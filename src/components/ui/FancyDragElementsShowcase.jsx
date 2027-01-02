import React from 'react';
import FancyDragElements from './FancyDragElements';

const NOTES = [
  { title: 'Moon Cat', note: 'Sleeps by the radiator', pos: 'top-6 left-8 rotate-[-4deg]' },
  { title: 'Miso', note: 'Chases paperclips', pos: 'top-12 right-10 rotate-[3deg]' },
  { title: 'Studio Vase', note: 'Do not knock off shelf', pos: 'bottom-8 left-24 rotate-[-2deg]' },
];

export default function FancyDragElementsShowcase() {
  return (
    <div className="flex w-full max-w-[500px] flex-col items-center px-4">
      <div className="relative h-[250px] w-full overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)]">
        <FancyDragElements>
          {NOTES.map((item, i) => (
            <div
              key={item.title}
              className={`w-[168px] select-none rounded-2xl border p-3.5 shadow-sm ${item.pos} ${
                i === 0
                  ? 'border-[var(--component-accent,#007aff)] bg-[var(--elevated)]'
                  : 'border-[var(--border)] bg-[var(--surface)]'
              }`}
            >
              <p className="text-[13px] font-semibold text-[var(--text-primary)]">{item.title}</p>
              <p className="mt-1 text-[12px] text-[var(--text-secondary)]">{item.note}</p>
            </div>
          ))}
        </FancyDragElements>
        <p className="pointer-events-none absolute right-4 bottom-3 text-[11px] text-[var(--text-subtle)]">
          Drag cards to reorder stack
        </p>
      </div>
    </div>
  );
}
