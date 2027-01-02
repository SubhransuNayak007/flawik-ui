// Original Flawik implementation inspired by the public Lightswind concept (MIT).
import React, { useState } from 'react';
const CHARS = '0123456789ABCDEFabcdefFLAWIK';
const makeNoise = () => Array.from({ length: 420 }, (_, i) => CHARS[(i * 7 + 13) % CHARS.length]).join('');
const NOISE = makeNoise();
export function LwEvervaultCard() {
  const [pos, setPos] = useState({ x: 140, y: 100, active: false });
  return (
    <div onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setPos({ x: e.clientX - r.left, y: e.clientY - r.top, active: true }); }}
      onPointerLeave={() => setPos((p) => ({ ...p, active: false }))}
      className="relative flex h-[200px] w-full max-w-[290px] items-center justify-center overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-950 text-white shadow-xl">
      <div className="pointer-events-none absolute inset-0 break-all p-2 font-mono text-[10px] leading-tight text-neutral-600 transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0.25,
          maskImage: `radial-gradient(110px circle at ${pos.x}px ${pos.y}px, white, transparent)`,
          WebkitMaskImage: `radial-gradient(110px circle at ${pos.x}px ${pos.y}px, white, transparent)`,
        }}>
        {NOISE}
      </div>
      <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border border-neutral-700 bg-neutral-950/90 text-[13px] font-semibold backdrop-blur-md">
        hover
      </div>
    </div>
  );
}
export default LwEvervaultCard;
