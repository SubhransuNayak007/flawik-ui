// Original Flawik implementation inspired by the public Lightswind UI specification (MIT).
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const SLIDES = [
  { id: '01', front: 'Miso · Morning', back: 'East windowsill, 08:15', note: 'Tilt or hover to shift the lenticular foil.' },
  { id: '02', front: 'Biscuit · Archive', back: 'Top shelf crate, 11:40', note: 'Dual-layer micro-grain sheen responds to pointer.' },
  { id: '03', front: 'Pepper · Rain', back: 'Glass balcony, 16:20', note: 'Monochrome silver foil with single blue rim.' },
];

export function LwGrainCarousel() {
  const [idx, setIdx] = useState(0);
  const [tilt, setTilt] = useState({ x: 50, y: 50, ry: 0, rx: 0 });
  const slide = SLIDES[idx];

  return (
    <div className="flex w-full max-w-[380px] flex-col items-center gap-3">
      <div
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          const nx = (e.clientX - r.left) / Math.max(1, r.width);
          const ny = (e.clientY - r.top) / Math.max(1, r.height);
          setTilt({ x: nx * 100, y: ny * 100, ry: (nx - 0.5) * 18, rx: (0.5 - ny) * 14 });
        }}
        onPointerLeave={() => setTilt({ x: 50, y: 50, rx: 0, ry: 0 })}
        className="relative flex h-[200px] w-full flex-col justify-between overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-950 p-6 text-white shadow-xl transition-transform duration-150"
        style={{
          transform: `perspective(800px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          backgroundImage: `radial-gradient(circle at ${tilt.x}% ${tilt.y}%, rgba(77,163,255,0.28), transparent 55%), repeating-radial-gradient(circle at 0 0, rgba(255,255,255,0.03) 0 1px, transparent 1px 4px)`,
        }}
      >
        <div className="flex items-center justify-between font-mono text-[11px] text-neutral-400">
          <span>Lenticular {slide.id}</span>
          <span>{Math.abs(tilt.ry) > 3 ? 'Layer B' : 'Layer A'}</span>
        </div>
        <div>
          <p className="text-[20px] font-semibold tracking-tight">
            {Math.abs(tilt.ry) > 3 ? slide.back : slide.front}
          </p>
          <p className="mt-1 text-[12px] text-neutral-400">{slide.note}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button type="button" aria-label="Previous slide" onClick={() => setIdx((i) => (i - 1 + SLIDES.length) % SLIDES.length)} className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--sunken)]">
          <ChevronLeft className="h-4 w-4" />
        </button>
        <span className="font-mono text-[11px] text-[var(--text-subtle)]">{slide.id} / 0{SLIDES.length}</span>
        <button type="button" aria-label="Next slide" onClick={() => setIdx((i) => (i + 1) % SLIDES.length)} className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--sunken)]">
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export default LwGrainCarousel;
