import React, { useRef } from 'react';
import AcTracingBeam from './AcTracingBeam';

const NOTES = [
  {
    title: '01 · Monochrome Surfaces',
    body: 'Mochi sleeps only on surfaces derived from --surface and --elevated tokens.',
  },
  {
    title: '02 · Single Blue Focus',
    body: 'Keyboard focus rings and the tracing beam share --component-accent for instant clarity.',
  },
  {
    title: '03 · Calm Motion',
    body: 'Scroll progress maps cleanly onto transform: scaleY without triggering layout.',
  },
  {
    title: '04 · SF Pro Hierarchy',
    body: 'Headings use SF Pro Semibold while notes remain in SF Pro Regular.',
  },
];

export default function AcTracingBeamShowcase() {
  const scrollRef = useRef(null);

  return (
    <div className="w-full p-4">
      <div
        ref={scrollRef}
        className="h-60 w-full overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
      >
        <AcTracingBeam scrollContainerRef={scrollRef}>
          <div className="space-y-4 pb-8">
            {NOTES.map((note) => (
              <section
                key={note.title}
                className="rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-3.5"
              >
                <h4 className="text-xs font-semibold text-[var(--text-primary)]">
                  {note.title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {note.body}
                </p>
              </section>
            ))}
          </div>
        </AcTracingBeam>
      </div>
    </div>
  );
}
