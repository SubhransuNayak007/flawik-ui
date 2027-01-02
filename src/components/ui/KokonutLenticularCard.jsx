import React, { useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const DEFAULT_FRAMES = [
  { src: '/images/cats/moon-cat.jpg', title: 'Moon Cat', detail: 'East Window · Dusk' },
  { src: '/images/arch/vase.jpg', title: 'Reading Vase', detail: 'Conservatory · Noon' },
];

/**
 * KokonutLenticularCard — tilt-reactive lenticular photo card that crossfades frames with ribbed sheen.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutLenticularCard({ frames = DEFAULT_FRAMES, className = '' }) {
  const [tilt, setTilt] = useState(0);
  const reduceMotion = useReducedMotion();

  const blend = Math.min(1, Math.max(0, (tilt + 1) / 2));
  const activeFrame = blend > 0.5 ? frames[1] || frames[0] : frames[0];

  return (
    <div
      onPointerMove={(e) => {
        if (reduceMotion) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        setTilt(x);
      }}
      onPointerLeave={() => setTilt(0)}
      onClick={() => setTilt((t) => (t > 0 ? -0.8 : 0.8))}
      style={{
        transform: reduceMotion ? undefined : `perspective(700px) rotateY(${(tilt * 10).toFixed(2)}deg)`,
      }}
      className={`relative h-[220px] w-full max-w-[280px] cursor-pointer overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-neutral-950 text-white shadow-lg transition-transform duration-150 ${className}`}
    >
      <img
        src={frames[0].src}
        alt={frames[0].title}
        style={{ opacity: 1 - blend }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      {frames[1] && (
        <img
          src={frames[1].src}
          alt={frames[1].title}
          style={{ opacity: blend }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.22) 0px, transparent 2px, transparent 5px)',
        }}
      />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-4">
        <div className="text-[14px] font-semibold">{activeFrame?.title}</div>
        {activeFrame?.detail && <div className="text-[11px] text-neutral-300">{activeFrame.detail}</div>}
      </div>
    </div>
  );
}
