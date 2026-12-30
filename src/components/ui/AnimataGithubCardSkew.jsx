import React, { useState } from 'react';
import { GitBranch, Star } from 'lucide-react';

/**
 * AnimataGithubCardSkew — pointer-reactive 3D perspective skew card
 * showcasing repository metadata in pure monochrome and blue tokens.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataGithubCardSkew({ className = '' }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  return (
    <div style={{ perspective: '900px' }} className={className}>
      <div
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          setTilt({ rx: -py * 12, ry: px * 14 });
        }}
        onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
        style={{ transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}
        className="w-[300px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[0_20px_44px_-24px_rgba(0,0,0,0.4)] transition-transform duration-150 ease-out"
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[var(--component-accent,#007aff)]">
            <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
            MIT open source
          </span>
          <span className="inline-flex items-center gap-1 text-[12px] font-semibold tabular-nums text-[var(--text-secondary)]">
            <Star className="h-3.5 w-3.5" aria-hidden="true" />
            main
          </span>
        </div>
        <h3 className="mt-3 text-[17px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
          flawik-ui
        </h3>
        <p className="mt-1.5 text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
          Tilt this card with your pointer. Pure neutral surfaces with real WebGL2 glass controls.
        </p>
      </div>
    </div>
  );
}
