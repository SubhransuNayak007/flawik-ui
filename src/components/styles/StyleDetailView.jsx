import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  ExternalLink,
  Terminal,
} from 'lucide-react';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'colors', label: 'Colors' },
  { id: 'typography', label: 'Typography' },
  { id: 'tokens', label: 'CSS tokens' },
  { id: 'markdown', label: 'DESIGN.md' },
];

export default function StyleDetailView({ brand, theme = 'dark', onBack }) {
  const dark = theme !== 'light';
  const [tab, setTab] = useState('overview');
  const [copied, setCopied] = useState('');
  const [imgFailed, setImgFailed] = useState(false);

  const p = brand?.preview || {};
  const colorEntries = useMemo(() => Object.entries(brand?.colors || {}), [brand]);
  const typeEntries = useMemo(() => Object.entries(brand?.typography || {}), [brand]);
  const roundedEntries = useMemo(() => Object.entries(brand?.rounded || {}), [brand]);
  const spacingEntries = useMemo(() => Object.entries(brand?.spacing || {}), [brand]);
  const curlCmd = brand ? `curl -o DESIGN.md ${brand.rawUrl}` : '';

  const copyText = (key, text) => {
    if (!text) return;
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(key);
      setTimeout(() => setCopied((prev) => (prev === key ? '' : prev)), 1600);
    }).catch(() => {});
  };

  const downloadMarkdown = () => {
    if (!brand?.markdown) return;
    const blob = new Blob([brand.markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${brand.host}-DESIGN.md`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  if (!brand) return null;

  const btnCls = dark
    ? 'border-white/[0.12] bg-white/[0.05] text-neutral-100 hover:bg-white/[0.1]'
    : 'border-black/[0.1] bg-neutral-100 text-neutral-900 hover:bg-neutral-200';
  const cardCls = dark
    ? 'border-white/[0.08] bg-[#141414]'
    : 'border-black/[0.07] bg-white';

  return (
    <div className="mx-auto flex w-full max-w-[1040px] flex-col gap-6 pb-16">
      {/* Top back bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className={`inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-full border px-4 py-1.5 text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${btnCls}`}
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          All styles
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => copyText('css', brand.cssVars)}
            className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${btnCls}`}
          >
            {copied === 'css' ? <Check className="h-3.5 w-3.5 text-[var(--component-accent,#007aff)]" /> : <Copy className="h-3.5 w-3.5" />}
            {copied === 'css' ? 'CSS copied' : 'Copy CSS'}
          </button>
          <button
            type="button"
            onClick={() => copyText('md', brand.markdown)}
            className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full bg-[var(--component-accent-fill,#0071eb)] px-4 py-1.5 text-[12.5px] font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
          >
            {copied === 'md' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied === 'md' ? 'DESIGN.md copied' : 'Copy DESIGN.md'}
          </button>
          <button
            type="button"
            onClick={downloadMarkdown}
            aria-label="Download DESIGN.md"
            className={`grid h-[38px] w-[38px] cursor-pointer place-items-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${btnCls}`}
          >
            <Download className="h-4 w-4" />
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
        <h1 className="text-[28px] sm:text-[38px] font-semibold leading-[1.12] tracking-[-0.03em] text-[var(--text-primary)] [overflow-wrap:break-word]">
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
              src={brand.screenshot}
              alt={`${brand.name} (${brand.host}) full preview`}
              onError={() => setImgFailed(true)}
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
                  className="h-8 w-full cursor-pointer border transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
                  style={{ backgroundColor: hex, borderColor: p.border, borderRadius: p.radius }}
                />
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
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      {tab === 'overview' && (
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
                {copied === 'curl' ? <Check className="h-3.5 w-3.5 text-[var(--component-accent,#007aff)]" /> : <Terminal className="h-3.5 w-3.5" />}
                {copied === 'curl' ? 'Copied' : 'Copy command'}
              </button>
            </div>
            <pre className={`mt-3 overflow-x-auto rounded-2xl border border-[var(--border)] p-4 font-mono text-[12.5px] ${dark ? 'bg-[#0A0A0A] text-neutral-200' : 'bg-neutral-50 text-neutral-900'}`}>
              {curlCmd}
            </pre>
          </section>
        </div>
      )}

      {tab === 'colors' && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {colorEntries.map(([name, val]) => (
            <button
              key={name}
              type="button"
              onClick={() => copyText(`c-${name}`, val)}
              className={`group flex cursor-pointer items-center gap-3 rounded-2xl border p-3 text-left transition-colors hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${cardCls}`}
            >
              <span
                className="h-12 w-12 shrink-0 rounded-xl border border-[var(--border)]"
                style={{ backgroundColor: val }}
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-semibold text-[var(--text-primary)]">{name}</p>
                <p className="font-mono text-[12px] text-[var(--text-secondary)]">
                  {copied === `c-${name}` ? 'Copied!' : val}
                </p>
              </div>
              {copied === `c-${name}` ? (
                <Check className="h-4 w-4 shrink-0 text-[var(--component-accent,#007aff)]" />
              ) : (
                <Copy className="h-4 w-4 shrink-0 text-[var(--text-subtle)] opacity-0 transition-opacity group-hover:opacity-100" />
              )}
            </button>
          ))}
        </div>
      )}

      {tab === 'typography' && (
        <div className="flex flex-col gap-3">
          {typeEntries.map(([role, spec]) => (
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
                  Quiet cat library
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-2 font-mono text-[11.5px] text-[var(--text-secondary)]">
                {spec.fontFamily && <span>{spec.fontFamily}</span>}
                {spec.fontSize && <span className="rounded-md border border-[var(--border)] px-2 py-0.5">{spec.fontSize}</span>}
                {spec.fontWeight && <span className="rounded-md border border-[var(--border)] px-2 py-0.5">w{spec.fontWeight}</span>}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'tokens' && (
        <div className={`overflow-hidden rounded-[24px] border ${cardCls}`}>
          <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3">
            <span className="font-mono text-[12.5px] font-semibold text-[var(--text-primary)]">tokens.css</span>
            <button
              type="button"
              onClick={() => copyText('css2', brand.cssVars)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-[12px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${btnCls}`}
            >
              {copied === 'css2' ? <Check className="h-3.5 w-3.5 text-[var(--component-accent,#007aff)]" /> : <Copy className="h-3.5 w-3.5" />}
              {copied === 'css2' ? 'Copied' : 'Copy CSS'}
            </button>
          </div>
          <pre className={`max-h-[60vh] overflow-auto p-5 font-mono text-[12.5px] leading-[1.6] ${dark ? 'bg-[#0A0A0A] text-neutral-200' : 'bg-neutral-50 text-neutral-900'}`}>
            {brand.cssVars}
          </pre>
        </div>
      )}

      {tab === 'markdown' && (
        <div className={`overflow-hidden rounded-[24px] border ${cardCls}`}>
          <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3">
            <span className="font-mono text-[12.5px] font-semibold text-[var(--text-primary)]">DESIGN.md</span>
            <button
              type="button"
              onClick={() => copyText('md2', brand.markdown)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--component-accent-fill,#0071eb)] px-3.5 py-1 text-[12px] font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
            >
              {copied === 'md2' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied === 'md2' ? 'Copied' : 'Copy DESIGN.md'}
            </button>
          </div>
          <pre className={`max-h-[65vh] overflow-auto whitespace-pre-wrap p-5 font-mono text-[12.5px] leading-[1.6] ${dark ? 'bg-[#0A0A0A] text-neutral-200' : 'bg-neutral-50 text-neutral-900'}`}>
            {brand.markdown}
          </pre>
        </div>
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
            Sitepeel <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <a
            href={brand.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 hover:text-[var(--text-primary)]"
          >
            GitHub <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </footer>
    </div>
  );
}
