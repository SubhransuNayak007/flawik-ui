import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  CodeXml,
  Copy,
  Download,
  Grid2x2,
  Play,
  RotateCcw,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react';
import { highlightCode } from '../../lib/highlightCode';
import { bakeMotion, getMotion, playMotion } from './iconMotion';
import { sanitizeSvg } from './sanitizeSvg';
import {
  buildMarkdownDoc,
  buildSnippet,
  downloadSvgFile,
  pascal,
  PLATFORMS,
  scaleSvgBody,
  svgMarkup,
} from './iconSnippets';

function fallbackCopy(text) {
  try {
    const el = document.createElement('textarea');
    el.value = text;
    el.style.cssText = 'position:fixed;top:0;opacity:0';
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand('copy');
    el.remove();
    return ok;
  } catch {
    return false;
  }
}

function copyToClipboard(text) {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text).then(
      () => true,
      () => fallbackCopy(text)
    );
  }
  return Promise.resolve(fallbackCopy(text));
}

/* Precision 24×24 SVG optical keyline grid (20px safe frame + center crosshairs + circle)
   showing Flawik's optical alignment inside the preview stage. */
function KeylineOverlay({ dark }) {
  const stroke = dark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.09)';
  const accent = 'rgba(0,122,255,0.34)';
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="pointer-events-none absolute inset-0 h-full w-full p-5"
      fill="none"
    >
      <rect x="0" y="0" width="24" height="24" stroke={stroke} strokeWidth="0.14" />
      <line x1="12" y1="0" x2="12" y2="24" stroke={stroke} strokeWidth="0.12" />
      <line x1="0" y1="12" x2="24" y2="12" stroke={stroke} strokeWidth="0.12" />
      <line x1="0" y1="0" x2="24" y2="24" stroke={stroke} strokeWidth="0.08" strokeDasharray="0.6 0.6" />
      <line x1="24" y1="0" x2="0" y2="24" stroke={stroke} strokeWidth="0.08" strokeDasharray="0.6 0.6" />
      <rect x="2" y="2" width="20" height="20" rx="2" stroke={accent} strokeWidth="0.16" />
      <circle cx="12" cy="12" r="9.25" stroke={accent} strokeWidth="0.14" strokeDasharray="0.5 0.5" />
    </svg>
  );
}

/* Matches CodeBlock.tsx's signature Apple-grade sheet chrome:
   rounded-[26px] outer chrome bar, blue squircle badge, recessed inner card,
   crisp copy pill, and refined line-count footer. */
