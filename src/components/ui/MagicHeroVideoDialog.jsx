import React, { useState } from 'react';
import { Play, X } from 'lucide-react';

/**
 * MagicHeroVideoDialog — crisp preview card expanding into an inline playback modal state.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function MagicHeroVideoDialog() {
  const [open, setOpen] = useState(false);
  return open ? (
    <div className="relative flex h-44 w-[320px] flex-col items-center justify-center rounded-2xl border border-neutral-800 bg-neutral-950 text-white shadow-xl">
      <button type="button" aria-label="Close preview" onClick={() => setOpen(false)} className="absolute right-3 top-3 rounded-full bg-neutral-800 p-1.5 text-neutral-300 hover:text-white">
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
      <p className="font-mono text-[12px] text-[#4DA3FF]">Demo reel playing</p>
      <p className="mt-1 text-[15px] font-semibold">Flawik Showcase 2026</p>
    </div>
  ) : (
    <button
      type="button"
      onClick={() => setOpen(true)}
      className="group relative flex h-44 w-[320px] items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--sunken)] shadow-sm"
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--component-accent-fill)] text-white shadow-lg transition-transform group-hover:scale-110">
        <Play className="h-5 w-5 translate-x-[1px]" aria-hidden="true" />
      </span>
    </button>
  );
}
