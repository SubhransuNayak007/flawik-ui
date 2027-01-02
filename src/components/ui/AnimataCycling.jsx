import React, { useState } from 'react';
import { BikeIcon, HeartIcon } from 'lucide-react';

const cn = (...c) => c.filter(Boolean).join(' ');

function CardStack() {
  const [swapped, setSwapped] = useState(false);
  const layers = [
    'bg-[var(--text-primary)]/10',
    'bg-[var(--text-primary)]/15',
    'bg-[var(--text-primary)]/20',
    'bg-[var(--text-primary)]/25',
  ];

  const goal = 15;
  const progress = 30;

  return (
    <div className="relative mt-3 w-full flex-1 place-content-end self-center">
      {layers.map((card, index) => (
        <div
          key={index}
          className={cn('mx-auto mb-[1px] h-[5px] rounded-sm', card)}
          style={{ width: `calc(100% - ${(layers.length - index) * 14}px)` }}
        />
      ))}
      <button
        type="button"
        onClick={() => setSwapped((s) => !s)}
        className="w-full cursor-pointer rounded-2xl bg-[var(--component-accent-fill)] px-3 py-2 text-left text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <div className="mb-2 flex items-center justify-between text-[13px] font-semibold leading-none">
          <span>Goal</span>
          <span className="tabular-nums text-white/90">
            {swapped ? `${(goal * progress) / 100}km` : `${goal}km`}
          </span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-black/25">
          <div
            className="h-full w-full origin-left rounded-full bg-white"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>
      </button>
    </div>
  );
}

/**
 * AnimataCycling — activity summary widget with stacked goal card, progress bar, and heart-rate footer.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataCycling({ className = '', title = 'Cycling' }) {
  return (
    <div
      className={cn(
        'group/cycling flex size-52 flex-col rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 text-[var(--text-primary)] shadow-md',
        className,
      )}
    >
      <div className="flex shrink-0 items-center justify-between">
        <p className="text-[14px] font-semibold leading-none text-[var(--text-secondary)]">{title}</p>
        <BikeIcon className="size-4 text-[var(--component-accent)]" strokeWidth={2} aria-hidden="true" />
      </div>
      <p className="mt-2.5 text-[22px] font-normal leading-none tabular-nums tracking-tight text-[var(--text-primary)]">
        2h 30m
      </p>

      <CardStack />

      <div className="mt-3 flex items-center gap-2 text-[12px] leading-none text-[var(--text-secondary)]">
        <HeartIcon
          className="size-4 fill-[var(--component-accent)] text-[var(--component-accent)] group-hover/cycling:animate-pulse motion-reduce:animate-none"
          aria-hidden="true"
        />
        <p className="mr-2">
          <span className="font-semibold tabular-nums text-[var(--text-primary)]">188</span> BPM
        </p>
        <p>
          <span className="font-semibold tabular-nums text-[var(--text-primary)]">130</span> AVG
        </p>
      </div>
    </div>
  );
}
