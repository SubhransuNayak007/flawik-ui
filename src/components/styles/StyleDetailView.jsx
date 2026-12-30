import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  GitCompareArrows,
  Terminal,
} from 'lucide-react';
import BrandSpecimenSandbox from './BrandSpecimenSandbox';
import DesignMdReader from './DesignMdReader';
import {
  buildAgentPrompt,
  buildContrastPairs,
  buildTailwindV4Theme,
  buildW3CTokensJson,
  groupColorTokens,
  isLightColor,
  resolveTokenRef,
} from './designTokens';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'colors', label: 'Colors & WCAG' },
  { id: 'typography', label: 'Typography' },
  { id: 'components', label: 'Components' },
  { id: 'export', label: 'Export' },
  { id: 'markdown', label: 'DESIGN.md' },
];

const EXPORT_FORMATS = [
  { id: 'css', label: 'CSS variables', filename: (host) => `${host}-tokens.css` },
  { id: 'tailwind', label: 'Tailwind v4 @theme', filename: (host) => `${host}-theme.css` },
  { id: 'w3c', label: 'W3C JSON', filename: (host) => `${host}-tokens.json` },
  { id: 'prompt', label: 'AI prompt', filename: (host) => `${host}-prompt.md` },
];

function MeasuredComponentPreview({ name, spec, brand }) {
  const [hovered, setHovered] = useState(false);
  const p = brand?.preview || {};
  const comps = brand?.components || {};
  const hoverSpec = comps[`${name}-hover`] || {};

  const bg = (hovered && hoverSpec.backgroundColor) || spec.backgroundColor || (name.includes('ghost') || name.includes('link') ? 'transparent' : p.surface);
  const fg = (hovered && hoverSpec.textColor) || spec.textColor || p.text;
  const radius = resolveTokenRef(spec.rounded, brand) || p.radius || '8px';
  const typo = typeof spec.typography === 'string' && spec.typography.startsWith('{typography.')
    ? brand?.typography?.[spec.typography.slice(12, -1)]
    : null;

  const isLightStage = isLightColor(bg === 'transparent' ? p.bg : bg);
  const stageBg = name.includes('ghost') && fg && isLightColor(fg) ? '#141414' : p.bg;

  if (name.startsWith('input')) {
    return (
      <div
        className="flex min-h-[76px] items-center justify-center rounded-2xl border border-[var(--border)] p-4"
        style={{ backgroundColor: p.bg }}
      >
        <input
          type="text"
          readOnly
          value="Whiskers library"
          aria-label={`${brand.name} measured ${name} preview`}
          className="h-10 w-full max-w-[260px] border text-[13px] focus-visible:outline-none"
          style={{
            backgroundColor: p.surface,
            color: fg,
            borderColor: p.border,
            borderRadius: radius,
            padding: spec.padding || '0px 12px',
            fontSize: typo?.fontSize || '14px',
            fontWeight: typo?.fontWeight || 400,
          }}
        />
      </div>
    );
  }

  if (name === 'link') {
    return (
      <div
        className="flex min-h-[76px] items-center justify-center rounded-2xl border border-[var(--border)] p-4"
        style={{ backgroundColor: stageBg }}
      >
        <span
          className="cursor-default underline underline-offset-4"
          style={{
            color: fg,
            fontSize: typo?.fontSize || '14px',
            fontWeight: typo?.fontWeight || 500,
          }}
        >
          Read the catalog notes
        </span>
      </div>
    );
  }

  return (
    <div
      className="flex min-h-[76px] items-center justify-center rounded-2xl border border-[var(--border)] p-4"
      style={{ backgroundColor: stageBg }}
    >
      <button
        type="button"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="inline-flex cursor-pointer items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        style={{
          backgroundColor: bg,
          color: fg,
          borderRadius: radius,
          padding: spec.padding || '0px 18px',
          height: spec.height || '40px',
          border: name.includes('outline')
            ? `1px solid ${p.border}`
            : name.includes('ghost')
              ? `1px solid ${fg || p.border}`
              : 'none',
          fontSize: typo?.fontSize || '14px',
          fontWeight: typo?.fontWeight || 500,
          letterSpacing: typo?.letterSpacing || 'normal',
          boxShadow: isLightStage && bg === 'transparent' ? 'none' : undefined,
        }}
      >
        {hovered && Object.keys(hoverSpec).length > 0 ? 'Hover state' : name.replace(/-/g, ' ')}
      </button>
    </div>
  );
}

