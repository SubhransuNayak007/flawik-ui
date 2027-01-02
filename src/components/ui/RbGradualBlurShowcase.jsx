import React from 'react';
import RbGradualBlur from './RbGradualBlur';

const CAT_NOTES = [
  { title: 'Miso', detail: 'Sleeps beside the mechanical keyboard every morning.' },
  { title: 'Biscuit', detail: 'Chases the pointer across the component library stage.' },
  { title: 'Pepper', detail: 'Sits directly on top of freshly printed layout tokens.' },
  { title: 'Clover', detail: 'Inspects every border hairline with calm precision.' },
  { title: 'Nori', detail: 'Prefers monochrome cards and one careful blue accent.' },
  { title: 'Toast', detail: 'Purrs quietly whenever reduced motion is respected.' },
];

export default function RbGradualBlurShowcase() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <div className="relative h-64 w-full max-w-[420px] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
        <div className="h-full space-y-2.5 overflow-y-auto p-4 pb-20">
          {CAT_NOTES.map((note) => (
            <div key={note.title} className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5">
              <div className="text-xs font-semibold text-[var(--text-primary)]">{note.title}</div>
              <div className="mt-0.5 text-xs text-[var(--text-secondary)]">{note.detail}</div>
            </div>
          ))}
        </div>
        <RbGradualBlur position="bottom" height="5.5rem" strength={1.6} layers={8} curve="bezier" tint="var(--surface)" autoHide />
      </div>
    </div>
  );
}
