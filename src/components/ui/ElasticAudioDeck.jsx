import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react';

const TRACKS = [
  { id: 'rain', title: 'East Sill Rain', artist: 'Miso Sessions', duration: 194, bars: [28, 42, 65, 50, 78, 92, 60, 48, 84, 72, 54, 96, 80, 62, 44, 74, 88, 66, 40, 58, 82, 90, 64, 46, 70, 56, 38, 68, 52, 34, 48, 30] },
  { id: 'wool', title: 'Folded Wool Loop', artist: 'Nori Tapes', duration: 228, bars: [36, 52, 44, 70, 86, 62, 74, 90, 58, 46, 68, 82, 94, 72, 50, 40, 64, 78, 88, 56, 48, 72, 84, 60, 42, 66, 76, 54, 38, 50, 34, 26] },
  { id: 'dusk', title: 'Hallway Dusk Sprint', artist: 'Tabby FM', duration: 162, bars: [22, 38, 56, 80, 94, 86, 68, 52, 76, 98, 84, 60, 48, 72, 90, 78, 54, 42, 66, 82, 92, 70, 58, 44, 62, 74, 48, 36, 52, 40, 28, 22] },
];

const SPEEDS = [0.75, 1, 1.25, 1.5];

function fmt(sec) {
  const s = Math.max(0, Math.floor(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

/**
 * ElasticAudioDeck — studio-grade reactive waveform audio player with scrubbable bars,
 * live timer, playback speed switcher, volume control, and track cycling.
 */
export default function ElasticAudioDeck({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [trackIdx, setTrackIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [elapsed, setElapsed] = useState(64);
  const [speedIdx, setSpeedIdx] = useState(1);
  const [volume, setVolume] = useState(72);
  const [muted, setMuted] = useState(false);

  const track = TRACKS[trackIdx];
  const speed = SPEEDS[speedIdx];
  const progress = Math.min(1, elapsed / track.duration);

  useEffect(() => {
    if (!playing) return undefined;
    const t = window.setInterval(() => {
      setElapsed((cur) => {
        const next = cur + 0.25 * speed;
        if (next >= track.duration) {
          setTrackIdx((i) => (i + 1) % TRACKS.length);
          return 0;
        }
        return next;
      });
    }, 250);
    return () => window.clearInterval(t);
  }, [playing, speed, track.duration]);

  const jumpTrack = (dir) => {
    setTrackIdx((i) => (i + dir + TRACKS.length) % TRACKS.length);
    setElapsed(0);
  };

  return (
    <div className={`w-full max-w-[440px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xl ${className}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[var(--border)] bg-neutral-950 font-mono text-[12px] font-semibold text-[#4DA3FF]">
            0{trackIdx + 1}
          </div>
          <div>
            <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">{track.title}</h3>
            <p className="text-[12px] text-[var(--text-secondary)]">{track.artist}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setSpeedIdx((i) => (i + 1) % SPEEDS.length)}
          aria-label="Cycle playback speed"
          className="rounded-lg border border-[var(--border)] bg-[var(--sunken)] px-2.5 py-1 font-mono text-[11px] font-semibold tabular-nums text-[var(--text-primary)] hover:border-[var(--component-accent)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
        >
          {speed}x
        </button>
      </div>

      {/* Interactive waveform scrubber */}
      <div className="mt-5 flex h-16 items-end gap-[3px]" role="group" aria-label="Waveform scrubber">
        {track.bars.map((heightPct, i) => {
          const barPos = (i + 0.5) / track.bars.length;
          const active = barPos <= progress;
          const liveScale = playing && !reduceMotion && active ? [0.82, 1.08, 0.88] : 1;
          return (
            <button
              key={i}
              type="button"
              aria-label={`Seek to ${fmt(barPos * track.duration)}`}
              onClick={() => setElapsed(barPos * track.duration)}
              className="group flex h-full flex-1 items-end focus-visible:outline-1 focus-visible:outline-[var(--component-accent)]"
            >
              <motion.span
                animate={{ scaleY: liveScale }}
                transition={
                  playing && !reduceMotion && active
                    ? { repeat: Infinity, duration: 0.7 + (i % 4) * 0.14, ease: 'easeInOut' }
                    : { duration: 0.15 }
                }
                style={{ height: `${heightPct}%` }}
                className={`block w-full origin-bottom rounded-full transition-colors ${
                  active
                    ? 'bg-[var(--component-accent)]'
                    : 'bg-[var(--border-strong)] group-hover:bg-[var(--text-subtle)]'
                }`}
              />
            </button>
          );
        })}
      </div>

      <div className="mt-2 flex justify-between font-mono text-[11px] tabular-nums text-[var(--text-secondary)]">
        <span>{fmt(elapsed)}</span>
        <span>-{fmt(track.duration - elapsed)}</span>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous track"
            onClick={() => jumpTrack(-1)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--sunken)] text-[var(--text-primary)] hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
          >
            <SkipBack className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label={playing ? 'Pause' : 'Play'}
            onClick={() => setPlaying((p) => !p)}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--component-accent-fill)] text-white shadow-md active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)]"
          >
            {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4 translate-x-[1px]" aria-hidden="true" />}
          </button>
          <button
            type="button"
            aria-label="Next track"
            onClick={() => jumpTrack(1)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--sunken)] text-[var(--text-primary)] hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
          >
            <SkipForward className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label={muted ? 'Unmute' : 'Mute'}
            onClick={() => setMuted((m) => !m)}
            className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
          >
            {muted || volume === 0 ? <VolumeX className="h-4 w-4" aria-hidden="true" /> : <Volume2 className="h-4 w-4" aria-hidden="true" />}
          </button>
          <input
            type="range"
            min={0}
            max={100}
            value={muted ? 0 : volume}
            aria-label="Volume"
            onChange={(e) => { setMuted(false); setVolume(Number(e.target.value)); }}
            className="w-20 accent-[#007AFF]"
          />
        </div>
      </div>
    </div>
  );
}
