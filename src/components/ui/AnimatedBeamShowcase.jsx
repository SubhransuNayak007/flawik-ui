import React from 'react';
import { Cat, Code2, Fish, Moon, Sparkles } from 'lucide-react';
import AnimatedBeam from './AnimatedBeam';

function Node({ Icon, label, highlight = false, className = '' }) {
  return (
    <div
      className={`relative z-10 flex flex-col items-center gap-1.5 ${className}`}
    >
      <div
        className={`grid place-items-center rounded-2xl border shadow-[0_8px_22px_-12px_rgba(0,0,0,0.22)] ${
          highlight
            ? 'h-14 w-14 border-[var(--component-accent,#007aff)] bg-[var(--surface)] text-[var(--component-accent,#007aff)]'
            : 'h-11 w-11 border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)]'
        }`}
      >
        <Icon className={highlight ? 'h-6 w-6' : 'h-4.5 w-4.5'} aria-hidden="true" />
      </div>
      <span className="text-[11px] font-medium text-[var(--text-subtle)]">{label}</span>
    </div>
  );
}

export default function AnimatedBeamShowcase() {
  return (
    <div className="relative h-[220px] w-full max-w-[420px] overflow-hidden rounded-[26px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[0_12px_32px_-20px_rgba(0,0,0,0.2)]">
      <AnimatedBeam from={{ x: 56, y: 48 }} to={{ x: 210, y: 110 }} curvature={-24} delay={0} />
      <AnimatedBeam from={{ x: 56, y: 170 }} to={{ x: 210, y: 110 }} curvature={24} delay={0.6} />
      <AnimatedBeam from={{ x: 210, y: 110 }} to={{ x: 364, y: 48 }} curvature={-24} delay={0.3} />
      <AnimatedBeam from={{ x: 210, y: 110 }} to={{ x: 364, y: 170 }} curvature={24} delay={0.9} />

      <div className="relative z-10 grid h-full grid-cols-3 items-center">
        <div className="flex h-full flex-col items-start justify-between py-1">
          <Node Icon={Fish} label="Treats" />
          <Node Icon={Moon} label="Naps" />
        </div>
        <div className="flex justify-center">
          <Node Icon={Cat} label="Mochi" highlight />
        </div>
        <div className="flex h-full flex-col items-end justify-between py-1">
          <Node Icon={Code2} label="Ship" />
          <Node Icon={Sparkles} label="Purr" />
        </div>
      </div>
    </div>
  );
}
