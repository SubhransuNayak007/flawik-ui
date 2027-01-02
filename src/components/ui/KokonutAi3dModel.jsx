import React, { useState } from 'react';
import { Box, Sparkles } from 'lucide-react';

const PRESETS = [
  { id: 'vase', label: 'Fluted Vase', rings: [18, 28, 34, 24, 16, 22] },
  { id: 'bowl', label: 'Cat Water Bowl', rings: [26, 38, 42, 40, 36] },
  { id: 'carafe', label: 'Tall Carafe', rings: [24, 32, 22, 14, 14, 18] },
];

/**
 * KokonutAi3dModel — interactive 3D lathe silhouette preview with preset prompts and drag-to-orbit.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAi3dModel({ className = '' }) {
  const [presetIdx, setPresetIdx] = useState(0);
  const [yaw, setYaw] = useState(18);
  const preset = PRESETS[presetIdx];

  return (
    <div className={`w-full max-w-[340px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-[12px] font-semibold text-[var(--text-primary)]">
          <Box className="h-4 w-4 text-[var(--component-accent,#007aff)]" aria-hidden="true" />
          <span>{preset.label}</span>
        </div>
        <span className="text-[11px] text-[var(--text-subtle)] tabular-nums">{yaw}° orbit</span>
      </div>

      <div
        onPointerMove={(e) => {
          if (e.buttons !== 1) return;
          setYaw((y) => (y + e.movementX) % 360);
        }}
        className="mt-3 flex h-[150px] cursor-ew-resize items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--sunken)] select-none"
      >
        <svg width="160" height="130" viewBox="0 0 160 130" aria-hidden="true">
          {preset.rings.map((r, i) => {
            const y = 108 - i * (84 / (preset.rings.length - 1));
            const ry = Math.max(4, r * 0.28);
            const isRim = i === preset.rings.length - 1;
            return (
              <ellipse
                key={i}
                cx="80"
                cy={y}
                rx={r}
                ry={ry}
                fill="none"
                stroke={isRim ? 'var(--component-accent, #007aff)' : 'var(--text-primary)'}
                strokeWidth={isRim ? 2 : 1.25}
                opacity={0.35 + (i / preset.rings.length) * 0.65}
              />
            );
          })}
        </svg>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {PRESETS.map((p, i) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPresetIdx(i)}
            className={`inline-flex h-7 cursor-pointer items-center gap-1 rounded-full px-2.5 text-[11px] font-semibold transition-colors ${
              i === presetIdx
                ? 'bg-[var(--component-accent-fill,#0071eb)] text-white'
                : 'bg-[var(--sunken)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            {p.label}
          </button>
        ))}
      </div>
    </div>
  );
}
