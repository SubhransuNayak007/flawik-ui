import React, { useState } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';

/**
 * KiboVideoPlayer — minimalist dark media scrubber control bar.
 * Adapted from shadcnblocks/kibo (MIT).
 */
export default function KiboVideoPlayer() {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [pos, setPos] = useState(38);

  return (
    <div className="w-full max-w-[340px] overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950 p-4 text-white shadow-xl">
      <div className="flex h-24 items-center justify-center rounded-xl bg-neutral-900 text-[12px] font-mono text-neutral-400">
        {playing ? 'Playing preview...' : 'Paused at 0:' + String(pos).padStart(2, '0')}
      </div>
      <div className="mt-3 flex items-center gap-2.5">
        <button type="button" aria-label={playing ? 'Pause' : 'Play'} onClick={() => setPlaying((p) => !p)} className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0071EB]">
          {playing ? <Pause className="h-3.5 w-3.5" aria-hidden="true" /> : <Play className="h-3.5 w-3.5" aria-hidden="true" />}
        </button>
        <input type="range" min={0} max={59} value={pos} aria-label="Seek timeline" onChange={(e) => setPos(Number(e.target.value))} className="flex-1 accent-[#4DA3FF]" />
        <button type="button" aria-label={muted ? 'Unmute' : 'Mute'} onClick={() => setMuted((m) => !m)} className="text-neutral-300 hover:text-white">
          {muted ? <VolumeX className="h-4 w-4" aria-hidden="true" /> : <Volume2 className="h-4 w-4" aria-hidden="true" />}
        </button>
      </div>
    </div>
  );
}
