'use client';

import { useEffect, useRef, useState } from 'react';
import { AlertCircle, Check, Loader2, RotateCw } from 'lucide-react';

const STAGES = {
  queued: { blur: 22, sat: 0.4, scale: 1.04, opacity: 0.5 },
  generating: { blur: 12, sat: 0.7, scale: 1.02, opacity: 0.82 },
  refining: { blur: 5, sat: 0.9, scale: 1.01, opacity: 0.94 },
  complete: { blur: 0, sat: 1, scale: 1, opacity: 1 },
  error: { blur: 2, sat: 0.2, scale: 1, opacity: 0.28 }
};
const DEFAULT_LABELS = {
  queued: 'Queued',
  generating: 'Developing',
  refining: 'Refining',
  complete: 'Ready',
  error: 'Failed'
};
const ACTIVE = new Set(['queued', 'generating', 'refining']);

const STYLE = `
@keyframes refine-frame-spin { to { transform: rotate(360deg); } }
@keyframes refine-frame-label { from { opacity: 0; filter: blur(2px); } }
@keyframes refine-frame-wait { 0%, 100% { opacity: 0.45; } 50% { opacity: 0.7; } }
@keyframes refine-frame-sweep { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
`;

export default function RbRefineFrame({
  status = 'generating',
  children,
  aspectRatio = '4 / 3',
  width = 320,
  radius = 16,
  background = 'var(--sunken, #F5F5F5)',
  color = 'var(--text-primary, #0A0A0A)',
  stageDuration = 400,
  sweep = true,
  showStatus = true,
  hideAfter = 1200,
  labels = DEFAULT_LABELS,
  retryLabel = 'Retry',
  onRetry,
  className = ''
}) {
  const stage = STAGES[status] ?? STAGES.generating;
  const text = { ...DEFAULT_LABELS, ...labels };
  const active = ACTIVE.has(status);
  const [chip, setChip] = useState(showStatus);
  const timer = useRef(undefined);

  useEffect(() => {
    clearTimeout(timer.current);
    if (!showStatus) {
      setChip(false);
      return undefined;
    }
    setChip(true);
    if (status === 'complete' && hideAfter > 0) {
      timer.current = setTimeout(() => setChip(false), hideAfter);
    }
    return () => clearTimeout(timer.current);
  }, [status, showStatus, hideAfter]);

  return (
    <div
      className={`group relative isolate overflow-hidden border border-[var(--border)] shadow-[0_1px_3px_rgba(0,0,0,0.08),0_12px_30px_-12px_rgba(0,0,0,0.2)] text-[12px] leading-none font-semibold [width:min(var(--rf-w),100%)] [aspect-ratio:var(--rf-aspect)] [border-radius:var(--rf-radius)] [background:var(--rf-bg)] [color:var(--rf-ink)] ${className}`}
      role="group"
      aria-label={text[status] ?? status}
      aria-busy={active || undefined}
      data-status={status}
      data-wait={status === 'queued' ? '' : undefined}
      style={{
        '--rf-w': `${width}px`,
        '--rf-aspect': aspectRatio,
        '--rf-radius': `${radius}px`,
        '--rf-bg': background,
        '--rf-ink': color,
        '--rf-stage': `${stageDuration}ms`,
        '--rf-blur': `${stage.blur}px`,
        '--rf-sat': stage.sat,
        '--rf-scale': stage.scale,
        '--rf-opacity': stage.opacity
      }}
    >
      <style>{STYLE}</style>
      <div
        className="absolute inset-0 [opacity:var(--rf-opacity)] [filter:blur(var(--rf-blur))_saturate(var(--rf-sat))] [transform:scale(var(--rf-scale))] [transition:opacity_var(--rf-stage)_cubic-bezier(0.23,1,0.32,1),filter_var(--rf-stage)_cubic-bezier(0.23,1,0.32,1),transform_var(--rf-stage)_cubic-bezier(0.23,1,0.32,1)] motion-reduce:[transition:opacity_var(--rf-stage)_ease] group-data-[wait]:[animation:refine-frame-wait_2.4s_ease-in-out_infinite] motion-reduce:[animation:none]"
        aria-hidden="true"
      >
        <div className="h-full w-full [&>*]:block [&>*]:h-full [&>*]:w-full [&>*]:object-cover">
          {children}
        </div>
      </div>
      {sweep && active ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="h-full w-full bg-[linear-gradient(105deg,transparent_30%,color-mix(in_srgb,var(--text-primary)_10%,transparent)_50%,transparent_70%)] [animation:refine-frame-sweep_1.8s_linear_infinite] motion-reduce:hidden" />
        </div>
      ) : null}
      {showStatus ? (
        <div
          data-hidden={!chip || undefined}
          className="pointer-events-none absolute bottom-2.5 left-2.5 inline-flex h-[30px] translate-y-0 items-center gap-1.5 rounded-[10px] border border-[var(--border)] pr-2.5 pl-2 opacity-100 backdrop-blur-[12px] shadow-[0_1px_4px_rgba(0,0,0,0.1)] data-[hidden]:opacity-0 motion-safe:data-[hidden]:translate-y-1 [background:color-mix(in_srgb,var(--surface)_88%,transparent)] [transition:opacity_200ms_ease,transform_200ms_cubic-bezier(0.23,1,0.32,1)] motion-reduce:[transition:opacity_200ms_ease]"
          aria-hidden="true"
        >
          <span
            className="inline-flex text-[var(--text-secondary)] data-[kind=spin]:[animation:refine-frame-spin_1.1s_linear_infinite] data-[kind=complete]:text-[var(--component-accent,#007AFF)] data-[kind=error]:text-[var(--text-primary)] motion-reduce:data-[kind=spin]:[animation:none]"
            data-kind={active ? 'spin' : status}
          >
            {status === 'complete' ? (
              <Check size={14} strokeWidth={2.5} />
            ) : status === 'error' ? (
              <AlertCircle size={14} strokeWidth={2.2} />
            ) : (
              <Loader2 size={14} strokeWidth={2.2} />
            )}
          </span>
          <span key={status} className="motion-safe:[animation:refine-frame-label_200ms_ease_both]">
            {text[status] ?? status}
          </span>
        </div>
      ) : null}
      {status === 'error' && onRetry ? (
        <button
          type="button"
          className="absolute top-1/2 left-1/2 inline-flex h-8 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center gap-1.5 rounded-[10px] border border-[var(--border-strong)] pr-3.5 pl-3 text-[13px] font-semibold outline-none bg-[var(--surface)] text-[var(--text-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] [transition:transform_160ms_cubic-bezier(0.23,1,0.32,1),background-color_150ms_ease] active:scale-[0.96] hover:bg-[var(--sunken)]"
          onClick={onRetry}
        >
          <RotateCw size={13} strokeWidth={2.2} />
          <span>{retryLabel}</span>
        </button>
      ) : null}
      <span className="sr-only" role="status">
        {text[status] ?? status}
      </span>
    </div>
  );
}
