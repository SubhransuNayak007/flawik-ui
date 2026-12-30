import React, { useState } from 'react';
import { Check, ChevronDown, Copy, GitBranch } from 'lucide-react';

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] focus-visible:ring-inset';

/**
 * GlassButtonGroupSplit — split action groups, branch-text readout group,
 * and three size tiers (sm / md / lg) sharing one liquid glass body.
 * Adapted from bilalgursen/liquid-glass (MIT).
 */
export default function GlassButtonGroupSplit({ className = '' }) {
  const [followed, setFollowed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [size, setSize] = useState('md');
  const [menuOpen, setMenuOpen] = useState(false);

  const heightCls = { sm: 'h-8 text-[12px]', md: 'h-10 text-[13px]', lg: 'h-12 text-[14px]' }[size];

  const copyBranch = () => {
    navigator.clipboard?.writeText('main').catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className={`flex w-full max-w-[440px] flex-col items-center gap-5 ${className}`}>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <div className="relative">
          <div
            role="group"
            aria-label="Follow split button"
            className="inline-flex items-stretch overflow-hidden rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/80 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.48),0_12px_26px_-14px_rgba(0,0,0,0.4)]"
          >
            <button
              type="button"
              onClick={() => setFollowed((f) => !f)}
              className={`cursor-pointer px-4 font-semibold transition-colors ${heightCls} ${
                followed ? 'bg-[var(--component-accent-fill,#0071eb)] text-white' : 'text-[var(--text-primary)] hover:bg-[var(--sunken)]'
              } ${FOCUS}`}
            >
              {followed ? 'Following' : 'Follow'}
            </button>
            <span aria-hidden="true" className="w-px bg-[var(--border-strong)]" />
            <button
              type="button"
              aria-label="Follow options"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
              className={`cursor-pointer px-3 text-[var(--text-primary)] hover:bg-[var(--sunken)] ${heightCls} ${FOCUS}`}
            >
              <ChevronDown className={`h-4 w-4 transition-transform ${menuOpen ? 'rotate-180' : ''}`} />
            </button>
          </div>
          {menuOpen && (
            <div className="absolute right-0 top-full z-20 mt-2 w-40 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)]/92 p-1 shadow-xl backdrop-blur-xl">
              {['Mute updates', 'Add to list', 'Share profile'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className={`block w-full cursor-pointer rounded-xl px-3 py-1.5 text-left text-[12px] font-semibold text-[var(--text-primary)] hover:bg-[var(--sunken)] ${FOCUS}`}
                >
                  {opt}
                </button>
              ))}
            </div>
          )}
        </div>

        <div
          role="group"
          aria-label="Branch info"
          className="inline-flex items-stretch overflow-hidden rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/80 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.48),0_12px_26px_-14px_rgba(0,0,0,0.4)]"
        >
          <span className={`inline-flex items-center gap-1.5 px-3.5 font-mono font-semibold text-[var(--text-secondary)] ${heightCls}`}>
            <GitBranch className="h-3.5 w-3.5" />
            main
          </span>
          <span aria-hidden="true" className="w-px bg-[var(--border-strong)]" />
          <button
            type="button"
            onClick={copyBranch}
            className={`inline-flex cursor-pointer items-center gap-1.5 px-3.5 font-semibold text-[var(--text-primary)] hover:bg-[var(--sunken)] ${heightCls} ${FOCUS}`}
          >
            {copied ? <Check className="h-3.5 w-3.5 text-[var(--component-accent,#007aff)]" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--sunken)] p-1">
        {['sm', 'md', 'lg'].map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={size === s}
            onClick={() => setSize(s)}
            className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] font-semibold uppercase transition-colors ${
              size === s ? 'bg-[var(--surface)] text-[var(--component-accent,#007aff)] shadow-xs' : 'text-[var(--text-secondary)]'
            } ${FOCUS}`}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