export default function StyleDetailView({
  brand,
  theme = 'dark',
  onBack,
  onPrev,
  onNext,
  prevBrand,
  nextBrand,
  positionLabel,
  isCompared = false,
  onToggleCompare,
}) {
  const dark = theme !== 'light';
  const [tab, setTab] = useState('overview');
  const [exportFormat, setExportFormat] = useState('css');
  const [sampleText, setSampleText] = useState('Quiet cat library');
  const [copied, setCopied] = useState('');
  const [failedImgHost, setFailedImgHost] = useState('');

  const imgFailed = failedImgHost === brand?.host;
  const p = brand?.preview || {};

  const contrastPairs = useMemo(() => buildContrastPairs(brand), [brand]);
  const colorGroups = useMemo(() => groupColorTokens(brand?.colors || {}), [brand]);
  const typeEntries = useMemo(() => Object.entries(brand?.typography || {}), [brand]);
  const roundedEntries = useMemo(() => Object.entries(brand?.rounded || {}), [brand]);
  const spacingEntries = useMemo(() => Object.entries(brand?.spacing || {}), [brand]);
  const componentEntries = useMemo(
    () => Object.entries(brand?.components || {}).filter(([k]) => !k.endsWith('-hover')),
    [brand],
  );

  const exportOutputs = useMemo(() => {
    if (!brand) return { css: '', tailwind: '', w3c: '', prompt: '' };
    return {
      css: brand.cssVars || '',
      tailwind: buildTailwindV4Theme(brand),
      w3c: buildW3CTokensJson(brand),
      prompt: buildAgentPrompt(brand),
    };
  }, [brand]);

  const curlCmd = brand ? `curl -o DESIGN.md ${brand.rawUrl}` : '';

  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target?.isContentEditable) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'ArrowLeft' && onPrev) {
        e.preventDefault();
        onPrev();
      } else if (e.key === 'ArrowRight' && onNext) {
        e.preventDefault();
        onNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onPrev, onNext]);

  const copyText = (key, text) => {
    if (!text) return;
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(key);
      setTimeout(() => setCopied((prev) => (prev === key ? '' : prev)), 1600);
    }).catch(() => {});
  };

  const downloadFile = (filename, content, mime = 'text/plain;charset=utf-8') => {
    if (!content) return;
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  if (!brand) return null;

  const btnCls =
    'border-[var(--border-strong)] bg-[var(--elevated)] text-[var(--text-primary)] hover:bg-[var(--sunken)]';
  const cardCls =
    'border-[var(--border)] bg-[var(--surface)]';

  const activeExportMeta = EXPORT_FORMATS.find((f) => f.id === exportFormat) || EXPORT_FORMATS[0];
  const activeExportContent = exportOutputs[exportFormat] || '';

  return (
    <div className="mx-auto flex w-full max-w-[1080px] flex-col gap-6 pb-20">
      {/* Top action & navigation bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            className={`inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-full border px-4 py-1.5 text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${btnCls}`}
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All styles
          </button>

          {(onPrev || onNext) && (
            <div className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] p-0.5">
              <button
                type="button"
                onClick={onPrev}
                disabled={!onPrev}
                title={prevBrand ? `Previous: ${prevBrand.name} (←)` : 'Previous brand'}
                aria-label={prevBrand ? `Previous style: ${prevBrand.name}` : 'Previous style'}
                className="grid h-8 w-8 cursor-pointer place-items-center rounded-full text-[var(--text-primary)] transition-colors hover:bg-[var(--elevated)] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              {positionLabel && (
                <span className="px-2 font-mono text-[11.5px] tabular-nums text-[var(--text-subtle)]">
                  {positionLabel}
                </span>
              )}
              <button
                type="button"
                onClick={onNext}
                disabled={!onNext}
                title={nextBrand ? `Next: ${nextBrand.name} (→)` : 'Next brand'}
                aria-label={nextBrand ? `Next style: ${nextBrand.name}` : 'Next style'}
                className="grid h-8 w-8 cursor-pointer place-items-center rounded-full text-[var(--text-primary)] transition-colors hover:bg-[var(--elevated)] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onToggleCompare && (
            <button
              type="button"
              onClick={() => onToggleCompare(brand.host)}
              aria-pressed={isCompared}
              className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                isCompared
                  ? 'border-[var(--component-accent,#007aff)] bg-[var(--component-accent-fill,#0071eb)] text-white'
                  : btnCls
              }`}
            >
              <GitCompareArrows className="h-3.5 w-3.5" aria-hidden="true" />
              {isCompared ? 'Pinned' : 'Compare'}
            </button>
          )}
          <button
            type="button"
            onClick={() => copyText('md', brand.markdown)}
            className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full bg-[var(--component-accent-fill,#0071eb)] px-4 py-1.5 text-[12.5px] font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
          >
            {copied === 'md' ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
            {copied === 'md' ? 'DESIGN.md copied' : 'Copy DESIGN.md'}
          </button>
          <button
            type="button"
            onClick={() => downloadFile(`${brand.host}-DESIGN.md`, brand.markdown, 'text/markdown;charset=utf-8')}
            aria-label="Download DESIGN.md"
            className={`grid h-[38px] w-[38px] cursor-pointer place-items-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${btnCls}`}
          >
            <Download className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Header */}
      <header className="min-w-0">
        <div className="mb-2 flex flex-wrap items-center gap-2 text-[12px]">
          <span className={`rounded-full border px-2.5 py-0.5 font-medium ${cardCls} text-[var(--text-secondary)]`}>
            {brand.category}
          </span>
          <span className={`rounded-full border px-2.5 py-0.5 font-medium ${cardCls} text-[var(--text-secondary)]`}>
            {brand.theme === 'dark' ? 'Dark mode' : 'Light mode'}
          </span>
          <span className={`rounded-full border px-2.5 py-0.5 font-mono ${cardCls} text-[var(--text-subtle)]`}>
            {brand.host}
          </span>
        </div>
        <h1 className="min-w-0 text-[28px] sm:text-[38px] font-semibold leading-[1.12] tracking-[-0.03em] text-[var(--text-primary)] [overflow-wrap:break-word]">
          {brand.name}
        </h1>
        <p className="mt-2 max-w-[680px] text-[14.5px] leading-[1.55] text-[var(--text-secondary)]">
          {brand.description}
        </p>
      </header>

      {/* Refero-style hero: live screenshot + measured token specimen */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {brand.screenshot && !imgFailed && (
          <div className={`overflow-hidden rounded-[26px] border lg:col-span-7 ${cardCls}`}>
            <img
              key={brand.host}
              src={brand.screenshot}
              alt={`${brand.name} (${brand.host}) full preview`}
              onError={() => setFailedImgHost(brand.host)}
              className="aspect-[16/10] h-full w-full object-cover object-top"
            />
          </div>
        )}

        <div
          className={`flex flex-col justify-between gap-6 overflow-hidden rounded-[26px] border p-6 sm:p-8 ${
            brand.screenshot && !imgFailed ? 'lg:col-span-5' : 'lg:col-span-12'
          }`}
          style={{
            backgroundColor: p.bg,
            borderColor: p.border,
            color: p.text,
          }}
        >
          <div>
            <p className="text-[12px] font-medium" style={{ color: p.muted }}>
              {brand.fonts?.length ? brand.fonts.join(' / ') : 'System type'}
            </p>
            <h2
              className="mt-2 text-[26px] sm:text-[32px] font-semibold leading-[1.12] tracking-[-0.03em]"
              style={{ color: p.text }}
            >
              Styled like {brand.name}.
            </h2>
            <p className="mt-2.5 text-[13.5px] leading-[1.55]" style={{ color: p.muted }}>
              Live specimen built strictly from measured background, surface, text, border, radius, and accent tokens.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <span
                className="inline-flex h-9 items-center px-4 text-[13px] font-semibold"
                style={{
                  backgroundColor: p.accent,
                  color: p.onAccent,
                  borderRadius: p.radius,
                }}
              >
                Primary
              </span>
              <span
                className="inline-flex h-9 items-center border px-4 text-[13px] font-semibold"
                style={{
                  backgroundColor: p.surface,
                  borderColor: p.border,
                  color: p.text,
                  borderRadius: p.radius,
                }}
              >
                Secondary
              </span>
            </div>
          </div>

          <div
            className="flex flex-col gap-2 border p-3.5"
            style={{
              backgroundColor: p.surface,
              borderColor: p.border,
              borderRadius: p.radius,
            }}
          >
            <div className="flex items-center justify-between text-[11.5px]">
              <span className="font-semibold" style={{ color: p.text }}>Core palette</span>
              <span className="font-mono" style={{ color: p.muted }}>
                {copied.startsWith('sw-') ? `Copied ${copied.slice(3)}` : 'Click to copy'}
              </span>
            </div>
            <div className="grid grid-cols-6 gap-1.5">
              {(brand.swatches || []).slice(0, 6).map((hex, i) => (
                <button
                  key={`${hex}-${i}`}
                  type="button"
                  onClick={() => copyText(`sw-${hex}`, hex)}
                  title={`Copy ${hex}`}
                  aria-label={`Copy swatch ${hex}`}
                  className="grid h-8 w-full cursor-pointer place-items-center border transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
                  style={{ backgroundColor: hex, borderColor: p.border, borderRadius: p.radius }}
                >
                  {copied === `sw-${hex}` && (
                    <Check
                      className={`h-3.5 w-3.5 ${isLightColor(hex) ? 'text-black' : 'text-white'}`}
                      aria-hidden="true"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Style guide sections"
        className="-mx-1 flex flex-nowrap gap-1.5 overflow-x-auto no-scrollbar px-1 pb-1"
      >
        {TABS.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(t.id)}
              className={`shrink-0 min-h-[38px] cursor-pointer rounded-full border px-4 py-1.5 text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                active
                  ? 'border-[var(--component-accent,#007aff)] bg-[var(--component-accent-fill,#0071eb)] font-semibold text-white'
                  : `${cardCls} text-[var(--text-secondary)] hover:text-[var(--text-primary)]`
              }`}
            >
              {t.label}
              {t.id === 'components' && componentEntries.length > 0 && (
                <span className={`ml-1.5 font-mono text-[11px] tabular-nums ${active ? 'text-white/80' : 'text-[var(--text-subtle)]'}`}>
                  {componentEntries.length}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Overview */}
      {tab === 'overview' && (
        <div className="flex flex-col gap-4">
          <BrandSpecimenSandbox brand={brand} />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <section className={`rounded-[24px] border p-5 sm:p-6 ${cardCls}`}>
              <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">Corner radii</h3>
              <div className="mt-4 flex flex-wrap gap-3">
                {roundedEntries.length ? (
                  roundedEntries.map(([k, v]) => (
                    <div key={k} className="flex flex-col items-center gap-1.5">
                      <span
                        className="h-14 w-14 border border-[var(--border-strong)] bg-[var(--elevated)]"
                        style={{ borderRadius: v }}
                      />
                      <span className="font-mono text-[11px] text-[var(--text-secondary)]">{k}: {v}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-[13px] text-[var(--text-subtle)]">No radius tokens recorded.</p>
                )}
              </div>
            </section>

            <section className={`rounded-[24px] border p-5 sm:p-6 ${cardCls}`}>
              <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">Spacing scale</h3>
              <div className="mt-4 flex flex-col gap-2.5">
                {spacingEntries.length ? (
                  spacingEntries.map(([k, v]) => (
                    <div key={k} className="flex items-center gap-3 text-[12px]">
                      <span className="w-16 font-mono text-[var(--text-secondary)]">{k}</span>
                      <div className="flex-1">
                        <div
                          className="h-2.5 rounded-full bg-[var(--component-accent,#007aff)]"
                          style={{ width: `min(100%, max(6px, ${v}))` }}
                        />
                      </div>
                      <span className="w-12 text-right font-mono tabular-nums text-[var(--text-subtle)]">{v}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-[13px] text-[var(--text-subtle)]">No spacing tokens recorded.</p>
                )}
              </div>
            </section>

            <section className={`rounded-[24px] border p-5 sm:p-6 md:col-span-2 ${cardCls}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">Fetch directly into your project</h3>
                <button
                  type="button"
                  onClick={() => copyText('curl', curlCmd)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-[12px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${btnCls}`}
                >
                  {copied === 'curl' ? <Check className="h-3.5 w-3.5 text-[var(--component-accent,#007aff)]" aria-hidden="true" /> : <Terminal className="h-3.5 w-3.5" aria-hidden="true" />}
                  {copied === 'curl' ? 'Copied' : 'Copy command'}
                </button>
              </div>
              <pre className={`mt-3 overflow-x-auto rounded-2xl border border-[var(--border)] p-4 font-mono text-[12.5px] ${dark ? 'bg-[#0A0A0A] text-neutral-200' : 'bg-neutral-50 text-neutral-900'}`}>
                {curlCmd}
              </pre>
            </section>
          </div>
        </div>
      )}

      {/* Colors & WCAG */}
      {tab === 'colors' && (
        <div className="flex flex-col gap-6">
          {contrastPairs.length > 0 && (
            <section className={`overflow-hidden rounded-[24px] border ${cardCls}`}>
              <div className="border-b border-[var(--border)] px-5 py-4">
                <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">WCAG 2.1 contrast matrix</h3>
                <p className="mt-0.5 text-[12.5px] text-[var(--text-subtle)]">
                  Calculated luminance ratios between measured foreground and background pairs.
                </p>
              </div>
              <div className="grid grid-cols-1 divide-y divide-[var(--border)] sm:grid-cols-2 sm:divide-y-0 sm:gap-px sm:bg-[var(--border)] lg:grid-cols-3">
                {contrastPairs.map((pair) => (
                  <div key={pair.role} className="flex items-center justify-between gap-3 bg-[var(--surface)] p-4">
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className="inline-flex h-11 w-14 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] text-[14px] font-semibold"
                        style={{ backgroundColor: pair.bg, color: pair.fg }}
                      >
                        Aa
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-[12.5px] font-semibold text-[var(--text-primary)]">{pair.role}</p>
                        <p className="truncate font-mono text-[11px] text-[var(--text-subtle)]">
                          {pair.fg} on {pair.bg}
                        </p>
                      </div>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="font-mono text-[13px] font-semibold tabular-nums text-[var(--text-primary)]">
                        {pair.ratio ? `${pair.ratio.toFixed(2)}:1` : '—'}
                      </p>
                      <span
                        className={`mt-0.5 inline-block rounded-md border px-1.5 py-0.5 font-mono text-[10.5px] font-semibold ${
                          pair.grade.pass
                            ? 'border-[var(--border-strong)] text-[var(--text-primary)]'
                            : 'border-[var(--border)] text-[var(--text-subtle)]'
                        }`}
                      >
                        {pair.grade.label}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {colorGroups.map(([groupName, entries]) => (
            <section key={groupName} className="space-y-3">
              <div className="flex items-baseline justify-between">
                <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">{groupName}</h3>
                <span className="font-mono text-[11.5px] tabular-nums text-[var(--text-subtle)]">
                  {entries.length} tokens
                </span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {entries.map(([name, val]) => {
                  const light = isLightColor(val);
                  const isCopied = copied === `c-${name}`;
                  return (
                    <button
                      key={name}
                      type="button"
                      onClick={() => copyText(`c-${name}`, val)}
                      className={`group flex cursor-pointer items-center gap-3 rounded-2xl border p-3 text-left transition-colors hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${cardCls}`}
                    >
                      <span
                        className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-[var(--border)]"
                        style={{ backgroundColor: val }}
                      >
                        {isCopied && (
                          <Check
                            className={`h-4 w-4 ${light ? 'text-black' : 'text-white'}`}
                            aria-hidden="true"
                          />
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13px] font-semibold text-[var(--text-primary)]">{name}</p>
                        <p className="font-mono text-[12px] text-[var(--text-secondary)]">
                          {isCopied ? 'Copied!' : val}
                        </p>
                      </div>
                      <Copy
                        aria-hidden="true"
                        className={`h-4 w-4 shrink-0 text-[var(--text-subtle)] transition-opacity ${isCopied ? 'opacity-0' : 'opacity-0 group-hover:opacity-100'}`}
                      />
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* Typography */}
      {tab === 'typography' && (
        <div className="flex flex-col gap-4">
          <div className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-3 ${cardCls}`}>
            <label htmlFor="flw-type-specimen-input" className="text-[12.5px] font-semibold text-[var(--text-secondary)]">
              Live specimen text
            </label>
            <input
              id="flw-type-specimen-input"
              type="text"
              value={sampleText}
              onChange={(e) => setSampleText(e.target.value)}
              placeholder="Type your headline…"
              className="w-full max-w-[360px] rounded-xl border border-[var(--border)] bg-[var(--elevated)] px-3 py-1.5 text-[13.5px] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[var(--component-accent,#007aff)]"
            />
          </div>

          <div className="flex flex-col gap-3">
            {typeEntries.length ? (
              typeEntries.map(([role, spec]) => (
                <div
                  key={role}
                  className={`flex flex-col gap-2 rounded-[22px] border p-5 sm:flex-row sm:items-center sm:justify-between ${cardCls}`}
                >
                  <div className="min-w-0 flex-1">
                    <span className="font-mono text-[11.5px] text-[var(--text-subtle)]">{role}</span>
                    <p
                      className="mt-1 truncate text-[var(--text-primary)]"
                      style={{
                        fontSize: spec.fontSize || '16px',
                        fontWeight: spec.fontWeight || 400,
                        lineHeight: spec.lineHeight || 1.25,
                        letterSpacing: spec.letterSpacing || 'normal',
                      }}
                    >
                      {sampleText || 'Quiet cat library'}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-wrap items-center gap-1.5 font-mono text-[11.5px] text-[var(--text-secondary)]">
                    {spec.fontFamily && <span>{spec.fontFamily}</span>}
                    {spec.fontSize && <span className="rounded-md border border-[var(--border)] px-2 py-0.5">{spec.fontSize}</span>}
                    {spec.fontWeight && <span className="rounded-md border border-[var(--border)] px-2 py-0.5">w{spec.fontWeight}</span>}
                    {spec.lineHeight && <span className="rounded-md border border-[var(--border)] px-2 py-0.5">lh {spec.lineHeight}</span>}
                    {spec.letterSpacing && <span className="rounded-md border border-[var(--border)] px-2 py-0.5">ls {spec.letterSpacing}</span>}
                  </div>
                </div>
              ))
            ) : (
              <p className="py-12 text-center text-[13.5px] text-[var(--text-subtle)]">No typography tokens recorded.</p>
            )}
          </div>
        </div>
      )}

      {/* Components */}
      {tab === 'components' && (
        componentEntries.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {componentEntries.map(([name, spec]) => {
              const hoverSpec = brand.components?.[`${name}-hover`];
              const rows = Object.entries(spec || {}).map(([prop, rawVal]) => ({
                prop,
                raw: String(rawVal),
                resolved: String(resolveTokenRef(rawVal, brand)),
              }));
              return (
                <section key={name} className={`flex flex-col gap-4 rounded-[24px] border p-5 ${cardCls}`}>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-mono text-[14px] font-semibold text-[var(--text-primary)]">{name}</h3>
                    {hoverSpec && (
                      <span className="rounded-md border border-[var(--border)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
                        Hover measured
                      </span>
                    )}
                  </div>

                  <MeasuredComponentPreview name={name} spec={spec} brand={brand} />

                  <dl className="divide-y divide-[var(--border)] text-[12px]">
                    {rows.map((r) => (
                      <div key={r.prop} className="flex items-center justify-between gap-3 py-1.5">
                        <dt className="font-mono text-[var(--text-subtle)]">{r.prop}</dt>
                        <dd className="min-w-0 truncate text-right font-mono text-[var(--text-primary)]">
                          {r.resolved}
                          {r.resolved !== r.raw && (
                            <span className="ml-1.5 text-[10.5px] text-[var(--text-subtle)]">{r.raw}</span>
                          )}
                        </dd>
                      </div>
                    ))}
                    {hoverSpec &&
                      Object.entries(hoverSpec).map(([prop, val]) => (
                        <div key={`hover-${prop}`} className="flex items-center justify-between gap-3 py-1.5">
                          <dt className="font-mono text-[var(--text-subtle)]">hover {prop}</dt>
                          <dd className="min-w-0 truncate text-right font-mono text-[var(--text-primary)]">{String(val)}</dd>
                        </div>
                      ))}
                  </dl>
                </section>
              );
            })}
          </div>
        ) : (
          <div className={`rounded-[24px] border py-16 text-center text-[13.5px] text-[var(--text-subtle)] ${cardCls}`}>
            No measured component specs recorded for {brand.name}.
          </div>
        )
      )}

      {/* Multi-format Export */}
      {tab === 'export' && (
        <div className={`overflow-hidden rounded-[24px] border ${cardCls}`}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] px-4 py-3">
            <div className="flex flex-wrap items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--sunken)] p-0.5">
              {EXPORT_FORMATS.map((fmt) => {
                const active = exportFormat === fmt.id;
                return (
                  <button
                    key={fmt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setExportFormat(fmt.id)}
                    className={`cursor-pointer rounded-full px-3 py-1 text-[12px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)] ${
                      active
                        ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-xs'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {fmt.label}
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => downloadFile(activeExportMeta.filename(brand.host), activeExportContent)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${btnCls}`}
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Download
              </button>
              <button
                type="button"
                onClick={() => copyText(`export-${exportFormat}`, activeExportContent)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--component-accent-fill,#0071eb)] px-3.5 py-1.5 text-[12px] font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
              >
                {copied === `export-${exportFormat}` ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                {copied === `export-${exportFormat}` ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>
          <pre className={`max-h-[62vh] overflow-auto p-5 font-mono text-[12.5px] leading-[1.6] ${dark ? 'bg-[#0A0A0A] text-neutral-200' : 'bg-neutral-50 text-neutral-900'}`}>
            {activeExportContent}
          </pre>
        </div>
      )}

      {/* Structured DESIGN.md Reader */}
      {tab === 'markdown' && (
        <DesignMdReader markdown={brand.markdown} dark={dark} />
      )}

      {/* Required CC BY 4.0 Attribution */}
      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-5 text-[12.5px] text-[var(--text-subtle)]">
        <p>
          Measured by{' '}
          <a href="https://sitepeel.dev" target="_blank" rel="noreferrer" className="underline hover:text-[var(--text-primary)]">
            Sitepeel (sitepeel.dev)
          </a>{' '}
          under CC BY 4.0. Brand names belong to their respective owners.
        </p>
        <div className="flex items-center gap-4">
          <a
            href={brand.sitepeel}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 hover:text-[var(--text-primary)]"
          >
            Sitepeel <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href={brand.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 hover:text-[var(--text-primary)]"
          >
            GitHub <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </footer>
    </div>
  );
}
