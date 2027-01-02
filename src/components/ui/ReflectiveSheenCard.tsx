import React, { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

export interface ReflectiveSheenCardProps {
  memberName?: string;
  memberId?: string;
  tier?: string;
  className?: string;
}

export default function ReflectiveSheenCard({
  memberName = 'Nori the Cat',
  memberId = 'FLW-0948',
  tier = 'Library Pass',
  className = '',
}: ReflectiveSheenCardProps) {
  const [pos, setPos] = useState({ x: 35, y: 30, active: false });

  return (
    <div
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setPos({
          x: ((e.clientX - r.left) / r.width) * 100,
          y: ((e.clientY - r.top) / r.height) * 100,
          active: true,
        });
      }}
      onPointerLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={`relative h-52 w-80 overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--neutral-900,#171717)] p-6 text-white shadow-2xl ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          opacity: pos.active ? 0.9 : 0.45,
          transition: 'opacity 220ms ease',
          background: `radial-gradient(240px circle at ${pos.x}% ${pos.y}%, rgba(255,255,255,0.22), transparent 62%), linear-gradient(${115 + (pos.x - 50) * 0.6}deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0) 45%, rgba(255,255,255,0.12) 100%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[1px] rounded-[23px] border border-white/15"
      />
      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-white/80">
            <ShieldCheck className="h-4 w-4 text-[var(--component-accent,#4da3ff)]" aria-hidden="true" />
            <span>{tier}</span>
          </span>
          <span className="text-[11px] font-semibold text-white/55" style={{ fontVariantNumeric: 'tabular-nums' }}>
            {memberId}
          </span>
        </div>

        <div>
          <p className="text-[11px] text-white/55">Cardholder</p>
          <p className="text-[22px] font-semibold tracking-[-0.02em] text-white">{memberName}</p>
        </div>
      </div>
    </div>
  );
}
