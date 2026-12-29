import React from 'react';
import InfiniteMarquee from './InfiniteMarquee';

const ROW_ONE = [
  { name: 'Mochi', note: 'Sleeps beside the keyboard.' },
  { name: 'Biscuit', note: 'Audits every pull request.' },
  { name: 'Luna', note: 'Prefers the sunny rug.' },
  { name: 'Pebble', note: 'Chases one stray pixel.' },
];

const ROW_TWO = [
  { name: 'Miso', note: 'Reviews motion curves.' },
  { name: 'Olive', note: 'Naps during builds.' },
  { name: 'Tofu', note: 'Tests dark mode at 3am.' },
  { name: 'Clover', note: 'Guards the salmon jar.' },
];

function NoteCard({ name, note }) {
  return (
    <figure className="w-52 shrink-0 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 shadow-[0_6px_18px_-14px_rgba(0,0,0,0.2)]">
      <figcaption className="text-[13px] font-semibold text-[var(--text-primary)]">{name}</figcaption>
      <p className="mt-1 text-[12px] text-[var(--text-secondary)]">{note}</p>
    </figure>
  );
}

export default function InfiniteMarqueeShowcase() {
  return (
    <div className="flex w-full max-w-[580px] flex-col gap-3 overflow-hidden py-4">
      <InfiniteMarquee duration={22}>
        {ROW_ONE.map((item) => (
          <NoteCard key={item.name} {...item} />
        ))}
      </InfiniteMarquee>
      <InfiniteMarquee duration={26} reverse>
        {ROW_TWO.map((item) => (
          <NoteCard key={item.name} {...item} />
        ))}
      </InfiniteMarquee>
      <p className="mt-1 text-center text-[12px] text-[var(--text-subtle)]">
        Hover either row to pause
      </p>
    </div>
  );
}
