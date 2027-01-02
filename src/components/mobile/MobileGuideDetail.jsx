import React, { useState } from 'react';
import { ArrowLeft, Check, Copy, ExternalLink, Sparkles, Terminal, X } from 'lucide-react';
import DesignMdReader from '../styles/DesignMdReader';
import { isLightColor } from '../styles/designTokens';

const VARIANT_LABELS = {
  overview: 'Overview',
  swiftui: 'SwiftUI',
  android: 'Android',
  expo: 'Expo / RN',
};

function buildMobileAgentPrompt(guide, variant) {
  const p = guide.palette || {};
  const tabs = (guide.tabs || []).join(', ');
  return [
    `Apply the ${guide.name} (${guide.category}, ${variant}) mobile design system.`,
    '',
    'Extracted tokens:',
    `- Theme: ${guide.theme || 'light'}`,
    `- Primary typeface: ${guide.font || 'SF Pro'}`,
    `- Canvas: ${p.canvas || 'auto'}`,
    `- Surface: ${p.surface || 'auto'}`,
    `- Border: ${p.border || 'auto'}`,
    `- Accent: ${p.accent || 'auto'}`,
    `- Bottom tabs: ${tabs || 'Home, Explore, Saved, Profile'}`,
    '',
    `Source DESIGN.md: ${guide.sourceUrl}`,
    `MCP tool: flawik_get_mobile_guide({ slug: "${guide.slug}", variant: "${variant}" })`,
    '',
    'Follow the color roles, typographic hierarchy, corner radii, and spacing guidance verbatim.',
  ].join('\n');
}

/**
 * Editorial detail reader for a mobile app DESIGN.md guide:
 *  - Official iOS App Store icon, link & real App Store screenshots with lightbox
 *  - Clean app title, category, typeface, theme & bottom tab summary
 *  - Extracted clickable palette bar
 *  - One-click Copy DESIGN.md, Copy AI Prompt, Copy MCP Call & GitHub link
 *  - Full upgraded DesignMdReader with GFM tables & inline hex swatches
 */
