import React, { useState } from 'react';
import { Music, Music2, Pause, Play, SkipBack, SkipForward } from 'lucide-react';

const cn = (...c) => c.filter(Boolean).join(' ');

const DEFAULT_TRACKS = [
  { title: 'Moon Cat Nocturne', artist: 'East Sill Ensemble' },
  { title: 'Rain on the Window', artist: 'Library Field Tape' },
  { title: 'Quiet Folio', artist: 'Archive Quartet' },
];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)]';

/**
 * AnimataMusicWidget — square audio-player tile with cover art, animated note indicators, and transport controls.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataMusicWidget({
  className = '',
  tracks = DEFAULT_TRACKS,
  coverUrl = '/images/cats/moon-cat.jpg',
  defaultPlaying = false,
}) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(defaultPlaying);
  const safeTracks = tracks.length > 0 ? tracks : DEFAULT_TRACKS;
  const track = safeTracks[index % safeTracks.length];

  return (
    <div
      className={cn(
        'flex size-52 flex-col rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 text-[var(--text-primary)] shadow-md',
        className,
      )}
    >
      <div className="relative flex min-h-0 flex-1 flex-col justify-between">
        <div className="flex gap-2">
          <img
            src={coverUrl}
            alt={track.title}
            className="size-16 shrink-0 rounded-2xl border border-[var(--border)] object-cover"
          />
          <div className="ms-auto flex h-fit gap-1 text-[var(--component-accent)]" aria-hidden="true">
            {playing && (
              <>
                <Music2 size={15} className="animate-bounce motion-reduce:animate-none" />
                <Music size={16} className="animate-pulse motion-reduce:animate-none" />
              </>
            )}
          </div>
        </div>
        <div className="mt-2 space-y-0.5">
          <p className="line-clamp-1 text-[14px] font-semibold leading-tight text-[var(--text-primary)]">
            {track.title}
          </p>
          <p className="line-clamp-1 text-[12px] leading-tight text-[var(--text-secondary)]">
            {track.artist}
          </p>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-evenly">
        <button
          type="button"
          aria-label="Previous track"
          className={cn(
            'flex size-9 cursor-pointer items-center justify-center rounded-full text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)]',
            FOCUS,
          )}
          onClick={() => setIndex((i) => (i - 1 + safeTracks.length) % safeTracks.length)}
        >
          <SkipBack className="size-4 fill-current" />
        </button>
        <button
          type="button"
          aria-label={playing ? 'Pause' : 'Play'}
          className={cn(
            'flex size-10 cursor-pointer items-center justify-center rounded-full bg-[var(--component-accent-fill)] text-white transition-opacity hover:opacity-90',
            FOCUS,
          )}
          onClick={() => setPlaying((p) => !p)}
        >
          {playing ? <Pause className="size-4 fill-current" /> : <Play className="size-4 fill-current" />}
        </button>
        <button
          type="button"
          aria-label="Next track"
          className={cn(
            'flex size-9 cursor-pointer items-center justify-center rounded-full text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)]',
            FOCUS,
          )}
          onClick={() => setIndex((i) => (i + 1) % safeTracks.length)}
        >
          <SkipForward className="size-4 fill-current" />
        </button>
      </div>
    </div>
  );
}
