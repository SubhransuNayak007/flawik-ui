import React, { useState } from 'react';
import { Play, Pause } from 'lucide-react';

/**
 * CultHoverVideoPlayer — interactive preview frame that reveals motion/playback state on hover or toggle.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultHoverVideoPlayer({
  poster = '/images/cats/moon-cat.jpg',
  title = 'Window Sill Study',
  duration = '0:18',
  className = '',
}) {
  const [active, setActive] = useState(false);

  return (
    <div
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      className={`group relative aspect-video w-full max-w-[360px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--sunken)] ${className}`}
    >
      <img
        src={poster}
        alt={title}
        className={`h-full w-full object-cover transition-transform duration-500 ${
          active ? 'scale-105' : 'scale-100'
        }`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"
      />
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-3.5">
        <div>
          <p className="text-[13px] font-semibold text-white">{title}</p>
          <p className="font-mono text-[11px] text-white/75">
            {active ? 'Previewing' : 'Paused'} · {duration}
          </p>
        </div>
        <button
          type="button"
          aria-pressed={active}
          aria-label={active ? 'Pause preview' : 'Play preview'}
          onClick={() => setActive((v) => !v)}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--component-accent-fill,#0071EB)] text-white shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {active ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}
        </button>
      </div>
    </div>
  );
}
