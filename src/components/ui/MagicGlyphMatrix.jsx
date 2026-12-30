import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const GLYPHS = '0123456789ABCDEF';

/**
 * MagicGlyphMatrix — ambient monospace hex-character matrix card.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function MagicGlyphMatrix() {
  const reduceMotion = useReducedMotion();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const t = window.setInterval(() => setTick((n) => n + 1), 650);
    return () => window.clearInterval(t);
  }, [reduceMotion]);

  return (
    <div className="grid w-full max-w-[300px] grid-cols-8 gap-1.5 rounded-2xl border border-neutral-800 bg-neutral-950 p-4 font-mono text-[12px]">
      {Array.from({ length: 32 }).map((_, i) => {
        const ch = GLYPHS[(i * 7 + tick * 3) % GLYPHS.length];
        const lit = (i + tick) % 7 === 0;
        return (
          <span key={i} className={`text-center ${lit ? 'font-semibold text-[#4DA3FF]' : 'text-neutral-600'}`}>
            {ch}
          </span>
        );
      })}
    </div>
  );
}
