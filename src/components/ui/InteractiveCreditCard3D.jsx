import React, { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { Copy, Check, RotateCw } from 'lucide-react';

const FINISHES = [
  { id: 'obsidian', label: 'Obsidian', bg: 'bg-neutral-950 text-white border-neutral-800', accent: 'text-[#4DA3FF]' },
  { id: 'silver', label: 'Silver', bg: 'bg-gradient-to-br from-neutral-100 via-white to-neutral-300 text-neutral-950 border-neutral-300', accent: 'text-[#007AFF]' },
  { id: 'blue', label: 'Blue Rim', bg: 'bg-neutral-950 text-white border-[#4DA3FF]/60 shadow-[0_0_32px_rgba(77,163,255,0.28)]', accent: 'text-[#4DA3FF]' },
];

/**
 * InteractiveCreditCard3D — flagship 3D perspective library pass with pointer-tracked tilt,
 * specular light sheen, click-to-flip back face, copyable CVV code, and finish switcher.
 */
export default function InteractiveCreditCard3D({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [finishId, setFinishId] = useState('obsidian');
  const [flipped, setFlipped] = useState(false);
  const [copied, setCopied] = useState(false);
  const [glare, setGlare] = useState({ x: 50, y: 50, show: false });

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [11, -11]), { stiffness: 280, damping: 24 });
  const ry = useSpring(useTransform(px, [0, 1], [-12, 12]), { stiffness: 280, damping: 24 });

  const finish = FINISHES.find((f) => f.id === finishId) || FINISHES[0];

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width;
    const ny = (e.clientY - r.top) / r.height;
    px.set(nx);
    py.set(ny);
    setGlare({ x: nx * 100, y: ny * 100, show: true });
  };

  const reset = () => {
    px.set(0.5);
    py.set(0.5);
    setGlare((g) => ({ ...g, show: false }));
  };

  const copyCode = (e) => {
    e.stopPropagation();
    navigator.clipboard?.writeText('4204').catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div className={`flex flex-col items-center gap-4 ${className}`}>
      <div style={{ perspective: '1000px' }}>
        <motion.div
          onPointerMove={onMove}
          onPointerLeave={reset}
          style={reduceMotion ? undefined : { rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
        >
          <motion.div
            onClick={() => setFlipped((v) => !v)}
            role="button"
            tabIndex={0}
            aria-label="Flip library pass card"
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setFlipped((v) => !v); } }}
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 240, damping: 24 }}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative h-[200px] w-[332px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--component-accent)]"
          >
            {/* Front face */}
            <div
              style={{ backfaceVisibility: 'hidden' }}
              className={`absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl border p-5 shadow-2xl ${finish.bg}`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-200"
                style={{
                  opacity: glare.show ? 0.24 : 0,
                  background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, #FFFFFF 0%, transparent 62%)`,
                }}
              />
              <div className="relative z-10 flex items-center justify-between">
                <span className="text-[14px] font-semibold">Flawik Pass</span>
                <svg width="28" height="20" viewBox="0 0 28 20" aria-hidden="true" className="opacity-80">
                  <rect x="1" y="1" width="26" height="18" rx="4" fill="none" stroke="currentColor" strokeWidth="1.4" />
                  <path d="M9 1v18M19 1v18M1 10h26" stroke="currentColor" strokeWidth="1" opacity="0.6" />
                </svg>
              </div>
              <div className="relative z-10 font-mono text-[17px] tracking-[0.14em] tabular-nums">
                4000 3144 0409 2026
              </div>
              <div className="relative z-10 flex items-end justify-between">
                <div>
                  <p className="text-[10px] opacity-60">Curator</p>
                  <p className="text-[14px] font-semibold">Miso Tabby</p>
                </div>
                <span className={`inline-flex items-center gap-1 text-[11px] font-semibold ${finish.accent}`}>
                  <RotateCw className="h-3 w-3" aria-hidden="true" /> Flip
                </span>
              </div>
            </div>

            {/* Back face */}
            <div
              style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
              className={`absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl border shadow-2xl ${finish.bg}`}
            >
              <div className="mt-6 h-9 w-full bg-black/55" aria-hidden="true" />
              <div className="px-5">
                <p className="text-[10px] opacity-60">Access pin</p>
                <div className="mt-1 flex items-center justify-between rounded-xl bg-black/15 px-3 py-2">
                  <span className="font-mono text-[15px] font-semibold tracking-widest tabular-nums">4204</span>
                  <button
                    type="button"
                    aria-label="Copy access pin"
                    onClick={copyCode}
                    className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold ${finish.accent}`}
                  >
                    {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>
              <div className="px-5 pb-4 text-[10px] opacity-60">
                Click card again to return to front
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="flex gap-1.5 rounded-full border border-[var(--border)] bg-[var(--sunken)] p-1">
        {FINISHES.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={finishId === f.id}
            onClick={() => setFinishId(f.id)}
            className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
              finishId === f.id ? 'bg-[var(--surface)] text-[var(--component-accent)] shadow-xs' : 'text-[var(--text-secondary)]'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
    </div>
  );
}