export default React.memo(function IconInspector({
  icon,
  set,
  styleInfo,
  size,
  strokeWidth,
  color,
  theme,
  onClose,
}) {
  const [tab, setTab] = useState('svg');
  const [copied, setCopied] = useState(false);
  const [copiedInstall, setCopiedInstall] = useState(false);
  const [previewBgOverride, setPreviewBgOverride] = useState(null);
  const [showKeyline, setShowKeyline] = useState(true);
  const [toggleState, setToggleState] = useState(false);
  const previewSvgRef = useRef(null);

  const motion = useMemo(() => (icon ? getMotion(icon.name) : null), [icon]);
  const previewBg = previewBgOverride ?? (theme === 'dark' ? 'dark' : 'light');
  const effectiveTab = tab === 'animated' && !motion ? 'svg' : tab;

  const options = useMemo(
    () => ({
      size,
      strokeWidth,
      stroked: Boolean(styleInfo?.stroked),
      styleId: styleInfo?.id,
      styleLabel: styleInfo?.label,
      color,
    }),
    [size, strokeWidth, styleInfo, color]
  );

  const scaledBody = useMemo(
    () =>
      icon && set
        ? scaleSvgBody(icon.body, set.defaultStrokeWidth, strokeWidth, Boolean(styleInfo?.stroked))
        : '',
    [icon, set, strokeWidth, styleInfo]
  );

  const baseSvg = useMemo(
    () => (icon && set ? svgMarkup(icon, set, { ...options, color: set.multicolor ? undefined : color }) : ''),
    [icon, set, options, color]
  );

  const baked = useMemo(() => {
    if (!icon || !motion || effectiveTab !== 'animated') return null;
    try {
      return bakeMotion(icon.name, baseSvg);
    } catch {
      return null;
    }
  }, [icon, motion, effectiveTab, baseSvg]);

  const activeContent = useMemo(() => {
    if (!icon || !set) return { code: '', install: '', notes: [], language: 'svg' };
    if (effectiveTab === 'markdown') {
      return {
        code: buildMarkdownDoc(icon, set, options, motion),
        install: '',
        notes: ['Includes React usage, standalone SVG, specs, and license attribution.'],
        language: 'markdown',
      };
    }
    if (effectiveTab === 'animated' && motion) {
      return {
        code: baked?.svg || baseSvg,
        install: '// Standalone looping CSS keyframes — zero JavaScript',
        notes: [
          `Motion: ${motion.label} (${motion.trigger}). Drop into any HTML file or <img> tag.`,
          'For interactive hover/toggle playback, use playMotion() from Flawik iconMotion.',
        ],
        language: 'svg',
      };
    }
    return buildSnippet(icon, set, effectiveTab, options);
  }, [icon, set, effectiveTab, options, motion, baked, baseSvg]);

  const tabs = useMemo(() => {
    const base = [...PLATFORMS];
    if (motion) base.push({ id: 'animated', label: 'Animated' });
    base.push({ id: 'markdown', label: 'Markdown' });
    return base;
  }, [motion]);

  const lineCount = activeContent.code ? activeContent.code.split('\n').length : 0;

  const handleCopy = async () => {
    const ok = await copyToClipboard(activeContent.code);
    if (!ok) return;
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleCopyInstall = async () => {
    if (!activeContent.install) return;
    const ok = await copyToClipboard(activeContent.install);
    if (!ok) return;
    setCopiedInstall(true);
    setTimeout(() => setCopiedInstall(false), 1800);
  };

  const handleReplay = () => {
    if (!motion || !previewSvgRef.current) return;
    if (motion.trigger === 'toggle') {
      const next = !toggleState;
      setToggleState(next);
      playMotion(previewSvgRef.current, icon.name, { on: next });
    } else {
      playMotion(previewSvgRef.current, icon.name);
    }
  };

  const handleDownload = () => {
    if (!icon) return;
    const content = effectiveTab === 'animated' && baked?.svg ? baked.svg : baseSvg;
    const suffix = effectiveTab === 'animated' && baked ? '-animated' : '';
    downloadSvgFile(`${icon.name}${suffix}.svg`, content);
  };

  if (!icon || !set) return null;

  const isPreviewDark = previewBg === 'dark';
  const previewInk = set.multicolor
    ? undefined
    : color && color !== 'currentColor'
      ? color
      : isPreviewDark
        ? 'var(--neutral-50)'
        : 'var(--neutral-950)';

  return (
    <aside
      aria-label={`Inspect ${icon.name}`}
      className="flex h-full min-h-0 flex-col overflow-hidden rounded-[26px] border border-[var(--border)] bg-[var(--elevated)] text-[var(--text-primary)] shadow-[0_22px_54px_-22px_rgba(0,0,0,0.28),0_3px_10px_rgba(0,0,0,0.06)]"
    >
      {/* CodeBlock-inspired header bar */}
      <div className="flex shrink-0 items-center gap-2.5 px-4 pb-3 pt-4">
        <span
          aria-hidden="true"
          className="grid h-8 w-8 shrink-0 place-items-center rounded-[10px] bg-[var(--component-accent-fill)] text-[var(--neutral-0)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),0_2px_6px_rgba(0,122,255,0.25)]"
        >
          <CodeXml className="h-[18px] w-[18px]" strokeWidth={2.2} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <h2 className="truncate text-[15px] font-semibold tracking-[-0.025em] text-[var(--text-primary)]">
              {pascal(icon.name)}
            </h2>
            {motion && (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[var(--sunken)] px-2 py-0.5 text-[10px] font-semibold text-[var(--component-accent,#007aff)]">
                <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                {motion.label}
              </span>
            )}
          </div>
          <p className="truncate font-mono text-[11px] text-[var(--text-subtle)]">{icon.name}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close inspector"
          className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[var(--sunken)] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)] sm:h-8 sm:w-8"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Scrollable interior */}
      <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-4 pb-3 sm:gap-3.5">
        {/* Precision preview plate with optical 24×24 keyline overlay */}
        <div
          className={`relative flex h-36 shrink-0 items-center justify-center overflow-hidden rounded-[20px] border border-[var(--border)] transition-colors sm:h-48 ${
            isPreviewDark
              ? 'bg-[var(--neutral-950)] shadow-[inset_0_12px_24px_-18px_rgba(0,0,0,0.9)]'
              : 'bg-[var(--neutral-0)] shadow-[inset_0_12px_24px_-18px_rgba(0,0,0,0.1)]'
          }`}
        >
          {showKeyline && (icon.viewBox || set.viewBox || '0 0 24 24') === '0 0 24 24' && (
            <div className="pointer-events-none absolute inset-0 mx-auto aspect-square h-full max-w-full">
              <KeylineOverlay dark={isPreviewDark} />
            </div>
          )}

          {/* Top-left preview controls */}
          <div className="absolute left-2.5 top-2.5 flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)]/90 p-0.5 backdrop-blur-md">
            {['light', 'dark'].map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setPreviewBgOverride(mode)}
                className={`min-h-[28px] cursor-pointer rounded-full px-2.5 py-0.5 text-[10.5px] font-medium capitalize transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)] ${
                  previewBg === mode
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {mode}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setShowKeyline((v) => !v)}
              title={showKeyline ? 'Hide 24×24 keyline' : 'Show 24×24 keyline'}
              aria-pressed={showKeyline}
              aria-label="Toggle optical keyline grid"
              className={`grid h-7 w-7 min-h-[28px] min-w-[28px] cursor-pointer place-items-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)] ${
                showKeyline
                  ? 'text-[var(--component-accent,#007aff)]'
                  : 'text-[var(--text-subtle)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Grid2x2 className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Top-right motion replay */}
          {motion && (
            <button
              type="button"
              onClick={handleReplay}
              className="absolute right-2.5 top-2.5 flex min-h-[28px] cursor-pointer items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)]/90 px-2.5 py-1 text-[11px] font-semibold text-[var(--text-primary)] backdrop-blur-md transition-colors hover:bg-[var(--surface)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
            >
              {motion.trigger === 'toggle' ? (
                <RotateCcw className="h-3 w-3 text-[var(--component-accent,#007aff)]" aria-hidden="true" />
              ) : (
                <Play className="h-3 w-3 text-[var(--component-accent,#007aff)]" aria-hidden="true" />
              )}
              <span>{motion.trigger === 'toggle' ? 'Toggle' : 'Play'}</span>
            </button>
          )}

          {/* Crisp centered icon */}
          <svg
            ref={previewSvgRef}
            xmlns="http://www.w3.org/2000/svg"
            width={112}
            height={112}
            viewBox={icon.viewBox || set.viewBox || '0 0 24 24'}
            fill="none"
            style={{ color: previewInk }}
            aria-label={icon.name}
            role="img"
            onClick={motion ? handleReplay : undefined}
            className={`relative z-10 h-20 w-20 sm:h-28 sm:w-28 ${motion ? 'cursor-pointer' : ''}`}
            dangerouslySetInnerHTML={{ __html: sanitizeSvg(scaledBody) }}
          />
        </div>

        {/* Platform segmented chips */}
        <div
          role="tablist"
          aria-label="Export format"
          className="flex shrink-0 flex-nowrap gap-1 overflow-x-auto no-scrollbar rounded-[14px] bg-[var(--sunken)] p-1 sm:flex-wrap sm:overflow-visible"
        >
          {tabs.map((t) => {
            const active = t.id === effectiveTab;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(t.id)}
                className={`min-h-[34px] shrink-0 cursor-pointer whitespace-nowrap rounded-[9px] px-2.5 py-1 text-[11.5px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)] sm:min-h-0 ${
                  active
                    ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_4px_rgba(0,0,0,0.1)]'
                    : 'font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Install command card */}
        {activeContent.install && (
          <div className="flex items-start justify-between gap-2 rounded-[14px] border border-[var(--border)] bg-[var(--surface)] px-3 py-2">
            <Terminal className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--text-subtle)]" aria-hidden="true" />
            <pre className="min-w-0 flex-1 overflow-x-auto whitespace-pre-wrap break-all font-mono text-[11px] leading-relaxed text-[var(--text-secondary)]">
              {activeContent.install}
            </pre>
            <button
              type="button"
              onClick={handleCopyInstall}
              aria-label="Copy install command"
              className="shrink-0 cursor-pointer rounded-lg p-1 text-[var(--text-subtle)] transition-colors hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
            >
              {copiedInstall ? <Check className="h-3.5 w-3.5 text-[var(--component-accent,#007aff)]" /> : <Copy className="h-3.5 w-3.5" />}
            </button>
          </div>
        )}

        {/* CodeBlock inner code card */}
        <div className="min-h-[168px] flex-1 overflow-auto rounded-[16px] border border-[var(--border)] bg-[var(--surface)] p-4">
          <pre className="whitespace-pre-wrap break-words font-mono text-[11.5px] leading-[1.7] text-[var(--text-primary)]">
            {effectiveTab === 'markdown'
              ? activeContent.code
              : highlightCode(activeContent.code, theme === 'dark' ? 'dark' : 'light')}
          </pre>
        </div>

        {/* Primary copy pill + SVG download */}
        <div className="flex shrink-0 items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleDownload}
            className="flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-[12.5px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)] sm:min-h-[38px]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download SVG</span>
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="flex min-h-[42px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[var(--component-accent-fill)] px-4 py-2 text-[12.5px] font-semibold text-[var(--neutral-0)] shadow-[0_4px_12px_-4px_rgba(0,122,255,0.45)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)] sm:min-h-[38px]"
          >
            {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
            <span>{copied ? 'Copied' : `Copy ${tabs.find((t) => t.id === effectiveTab)?.label || 'code'}`}</span>
          </button>
        </div>

        {/* Quiet notes & attribution */}
        {activeContent.notes?.length > 0 && (
          <ul className="space-y-0.5 text-[11px] leading-relaxed text-[var(--text-subtle)]">
            {activeContent.notes.map((n, i) => (
              <li key={i}>{n}</li>
            ))}
          </ul>
        )}
      </div>

      {/* CodeBlock-style footer */}
      <div className="flex shrink-0 items-center justify-between gap-2 border-t border-[var(--border)] px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] text-[11px] text-[var(--text-subtle)]">
        <span className="truncate font-mono">
          {activeContent.language.toUpperCase()} — {lineCount} {lineCount === 1 ? 'line' : 'lines'}
        </span>
        <Link
          to="/attributions"
          className="shrink-0 truncate transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          Attributions
        </Link>
      </div>
    </aside>
  );
});
