import React, { useState } from 'react';

const STORY_CARDS = [
  { title: '08:00 AM', caption: 'East window warmed to nap temperature.' },
  { title: '12:30 PM', caption: 'Short patrol around the bookshelf rug.' },
  { title: '04:00 PM', caption: 'Salmon treat inspection passed.' },
];

/**
 * KiboStories — compact segmented story viewer cycling slides cleanly on tap.
 * Adapted from shadcnblocks/kibo (MIT).
 */
export default function KiboStories() {
  const [idx, setIdx] = useState(0);
  const story = STORY_CARDS[idx];

  return (
    <div className="w-[240px] overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-950 p-4 text-white shadow-xl">
      <div className="mb-6 flex gap-1.5">
        {STORY_CARDS.map((s, i) => (
          <button
            key={s.title}
            type="button"
            aria-label={`Story ${i + 1}`}
            onClick={() => setIdx(i)}
            className={`h-1 flex-1 rounded-full ${i <= idx ? 'bg-[#4DA3FF]' : 'bg-neutral-700'}`}
          />
        ))}
      </div>
      <button
        type="button"
        onClick={() => setIdx((i) => (i + 1) % STORY_CARDS.length)}
        className="flex h-36 w-full flex-col items-start justify-end text-left focus-visible:outline-2 focus-visible:outline-[#4DA3FF]"
      >
        <p className="font-mono text-[12px] font-semibold text-[#4DA3FF]">{story.title}</p>
        <p className="mt-1 text-[16px] font-semibold leading-snug">{story.caption}</p>
        <p className="mt-3 text-[11px] text-neutral-400">Tap to advance</p>
      </button>
    </div>
  );
}
