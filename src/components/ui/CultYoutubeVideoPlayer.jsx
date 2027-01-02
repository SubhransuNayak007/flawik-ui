import React, { useState } from 'react';
import { Play, X } from 'lucide-react';

/**
 * CultYoutubeVideoPlayer — facade video card with expandable inline player state and monochrome controls.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultYoutubeVideoPlayer({
  title = 'Afternoon Nap Archive',
  poster = '/images/cats/moon-cat.jpg',
  duration = '02:14',
  className = '',
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <div
      className={`w-full max-w-[380px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm ${className}`}
    >
      <div className="relative aspect-video w-full bg-[var(--sunken)]">
        <img src={poster} alt={title} className="h-full w-full object-cover" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-black/35"
        />
        {!playing ? (
          <button
            type="button"
            aria-label={`Play ${title}`}
            onClick={() => setPlaying(true)}
            className="absolute inset-0 flex items-center justify-center focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[var(--component-accent,#007AFF)]"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--component-accent-fill,#0071EB)] text-white shadow-md transition-transform hover:scale-105">
              <Play size={18} aria-hidden="true" className="translate-x-0.5" />
            </span>
          </button>
        ) : (
          <div className="absolute inset-0 flex flex-col justify-between bg-black/80 p-4 text-white">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] text-white/80">PLAYING · {duration}</span>
              <button
                type="button"
                aria-label="Close player"
                onClick={() => setPlaying(false)}
                className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-white"
              >
                <X size={14} aria-hidden="true" />
              </button>
            </div>
            <p className="text-center text-[13px] font-semibold">
              {title}
            </p>
            <div className="h-1 w-full overflow-hidden rounded-full bg-white/20">
              <div className="h-full w-1/3 rounded-full bg-[var(--component-accent,#007AFF)]" />
            </div>
          </div>
        )}
      </div>
      <div className="flex items-center justify-between px-4 py-2.5">
        <p className="text-[13px] font-semibold text-[var(--text-primary)]">{title}</p>
        <span className="font-mono text-[11px] text-[var(--text-subtle)]">{duration}</span>
      </div>
    </div>
  );
}
