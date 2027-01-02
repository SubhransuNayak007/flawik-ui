// Original Flawik implementation inspired by the public Lightswind concept (MIT).
import React, { useState } from 'react';
export function LwWobbleCard() {
  const [off, setOff] = useState({ x: 0, y: 0 });
  return (
    <div onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setOff({ x: (e.clientX - (r.left + r.width / 2)) / 10, y: (e.clientY - (r.top + r.height / 2)) / 10 });
      }}
      onPointerLeave={() => setOff({ x: 0, y: 0 })}
      className="w-full max-w-[300px] overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-950 p-5 text-white shadow-xl transition-transform duration-150 ease-out"
      style={{ transform: `translate3d(${off.x}px, ${off.y}px, 0)` }}>
      <div style={{ transform: `translate3d(${-off.x * 0.5}px, ${-off.y * 0.5}px, 0)` }} className="transition-transform duration-150 ease-out">
        <span className="font-mono text-[10px] text-[#4da3ff]">Counter-drift</span>
        <p className="mt-1 text-[16px] font-semibold">Wobble Card</p>
        <p className="mt-1 text-[12px] text-neutral-400">Shell drifts toward pointer while copy counter-shifts.</p>
      </div>
    </div>
  );
}
export default LwWobbleCard;
