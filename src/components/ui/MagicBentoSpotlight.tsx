import React, { useState } from 'react';
import { Cat, Layers, Shield, Zap } from 'lucide-react';

const TILES = [
  { id: 'tokens', title: 'Neutral Tokens', desc: 'Pure greyscale from 0 to 1000.', icon: Layers, span: 'sm:col-span-2' },
  { id: 'motion', title: 'Spring Motion', desc: 'Crisp settles without float.', icon: Zap, span: '' },
  { id: 'a11y', title: 'Focus First', desc: 'Instant rings on every action.', icon: Shield, span: '' },
  { id: 'cats', title: 'Zero Filler Copy', desc: 'Grounded in Flawik and curious house cats.', icon: Cat, span: 'sm:col-span-2' },
];

export default function MagicBentoSpotlight() {
  const [pos, setPos] = useState({ x: 50, y: 50, active: false });

  return (
    <div
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setPos({
          x: e.clientX - r.left,
          y: e.clientY - r.top,
          active: true,
        });
      }}
      onPointerLeave={() => setPos((p) => ({ ...p, active: false }))}
      className="relative grid w-full max-w-2xl grid-cols-1 gap-3 rounded-3xl border border-[var(--border)] bg-[var(--sunken)] p-3 sm:grid-cols-3"
    >
      {TILES.map((tile) => {
        const Icon = tile.icon;
        return (
          <div
            key={tile.id}
            className={`relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 ${tile.span}`}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                opacity: pos.active ? 1 : 0,
                transition: 'opacity 180ms ease',
                background: `radial-gradient(240px circle at ${pos.x}px ${pos.y}px, rgba(0, 122, 255, 0.09), transparent 65%)`,
              }}
            />
            <div className="relative">
              <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--sunken)] text-[var(--component-accent,#007aff)]">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </div>
              <h4 className="text-[15px] font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
                {tile.title}
              </h4>
              <p className="mt-1 text-[12px] text-[var(--text-secondary)]">{tile.desc}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
