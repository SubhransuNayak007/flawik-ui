import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, Pause, Play, RotateCcw } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';

const PRESETS = {
  cobalt: { label: 'Cobalt Tide', speed: 1.0, turb: 1.25, contrast: 1.15, bias: 0.56 },
  monolith: { label: 'Monolith', speed: 0.65, turb: 0.85, contrast: 1.35, bias: 0.22 },
  aurora: { label: 'Aurora Ink', speed: 1.35, turb: 1.75, contrast: 1.05, bias: 0.72 },
  ripples: { label: 'Ripples', speed: 1.6, turb: 2.2, contrast: 1.28, bias: 0.48 },
};

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface)]';

/**
 * ShaderMeshPlayground — interactive Canvas 2D fluid-interference field editor
 * using Flawik monochrome neutrals and the single blue accent.
 */
export default function ShaderMeshPlayground({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const canvasRef = useRef(null);
  const [preset, setPreset] = useState('cobalt');
  const [speed, setSpeed] = useState(PRESETS.cobalt.speed);
  const [turb, setTurb] = useState(PRESETS.cobalt.turb);
  const [contrast, setContrast] = useState(PRESETS.cobalt.contrast);
  const [playing, setPlaying] = useState(!reduceMotion);
  const [copied, setCopied] = useState(false);

  const paramsRef = useRef({ speed, turb, contrast, bias: PRESETS.cobalt.bias, playing });
  useEffect(() => {
    paramsRef.current = { speed, turb, contrast, bias: PRESETS[preset].bias, playing };
  }, [speed, turb, contrast, preset, playing]);

  const applyPreset = (key) => {
    const p = PRESETS[key];
    setPreset(key);
    setSpeed(p.speed);
    setTurb(p.turb);
    setContrast(p.contrast);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const W = 192;
    const H = 104;
    canvas.width = W;
    canvas.height = H;
    const img = ctx.createImageData(W, H);
    const data = img.data;

    let raf = 0;
    let t = 1.4;
    let last = performance.now();

    const drawFrame = (time) => {
      const { turb: tb, contrast: ct, bias } = paramsRef.current;
      const sx = 0.022 * tb;
      const sy = 0.032 * tb;
      for (let y = 0; y < H; y++) {
        const ny = y * sy;
        for (let x = 0; x < W; x++) {
          const nx = x * sx;
          const w1 = Math.sin(nx + time * 0.9 + Math.cos(ny * 1.4 - time * 0.6));
          const w2 = Math.cos(ny * 1.25 - time * 0.7 + Math.sin(nx * 1.3 + time * 0.45));
          const w3 = Math.sin((nx + ny) * 0.95 + time * 0.55);
          let v = (w1 + w2 + w3) / 3;
          v = 0.5 + 0.5 * v;
          v = Math.max(0, Math.min(1, (v - 0.5) * ct + 0.5));

          // Pure monochrome ink (#0A0A0A -> #171717 -> #E5E5E5) blended with #007AFF / #4DA3FF accent
          const blueMix = Math.max(0, Math.min(1, (v - (1 - bias)) * 2.1));
          const base = 14 + v * 150;
          const r = Math.round(base * (1 - blueMix) + 12 * blueMix);
          const g = Math.round(base * (1 - blueMix) + 122 * blueMix);
          const b = Math.round(base * (1 - blueMix) + 255 * blueMix);

          const idx = (y * W + x) * 4;
          data[idx] = r;
          data[idx + 1] = g;
          data[idx + 2] = b;
          data[idx + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
    };

    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (paramsRef.current.playing && !reduceMotion) {
        t += dt * paramsRef.current.speed;
      }
      drawFrame(t);
      if (!reduceMotion) {
        raf = requestAnimationFrame(tick);
      }
    };

    drawFrame(t);
    if (!reduceMotion) {
      raf = requestAnimationFrame(tick);
    }
    return () => cancelAnimationFrame(raf);
  }, [reduceMotion]);

  const tokenCss = useMemo(
    () => `--mesh-speed: ${speed.toFixed(2)}; --mesh-turb: ${turb.toFixed(2)}; --mesh-contrast: ${contrast.toFixed(2)};`,
    [speed, turb, contrast]
  );

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(tokenCss).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div className={`w-full max-w-[460px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${className}`}>
      <div className="flex items-center justify-between gap-2 pb-3">
        <div>
          <p className="text-[14px] font-semibold text-[var(--text-primary)]">Shader Mesh Playground</p>
          <p className="text-[12px] text-[var(--text-secondary)]">Live interference field tuned with neutral ink and blue</p>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause shader' : 'Play shader'}
            className={`flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--sunken)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] ${FOCUS}`}
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => applyPreset('cobalt')}
            aria-label="Reset parameters"
            className={`flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--sunken)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] ${FOCUS}`}
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[#0A0A0A]">
        <canvas
          ref={canvasRef}
          aria-label="Live animated monochrome and blue mesh gradient"
          className="block h-[180px] w-full"
          style={{ imageRendering: 'auto' }}
        />
        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl bg-[#0A0A0A]/70 px-3 py-1.5 backdrop-blur-md">
          <span className="text-[12px] font-semibold text-white">{PRESETS[preset].label}</span>
          <span className="font-mono text-[11px] tabular-nums text-white/80">
            {speed.toFixed(1)}x / {turb.toFixed(1)}t
          </span>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-4 gap-1.5">
        {Object.entries(PRESETS).map(([key, p]) => {
          const active = preset === key;
          return (
            <button
              key={key}
              type="button"
              aria-pressed={active}
              onClick={() => applyPreset(key)}
              className={`rounded-xl px-2 py-1.5 text-[11px] font-semibold transition-colors ${
                active
                  ? 'bg-[var(--component-accent-fill)] text-white'
                  : 'bg-[var(--sunken)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              } ${FOCUS}`}
            >
              {p.label.split(' ')[0]}
            </button>
          );
        })}
      </div>

      <div className="mt-3.5 space-y-2.5">
        {[
          { id: 'mesh-speed', label: 'Speed', value: speed, min: 0.2, max: 2.5, step: 0.05, set: setSpeed },
          { id: 'mesh-turb', label: 'Turbulence', value: turb, min: 0.4, max: 2.8, step: 0.05, set: setTurb },
          { id: 'mesh-contrast', label: 'Contrast', value: contrast, min: 0.7, max: 1.8, step: 0.05, set: setContrast },
        ].map((ctrl) => (
          <label key={ctrl.id} htmlFor={ctrl.id} className="grid grid-cols-[78px_minmax(0,1fr)_38px] items-center gap-2.5">
            <span className="text-[12px] text-[var(--text-secondary)]">{ctrl.label}</span>
            <input
              id={ctrl.id}
              type="range"
              min={ctrl.min}
              max={ctrl.max}
              step={ctrl.step}
              value={ctrl.value}
              onChange={(e) => ctrl.set(Number(e.target.value))}
              className={`h-1.5 cursor-pointer appearance-none rounded-full bg-[var(--sunken)] accent-[var(--component-accent)] ${FOCUS}`}
            />
            <span className="text-right font-mono text-[11px] tabular-nums text-[var(--text-primary)]">
              {ctrl.value.toFixed(2)}
            </span>
          </label>
        ))}
      </div>

      <div className="mt-3.5 flex items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--sunken)] px-3 py-2">
        <code className="truncate font-mono text-[10px] text-[var(--text-secondary)]">{tokenCss}</code>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy mesh CSS tokens"
          className={`flex shrink-0 items-center gap-1 rounded-lg bg-[var(--surface)] px-2 py-1 text-[11px] font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--component-accent)] ${FOCUS}`}
        >
          {copied ? <Check className="h-3 w-3 text-[var(--component-accent)]" /> : <Copy className="h-3 w-3" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
    </div>
  );
}
