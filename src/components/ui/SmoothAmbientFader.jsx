import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

const PRESETS = {
  quiet: { rain: 20, purr: 55, pages: 35, wind: 15 },
  storm: { rain: 90, purr: 40, pages: 20, wind: 85 },
  nap: { rain: 50, purr: 95, pages: 10, wind: 30 },
};

const CHANNELS = [
  { id: 'rain', label: 'Rain' },
  { id: 'purr', label: 'Purr' },
  { id: 'pages', label: 'Pages' },
  { id: 'wind', label: 'Wind' },
];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * SmoothAmbientFader — 4-channel soundscape mixer with custom vertical level
 * bars, mute toggles, master output readout, and instant mood presets.
 * Inspired by educlopez/smoothui (MIT).
 */
export default function SmoothAmbientFader({ className = '' }) {
  const [levels, setLevels] = useState(PRESETS.nap);
  const [muted, setMuted] = useState({});
  const [preset, setPreset] = useState('nap');

  const applyPreset = (key) => {
    setPreset(key);
    setLevels(PRESETS[key]);
    setMuted({});
  };

  const setChannel = (id, val) => {
    setPreset('');
    setLevels((prev) => ({ ...prev, [id]: val }));
  };

  const toggleMute = (id) => {
    setMuted((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const master = Math.round(
    CHANNELS.reduce((sum, ch) => sum + (muted[ch.id] ? 0 : levels[ch.id]), 0) / CHANNELS.length
  );

  return (
    <div className={`w-full max-w-[400px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${className}`}>
      <div className="flex items-center justify-between gap-2 pb-3">
        <div>
          <p className="text-[14px] font-semibold text-[var(--text-primary)]">Ambient Fader</p>
          <p className="font-mono text-[11px] tabular-nums text-[var(--text-secondary)]">
            Master output {master}%
          </p>
        </div>
        <div className="flex gap-1 rounded-xl bg-[var(--sunken)] p-0.5">
          {Object.keys(PRESETS).map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={preset === k}
              onClick={() => applyPreset(k)}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold capitalize transition-colors ${
                preset === k ? 'bg-[var(--surface)] text-[var(--component-accent)] shadow-xs' : 'text-[var(--text-secondary)]'
              } ${FOCUS}`}
            >
              {k}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3 rounded-2xl border border-[var(--border)] bg-[var(--elevated)] p-3.5">
        {CHANNELS.map((ch) => {
          const isMuted = Boolean(muted[ch.id]);
          const val = levels[ch.id];
          const activeVal = isMuted ? 0 : val;
          return (
            <div key={ch.id} className="flex flex-col items-center gap-2">
              <span className="font-mono text-[11px] font-semibold tabular-nums text-[var(--text-primary)]">
                {activeVal}%
              </span>
              <div className="relative flex h-[116px] w-7 items-end overflow-hidden rounded-full border border-[var(--border)] bg-[var(--sunken)] p-0.5">
                <div
                  aria-hidden="true"
                  className={`h-full w-full origin-bottom rounded-full transition-transform ${
                    isMuted ? 'bg-[var(--border-strong)]' : 'bg-[var(--component-accent)]'
                  }`}
                  style={{ transform: `scaleY(${Math.max(0.05, activeVal / 100)})` }}
                />
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={val}
                aria-label={`${ch.label} volume`}
                onChange={(e) => setChannel(ch.id, Number(e.target.value))}
                className={`h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[var(--border-strong)] accent-[var(--component-accent)] ${FOCUS}`}
              />
              <button
                type="button"
                aria-pressed={isMuted}
                aria-label={isMuted ? `Unmute ${ch.label}` : `Mute ${ch.label}`}
                onClick={() => toggleMute(ch.id)}
                className={`flex items-center gap-1 rounded-lg px-1.5 py-0.5 text-[11px] font-semibold transition-colors ${
                  isMuted ? 'text-[var(--text-subtle)]' : 'text-[var(--text-primary)]'
                } ${FOCUS}`}
              >
                {isMuted ? <VolumeX className="h-3 w-3" /> : <Volume2 className="h-3 w-3 text-[var(--component-accent)]" />}
                {ch.label}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
