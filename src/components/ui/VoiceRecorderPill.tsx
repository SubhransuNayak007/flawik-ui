import React, { useEffect, useState } from 'react';
import { Mic, Pause, Play, Square, Trash2 } from 'lucide-react';

export default function VoiceRecorderPill() {
  const [status, setStatus] = useState<'idle' | 'recording' | 'paused'>('idle');
  const [seconds, setSeconds] = useState(0);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (status !== 'recording') return;
    const secId = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    const waveId = window.setInterval(() => setTick((t) => t + 1), 160);
    return () => {
      window.clearInterval(secId);
      window.clearInterval(waveId);
    };
  }, [status]);

  const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');

  const bars = Array.from({ length: 14 }, (_, i) => {
    if (status === 'idle') return 20;
    if (status === 'paused') return 35 + ((i * 19) % 30);
    return 24 + Math.abs(Math.sin(tick * 0.65 + i * 0.72)) * 72;
  });

  return (
    <div className="inline-flex items-center gap-3 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2 shadow-sm">
      {status === 'idle' ? (
        <button
          type="button"
          onClick={() => {
            setSeconds(0);
            setStatus('recording');
          }}
          className="inline-flex items-center gap-2 rounded-full bg-[var(--component-accent-fill,#0071eb)] px-4 py-1.5 text-[13px] font-semibold text-white outline-none transition-transform active:scale-95 focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          <Mic className="h-4 w-4" aria-hidden="true" />
          <span>Record cat memo</span>
        </button>
      ) : (
        <>
          <button
            type="button"
            aria-label="Discard recording"
            onClick={() => {
              setStatus('idle');
              setSeconds(0);
            }}
            className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--text-secondary)] outline-none hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="flex h-7 items-center gap-[3px]" aria-hidden="true">
            {bars.map((pct, i) => (
              <span
                key={i}
                className="w-[3px] rounded-full transition-transform duration-150"
                style={{
                  height: '24px',
                  transform: `scaleY(${(pct / 100).toFixed(2)})`,
                  backgroundColor:
                    status === 'recording'
                      ? 'var(--component-accent, #007aff)'
                      : 'var(--border-strong)',
                }}
              />
            ))}
          </div>

          <span className="min-w-[44px] text-center text-[13px] font-semibold text-[var(--text-primary)]" style={{ fontVariantNumeric: 'tabular-nums' }}>
            {mins}:{secs}
          </span>

          <button
            type="button"
            aria-label={status === 'recording' ? 'Pause recording' : 'Resume recording'}
            onClick={() => setStatus(status === 'recording' ? 'paused' : 'recording')}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--sunken)] text-[var(--text-primary)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
          >
            {status === 'recording' ? <Pause className="h-3.5 w-3.5" aria-hidden="true" /> : <Play className="h-3.5 w-3.5" aria-hidden="true" />}
          </button>

          <button
            type="button"
            aria-label="Stop and save"
            onClick={() => setStatus('idle')}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
          >
            <Square className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </>
      )}
    </div>
  );
}
