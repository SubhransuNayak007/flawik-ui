import React, { useState } from 'react';
import { Bell, Check, Search } from 'lucide-react';
import { resolveTokenRef } from './designTokens';

/**
 * BrandSpecimenSandbox — renders a live, interactive mini UI system
 * (buttons with real hover state, input, toggle, badge, card, metric)
 * strictly styled with the active brand's measured DESIGN.md tokens.
 */
export default function BrandSpecimenSandbox({ brand }) {
  const [hoverPrimary, setHoverPrimary] = useState(false);
  const [hoverOutline, setHoverOutline] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const [query, setQuery] = useState('');
  const [saved, setSaved] = useState(false);

  if (!brand) return null;
  const p = brand.preview || {};
  const comps = brand.components || {};
  const primary = comps['button-primary'] || {};
  const primaryHover = comps['button-primary-hover'] || {};
  const outline = comps['button-outline'] || {};
  const outlineHover = comps['button-outline-hover'] || {};
  const input = comps['input-field'] || {};

  const radius = resolveTokenRef(primary.rounded, brand) || p.radius || '8px';
  const cardRadius = brand.rounded?.lg || p.radius || '12px';
  const inputRadius = resolveTokenRef(input.rounded, brand) || p.radius || '8px';
  const primaryBg = hoverPrimary && primaryHover.backgroundColor ? primaryHover.backgroundColor : primary.backgroundColor || p.accent;
  const primaryFg = primary.textColor || p.onAccent;
  const outlineBg = outline.backgroundColor || p.surface;
  const outlineFg = hoverOutline && outlineHover.textColor ? outlineHover.textColor : outline.textColor || p.text;

  return (
    <div
      className="flex flex-col gap-4 border p-5 sm:p-6"
      style={{
        backgroundColor: p.bg,
        borderColor: p.border,
        borderRadius: cardRadius,
        color: p.text,
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[12px] font-medium" style={{ color: p.muted }}>
            Live token sandbox
          </p>
          <p className="text-[17px] font-semibold tracking-[-0.02em]" style={{ color: p.text }}>
            Interactive UI rendered as {brand.name}
          </p>
        </div>
        <span
          className="inline-flex h-7 items-center px-3 text-[11.5px] font-semibold"
          style={{
            backgroundColor: p.surface,
            border: `1px solid ${p.border}`,
            color: p.text,
            borderRadius: '999px',
          }}
        >
          {brand.theme === 'dark' ? 'Dark tokens' : 'Light tokens'}
        </span>
      </div>

      {/* Measured controls row */}
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onMouseEnter={() => setHoverPrimary(true)}
          onMouseLeave={() => setHoverPrimary(false)}
          onClick={() => {
            setSaved(true);
            setTimeout(() => setSaved(false), 1200);
          }}
          className="inline-flex cursor-pointer items-center gap-1.5 px-4 text-[13px] font-semibold transition-colors"
          style={{
            backgroundColor: primaryBg,
            color: primaryFg,
            borderRadius: radius,
            height: primary.height || '38px',
          }}
        >
          {saved && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
          {saved ? 'Saved' : 'Primary action'}
        </button>

        <button
          type="button"
          onMouseEnter={() => setHoverOutline(true)}
          onMouseLeave={() => setHoverOutline(false)}
          className="inline-flex cursor-pointer items-center px-4 text-[13px] font-semibold transition-colors"
          style={{
            backgroundColor: outlineBg,
            color: outlineFg,
            border: `1px solid ${p.border}`,
            borderRadius: resolveTokenRef(outline.rounded, brand) || radius,
            height: outline.height || '38px',
          }}
        >
          Secondary
        </button>

        <button
          type="button"
          role="switch"
          aria-checked={enabled}
          aria-label="Preview toggle"
          onClick={() => setEnabled((v) => !v)}
          className="ml-auto inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors"
          style={{
            backgroundColor: enabled ? p.accent : p.border,
          }}
        >
          <span
            className="h-6 w-6 rounded-full shadow-xs transition-transform"
            style={{
              backgroundColor: enabled ? p.onAccent : p.surface,
              transform: enabled ? 'translateX(20px)' : 'translateX(0px)',
            }}
          />
        </button>
      </div>

      {/* Measured input + mini surface card */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div
          className="flex h-10 items-center gap-2 border px-3"
          style={{
            backgroundColor: p.surface,
            borderColor: p.border,
            borderRadius: inputRadius,
          }}
        >
          <Search className="h-3.5 w-3.5 shrink-0" style={{ color: p.muted }} aria-hidden="true" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search in ${brand.name}…`}
            aria-label={`Sample input styled like ${brand.name}`}
            className="w-full bg-transparent text-[13px] focus-visible:outline-none"
            style={{ color: input.textColor || p.text }}
          />
        </div>

        <div
          className="flex items-center justify-between gap-3 border px-3.5 py-2"
          style={{
            backgroundColor: p.surface,
            borderColor: p.border,
            borderRadius: cardRadius,
          }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <Bell className="h-4 w-4 shrink-0" style={{ color: p.accent }} aria-hidden="true" />
            <span className="truncate text-[12.5px] font-semibold" style={{ color: p.text }}>
              {enabled ? 'Alerts active' : 'Alerts muted'}
            </span>
          </div>
          <span className="font-mono text-[11px] tabular-nums" style={{ color: p.muted }}>
            {brand.colorCount || Object.keys(brand.colors || {}).length} roles
          </span>
        </div>
      </div>
    </div>
  );
}