export default function MobileGuideDetail({ guide, onBack, dark = false }) {
  const [variant, setVariant] = useState(guide.variants?.[0] || 'overview');
  const [copied, setCopied] = useState('');
  const [iconFailed, setIconFailed] = useState(false);
  const [lightboxShot, setLightboxShot] = useState(null);

  const md = guide.contents?.[variant] || '';
  const swatches = (guide.swatches || []).slice(0, 6);
  const p = guide.palette || {};
  const shots = Array.isArray(guide.appScreenshots) ? guide.appScreenshots : [];

  const copyText = (text, key) => {
    if (!text) return;
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(key);
      setTimeout(() => setCopied((prev) => (prev === key ? '' : prev)), 1400);
    }).catch(() => {});
  };

  return (
    <div className="flex flex-col gap-6 pb-14">
      {/* Top action bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-1.5 text-[12.5px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--elevated)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          All DESIGN.md guides
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => copyText(buildMobileAgentPrompt(guide, variant), 'prompt')}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
          >
            {copied === 'prompt' ? <Check className="h-3.5 w-3.5 text-[var(--component-accent,#007aff)]" aria-hidden="true" /> : <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />}
            {copied === 'prompt' ? 'Prompt copied' : 'Copy AI prompt'}
          </button>
          <button
            type="button"
            onClick={() => copyText(`flawik_get_mobile_guide({ slug: "${guide.slug}", variant: "${variant}" })`, 'mcp')}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 font-mono text-[11.5px] font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
          >
            {copied === 'mcp' ? <Check className="h-3.5 w-3.5 text-[var(--component-accent,#007aff)]" aria-hidden="true" /> : <Terminal className="h-3.5 w-3.5" aria-hidden="true" />}
            {copied === 'mcp' ? 'Copied' : 'MCP'}
          </button>
          <button
            type="button"
            onClick={() => copyText(md, 'md')}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-semibold text-[#FFFFFF] transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
            style={{ backgroundColor: 'var(--component-accent-fill, #0071EB)' }}
          >
            {copied === 'md' ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
            {copied === 'md' ? 'Copied' : 'Copy DESIGN.md'}
          </button>
          {guide.appStoreUrl ? (
            <a
              href={guide.appStoreUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
            >
              App Store
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : null}
          <a
            href={guide.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-[12px] font-semibold text-[var(--component-accent,#007aff)] transition-colors hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
          >
            GitHub
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Hero overview + real App Store screenshot strip */}
      <section className="flex flex-col gap-6 rounded-[28px] border border-[var(--border)] bg-[var(--surface)] p-5 lg:p-6">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="flex min-w-0 items-start gap-4">
            {guide.appIcon && !iconFailed ? (
              <img
                src={guide.appIcon}
                alt={`${guide.name} app icon`}
                width={64}
                height={64}
                referrerPolicy="no-referrer"
                onError={() => setIconFailed(true)}
                className="h-16 w-16 shrink-0 rounded-[16px] border border-[var(--border)] object-cover shadow-[0_6px_18px_-8px_rgba(0,0,0,0.28)]"
              />
            ) : null}
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md border border-[var(--border)] bg-[var(--sunken)] px-2 py-0.5 text-[11.5px] font-semibold text-[var(--text-secondary)]">
                  {guide.category}
                </span>
                <span className="rounded-md border border-[var(--border)] px-2 py-0.5 font-mono text-[11px] capitalize text-[var(--text-subtle)]">
                  {guide.theme || 'light'} canvas
                </span>
                {guide.appArtist ? (
                  <span className="text-[12px] text-[var(--text-subtle)]">{guide.appArtist}</span>
                ) : null}
              </div>
              <h2 className="mt-2 text-[30px] font-semibold leading-[1.08] tracking-[-0.03em] text-[var(--text-primary)] sm:text-[36px]">
                {guide.name}
              </h2>
              {guide.summary ? (
                <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-[var(--text-secondary)]">
                  {guide.summary}
                </p>
              ) : null}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--elevated)] px-3.5 py-2.5">
              <p className="text-[11px] text-[var(--text-subtle)]">Typeface</p>
              <p className="mt-0.5 truncate text-[13px] font-semibold text-[var(--text-primary)]">
                {guide.font || 'SF Pro'}
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--elevated)] px-3.5 py-2.5">
              <p className="text-[11px] text-[var(--text-subtle)]">Accent</p>
              <button
                type="button"
                onClick={() => copyText(p.accent || '', 'accent')}
                className="mt-0.5 inline-flex cursor-pointer items-center gap-1.5 font-mono text-[12px] font-semibold text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
              >
                <span
                  aria-hidden="true"
                  className="h-3.5 w-3.5 rounded border border-[var(--border-strong)]"
                  style={{ backgroundColor: p.accent || '#007AFF' }}
                />
                {copied === 'accent' ? 'Copied' : p.accent || '—'}
              </button>
            </div>
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--elevated)] px-3.5 py-2.5">
              <p className="text-[11px] text-[var(--text-subtle)]">Tabs</p>
              <p className="mt-0.5 truncate text-[12.5px] font-semibold text-[var(--text-primary)]">
                {(guide.tabs || []).length} items
              </p>
            </div>
          </div>
        </div>

        {/* Real iOS App Store screenshots strip (click any screen to enlarge) */}
        {shots.length > 0 ? (
          <div className="flex flex-col gap-2">
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-[12px] font-semibold text-[var(--text-primary)]">
                Real App Store screens
              </p>
              <p className="text-[11.5px] text-[var(--text-subtle)]">
                Click any screenshot to inspect full size
              </p>
            </div>
            <div className="flex gap-3.5 overflow-x-auto pb-2">
              {shots.map((src, idx) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setLightboxShot({ src, idx })}
                  aria-label={`Inspect ${guide.name} screen ${idx + 1}`}
                  className="group relative h-[360px] w-auto shrink-0 cursor-zoom-in overflow-hidden rounded-[20px] border border-[var(--border)] bg-[var(--sunken)] transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] motion-reduce:hover:translate-y-0"
                >
                  <img
                    src={src}
                    alt={`${guide.name} App Store screen ${idx + 1}`}
                    loading={idx < 3 ? 'eager' : 'lazy'}
                    referrerPolicy="no-referrer"
                    className="block h-full w-auto object-contain"
                  />
                </button>
              ))}
            </div>
          </div>
        ) : guide.image ? (
          <div className="overflow-hidden rounded-[20px] border border-[var(--border)] bg-[var(--sunken)]">
            <img
              src={guide.image}
              alt={`${guide.name} mobile design system preview`}
              width={640}
              height={400}
              className="aspect-[16/10] max-h-[360px] w-full object-cover"
            />
          </div>
        ) : null}

        {swatches.length > 0 ? (
          <div>
            <p className="mb-1.5 text-[11.5px] text-[var(--text-subtle)]">
              Extracted palette (click any swatch to copy hex)
            </p>
            <div className="flex h-10 w-full overflow-hidden rounded-xl border border-[var(--border)]">
              {swatches.map((hex, i) => {
                const light = isLightColor(hex);
                const key = `sw-${hex}-${i}`;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => copyText(hex, key)}
                    title={`Copy ${hex}`}
                    className="flex flex-1 cursor-pointer items-center justify-center font-mono text-[10.5px] font-semibold transition-opacity hover:opacity-85 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--component-accent,#007aff)]"
                    style={{ backgroundColor: hex, color: light ? '#0A0A0A' : '#FFFFFF' }}
                  >
                    {copied === key ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : hex}
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}
      </section>

      {/* Variant switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex flex-wrap gap-1 rounded-full border border-[var(--border)] bg-[var(--sunken)] p-1">
          {(guide.variants || []).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => { setVariant(v); setCopied(''); }}
              aria-pressed={variant === v}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                variant === v
                  ? 'border border-[var(--border)] bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.06)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {VARIANT_LABELS[v] || v}
            </button>
          ))}
        </div>
        <span className="text-[12px] text-[var(--text-subtle)]">
          Source: {guide.repo} ({guide.license})
        </span>
      </div>

      {/* Upgraded DESIGN.md reader with GFM tables & inline hex swatches */}
      <DesignMdReader markdown={md} dark={dark} />

      {/* Screenshot lightbox */}
      {lightboxShot ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${guide.name} screenshot ${lightboxShot.idx + 1}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#000000]/80 p-6 backdrop-blur-xs"
          onClick={() => setLightboxShot(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxShot(null)}
            aria-label="Close screenshot preview"
            className="absolute right-5 top-5 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#171717] text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <img
            src={lightboxShot.src.replace(/\/\d+x0w\.webp$/i, '/900x0w.webp')}
            alt={`${guide.name} full App Store screenshot ${lightboxShot.idx + 1}`}
            referrerPolicy="no-referrer"
            className="max-h-[88dvh] max-w-[92vw] rounded-[24px] border border-white/15 object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      ) : null}
    </div>
  );
}
