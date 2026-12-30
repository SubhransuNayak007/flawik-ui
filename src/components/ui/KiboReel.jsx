import React, { useState } from 'react';
import { Play, Pause, ChevronRight } from 'lucide-react';

const CLIPS = ['Clip 01: East sill', 'Clip 02: Hall sprint', 'Clip 03: Evening curl'];

/**
 * KiboReel — vertical short-clip reel player pill with play/pause and next controls.
 * Adapted from shadcnblocks/kibo (MIT).
 */
export default function KiboReel() {
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  return (
    <div className="flex h-[210px] w-[170px] flex-col justify-between rounded-3xl border border-neutral-800 bg-neutral-950 p-4 text-white shadow-xl">
      <div className="flex items-center justify-between font-mono text-[10px] text-[#4DA3FF]">
        <span>REEL 0{idx + 1}</span>
        <span>{playing ? 'PLAY' : 'PAUSE'}</span>
      </div>
      <p className="text-[14px] font-semibold leading-snug">{CLIPS[idx]}</p>
      <div className="flex items-center justify-between">
        <button type="button" aria-label={playing ? 'Pause' : 'Play'} onClick={() => setPlaying((p) => !p)} className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0071EB] text-white">
          {playing ? <Pause className="h-3.5 w-3.5" aria-hidden="true" /> : <Play className="h-3.5 w-3.5" aria-hidden="true" />}
        </button>
        <button type="button" aria-label="Next clip" onClick={() => setIdx((i) => (i + 1) % CLIPS.length)} className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-800 text-white">
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
