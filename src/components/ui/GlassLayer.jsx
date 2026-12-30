import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * GlassLayer — interactive optical refraction layer tracking pointer light
 * across a frosted rim surface with live GlassSwap label cycling.
 * Adapted from bilalgursen/liquid-glass (MIT).
 */
export default function GlassLayer({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [light, setLight] = useState({ x: 35, y: 28 });
  const [step, setStep] = useState(0);
  const labels = ['Refraction active', 'Specular follow', 'Optical edge rim'];

  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setLight({
      x: Math.round(((e.clientX - rect.left) / rect.width) * 100),
      y: Math.round(((e.clientY - rect.top) / rect.height) * 100),
    });
  };

  return (
    <div
      className={`relative flex h-[230px] w-full max-w-[420px] items-center justify-center overflow-hidden rounded-3xl border border-[var(--border)] bg-[#0A0A0A] p-6 shadow-xl ${className}`}
      onPointerMove={onMove}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 left-6 h-36 w-36 rounded-full bg-[#0071EB] opacity-85"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-12 right-8 h-40 w-40 rounded-full bg-[#E5E5E5] opacity-30"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 text-center text-[56px] font-semibold tracking-[-0.04em] text-white/15 select-none -translate-y-1/2"
      >
        flawik
      </span>

      <motion.button
        type="button"
        onClick={() => setStep((s) => (s + 1) % labels.length)}
        whileTap={reduceMotion ? undefined : { scale: 0.97 }}
        className={`relative z-10 flex w-full max-w-[290px] cursor-pointer flex-col items-start rounded-[24px] border border-white/25 p-5 text-left text-white backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_20px_44px_-18px_rgba(0,0,0,0.65)] ${FOCUS}`}
        style={{
          background: `radial-gradient(circle at ${light.x}% ${light.y}%, rgba(255,255,255,0.34), rgba(255,255,255,0.08) 55%, rgba(10,10,10,0.28) 100%)`,
        }}
      >
        <span className="font-mono text-[10px] font-semibold text-white/80">
          Light {light.x}% / {light.y}%
        </span>
        <span className="mt-1.5 text-[18px] font-semibold tracking-[-0.02em]">{labels[step]}</span>
        <span className="mt-1 text-[12px] text-white/75">
          Move pointer to steer specular highlight; click to swap layer state.
        </span>
      </motion.button>
    </div>
  );
}
