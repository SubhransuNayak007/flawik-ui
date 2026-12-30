import React, { useMemo, useState } from 'react';
import { Check, Copy, Moon, Sun } from 'lucide-react';

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * InteractiveTokenWorkbench — live design-token sandbox tuning radius, padding,
 * preview polarity, and accent weight while emitting copyable CSS variables.
 */
export default function InteractiveTokenWorkbench({ className = '' }) {
  const [radius, setRadius] = useState(18);
  const [pad, setPad] = useState(20);
  const [darkPreview, setDarkPreview] = useState(false);
  const [weight, setWeight] = useState(600);
  const [copied, setCopied] = useState(false);

  const cssVars = useMemo(
    () =>
      `:root { --card-radius: ${radius}px; --card-pad: ${pad}px; --head-weight: ${weight}; --accent: ${
        darkPreview ? '#4DA3FF' : '#007AFF'
      }; }`,
    [radius, pad, darkPreview, weight]
  );

  const handleCopy = () => {
    if (navigator.clipboard) navigator.clipboard.writeText(cssVars).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  const previewBg = darkPreview ? '#0A0A0A' : '#FFFFFF';
  const previewInk = darkPreview ? '#FAFAFA' : '#0A0A0A';
  const previewMuted = darkPreview ? '#A3A3A3' : '#525252';
  const previewBorder = darkPreview ? '#262626' : '#E5E5E5';
  const previewAccent = darkPreview ? '#4DA3FF' : '#007AFF';

  return (
    <div className={`w-full max-w-[460px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${className}`}>
      <div className="flex items-center justify-between pb-3">
        <div>
          <p className="text-[14px] font-semibold text-[var(--text-primary)]">Token Workbench</p>
          <p className="text-[11px] text-[var(--text-secondary)]">Tune live tokens and copy CSS output</p>
        </div>
        <button
          type="button"
          onClick={() => setDarkPreview((d) => !d)}
          aria-label="Toggle preview polarity"
          className={`flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--sunken)] px-2.5 py-1.5 text-[11px] font-semibold text-[var(--text-primary)] ${FOCUS}`}
        >
          {darkPreview ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          {darkPreview ? 'Light' : 'Dark'}
        </button>
      </div>

      <div
        className="flex items-center justify-center rounded-2xl border border-[var(--border)] p-5 transition-colors"
        style={{ backgroundColor: darkPreview ? '#171717' : '#F5F5F5' }}
      >
        <div
          className="w-full max-w-[290px] border transition-colors"
          style={{
            backgroundColor: previewBg,
            borderColor: previewBorder,
            borderRadius: `${radius}px`,
            padding: `${pad}px`,
          }}
        >
          <p className="text-[11px]" style={{ color: previewAccent, fontWeight: 600 }}>
            Preview specimen
          </p>
          <h3 className="mt-1 text-[17px] leading-snug tracking-[-0.02em]" style={{ color: previewInk, fontWeight: weight }}>
            Sunbeam reading bench
          </h3>
          <p className="mt-1.5 text-[12px] leading-relaxed" style={{ color: previewMuted }}>
            Radius, padding, and heading weight update live from semantic CSS custom properties.
          </p>
          <button
            type="button"
            className={`mt-3 px-3.5 py-1.5 text-[12px] font-semibold text-white transition-transform active:scale-95 ${FOCUS}`}
            style={{
              backgroundColor: '#0071EB',
              borderRadius: `${Math.max(6, Math.round(radius * 0.6))}px`,
            }}
          >
            Apply tokens
          </button>
        </div>
      </div>

      <div className="mt-3.5 space-y-2.5">
        {[
          { id: 'tok-radius', label: 'Radius', val: radius, min: 4, max: 32, unit: 'px', set: setRadius },
          { id: 'tok-pad', label: 'Padding', val: pad, min: 10, max: 30, unit: 'px', set: setPad },
        ].map((ctrl) => (
          <label key={ctrl.id} htmlFor={ctrl.id} className="grid grid-cols-[68px_minmax(0,1fr)_42px] items-center gap-2.5">
            <span className="text-[12px] text-[var(--text-secondary)]">{ctrl.label}</span>
            <input
              id={ctrl.id}
              type="range"
              min={ctrl.min}
              max={ctrl.max}
              value={ctrl.val}
              onChange={(e) => ctrl.set(Number(e.target.value))}
              className={`h-1.5 cursor-pointer appearance-none rounded-full bg-[var(--sunken)] accent-[var(--component-accent)] ${FOCUS}`}
            />
            <span className="text-right font-mono text-[11px] tabular-nums text-[var(--text-primary)]">
              {ctrl.val}
              {ctrl.unit}
            </span>
          </label>
        ))}

        <div className="grid grid-cols-[68px_minmax(0,1fr)] items-center gap-2.5">
          <span className="text-[12px] text-[var(--text-secondary)]">Weight</span>
          <div className="flex gap-1.5">
            {[400, 600, 700].map((w) => (
              <button
                key={w}
                type="button"
                aria-pressed={weight === w}
                onClick={() => setWeight(w)}
                className={`flex-1 rounded-lg px-2 py-1 font-mono text-[11px] font-semibold transition-colors ${
                  weight === w
                    ? 'bg-[var(--component-accent-fill)] text-white'
                    : 'bg-[var(--sunken)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                } ${FOCUS}`}
              >
                {w}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-3.5 flex items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--sunken)] px-3 py-2">
        <code className="truncate font-mono text-[10px] text-[var(--text-secondary)]">{cssVars}</code>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy generated CSS variables"
          className={`flex shrink-0 items-center gap-1 rounded-lg bg-[var(--surface)] px-2 py-1 text-[11px] font-semibold text-[var(--text-primary)] hover:text-[var(--component-accent)] ${FOCUS}`}
        >
          {copied ? <Check className="h-3 w-3 text-[var(--component-accent)]" /> : <Copy className="h-3 w-3" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
    </div>
  );
}
