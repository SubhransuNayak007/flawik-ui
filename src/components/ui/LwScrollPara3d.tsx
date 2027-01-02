// Adapted from Lightswind UI (https://github.com/codingstella/Lightswind-UI-Library, MIT)
import React, { useState } from 'react';

export function ScrollPara3D() {
  const [tilt, setTilt] = useState(0.5);

  return (
    <div className="w-full max-w-[400px] space-y-3 rounded-2xl border border-[var(--border)] bg-neutral-950 p-5 text-white">
      <div className="h-[150px] overflow-hidden" style={{ perspective: '420px' }}>
        <div
          className="origin-bottom text-center text-[15px] font-semibold leading-relaxed text-neutral-200 transition-transform duration-150"
          style={{
            transform: `rotateX(${28 + tilt * 24}deg) translateY(${(0.5 - tilt) * 52}px)`,
          }}
        >
          <p>Flawik UI brings every interactive pattern</p>
          <p className="mt-2">into one crisp monochrome catalog.</p>
          <p className="mt-2">Scrub the slider to tilt the crawl plane.</p>
        </div>
      </div>
      <input
        type="range"
        min={0}
        max={1}
        step={0.02}
        value={tilt}
        aria-label="3D crawl progress"
        onChange={(e) => setTilt(Number(e.target.value))}
        className="w-full accent-[#007aff]"
      />
    </div>
  );
}

export default ScrollPara3D;
