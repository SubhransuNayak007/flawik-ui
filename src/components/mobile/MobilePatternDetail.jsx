import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  FolderOpen,
  Moon,
  Search,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import CodeBlock from './CodeBlock';
import { MOBILE_TWINS } from './twins';

const FULL_REPO_MANIFESTS = new Set([
  'EmergeTools/Pow',
  'nathantannar4/Transmission',
  'nikstar/VariableBlur',
  'aheze/Popovers',
  'chrisbanes/haze',
  'Calvin-LL/Reorderable',
  'saket/telephoto',
  'lodev09/react-native-true-sheet',
  'gunnartorfis/sonner-native-toasts',
  'dominicstop/react-native-ios-context-menu',
]);

/**
 * Detail view for a single Mobile Pattern:
 *  - Left (sticky on xl): interactive fixed-dimension phone-frame live twin
 *    with iOS / Android geometry + Light / Dark toggles
 *  - Right: single-row scrollable source tabs + monochrome syntax-highlighted
 *    upstream code excerpt with exact repo, file path & SPDX license provenance
 *  - Prev / Next pattern navigation with Left/Right keyboard arrows
 */
export default function MobilePatternDetail({
  pattern,
  onBack,
  onPrev,
  onNext,
  prevTitle = '',
  nextTitle = '',
  positionLabel = '',
}) {
  const [platform, setPlatform] = useState(pattern.defaultPlatform || 'ios');
  const [frameDark, setFrameDark] = useState(false);
  const [activeTabIdx, setActiveTabIdx] = useState(0);
  const [copied, setCopied] = useState('');
  const [repoManifest, setRepoManifest] = useState(null);
  const [repoOpen, setRepoOpen] = useState(false);
  const [repoQuery, setRepoQuery] = useState('');
  const [selectedRepoFile, setSelectedRepoFile] = useState(null);
  const [loadingRepoFile, setLoadingRepoFile] = useState(false);

  const primaryRepo = pattern.snippets?.[0]?.repo || '';
  const hasFullRepo = FULL_REPO_MANIFESTS.has(primaryRepo);

  useEffect(() => {
    if (!hasFullRepo) return undefined;
    let alive = true;
    const key = primaryRepo.replace('/', '__');
    fetch(`/mobile-data/repos/${key}.json`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (alive && data) setRepoManifest(data);
      })
      .catch(() => {});
    return () => { alive = false; };
  }, [hasFullRepo, primaryRepo]);

  const filteredRepoFiles = useMemo(() => {
    const files = repoManifest?.files || [];
    const q = repoQuery.trim().toLowerCase();
    if (!q) return files;
    return files.filter((f) => f.filePath.toLowerCase().includes(q) || f.fileName.toLowerCase().includes(q));
  }, [repoManifest, repoQuery]);

  const openRepoFile = (entry) => {
    setLoadingRepoFile(true);
    setCopied('');
    fetch(`/mobile-data/library-items/${entry.id}.json`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data) {
          setSelectedRepoFile({
            platform: data.filePath.split('/').pop(),
            repo: data.repo,
            license: data.license,
            filePath: data.filePath,
            url: data.url,
            code: data.code,
          });
        }
      })
      .finally(() => setLoadingRepoFile(false));
  };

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

  const Twin = MOBILE_TWINS[pattern.twinId];
  const tabs = pattern.snippets || [];
  const activeTab = selectedRepoFile || tabs[activeTabIdx] || tabs[0];

  const copyText = (text, key) => {
    if (!text) return;
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(key);
      setTimeout(() => setCopied((prev) => (prev === key ? '' : prev)), 1400);
    }).catch(() => {});
  };

  const mcpCall = `flawik_get_mobile_pattern({ slug: "${pattern.slug}" })`;

  return (
    <div className="flex flex-col gap-6 pb-12">
      {/* Top navigation & preview controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-1.5 text-[12.5px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--elevated)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All patterns
          </button>

          {(onPrev || onNext) ? (
            <div className="inline-flex items-center gap-0.5 rounded-full border border-[var(--border)] bg-[var(--surface)] p-0.5">
              <button
                type="button"
                onClick={onPrev}
                disabled={!onPrev}
                title={prevTitle ? `Previous: ${prevTitle}` : 'Previous pattern'}
                aria-label={prevTitle ? `Previous pattern: ${prevTitle}` : 'Previous pattern'}
                className="grid h-8 w-8 cursor-pointer place-items-center rounded-full text-[var(--text-primary)] transition-colors hover:bg-[var(--elevated)] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              {positionLabel ? (
                <span className="px-2 font-mono text-[11px] tabular-nums text-[var(--text-subtle)]">
                  {positionLabel}
                </span>
              ) : null}
              <button
                type="button"
                onClick={onNext}
                disabled={!onNext}
                title={nextTitle ? `Next: ${nextTitle}` : 'Next pattern'}
                aria-label={nextTitle ? `Next pattern: ${nextTitle}` : 'Next pattern'}
                className="grid h-8 w-8 cursor-pointer place-items-center rounded-full text-[var(--text-primary)] transition-colors hover:bg-[var(--elevated)] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ) : null}
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex items-center gap-0.5 rounded-full border border-[var(--border)] bg-[var(--sunken)] p-1">
            {[{ id: 'ios', label: 'iOS' }, { id: 'android', label: 'Android' }].map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPlatform(p.id)}
                aria-pressed={platform === p.id}
                className={`cursor-pointer rounded-full px-3 py-1 text-[12px] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent)] ${
                  platform === p.id
                    ? 'border border-[var(--border)] bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[var(--shadow-sm)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setFrameDark((d) => !d)}
            aria-label={frameDark ? 'Switch phone preview to light mode' : 'Switch phone preview to dark mode'}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
          >
            {frameDark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Title & metadata */}
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md border border-[var(--border)] bg-[var(--sunken)] px-2 py-0.5 text-[11.5px] font-semibold text-[var(--text-secondary)]">
            {pattern.category}
          </span>
          <span className="text-[11.5px] tabular-nums text-[var(--text-subtle)]">
            {tabs.length} native {tabs.length === 1 ? 'excerpt' : 'excerpts'}
          </span>
        </div>
        <h2 className="text-[28px] font-semibold tracking-[-0.025em] text-[var(--text-primary)] sm:text-[32px]">
          {pattern.title}
        </h2>
        <p className="max-w-2xl text-[14px] leading-relaxed text-[var(--text-secondary)]">
          {pattern.summary}
        </p>
      </div>

      {/* Split preview + code workspace */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[356px_minmax(0,1fr)] xl:items-start">
        {/* Sticky live phone-frame stage */}
        <div className="flex flex-col items-center justify-center rounded-[28px] border border-[var(--border)] bg-[var(--sunken)] px-6 py-8 xl:sticky xl:top-6">
          {Twin ? (
            <Twin platform={platform} dark={frameDark} />
          ) : (
            <p className="text-[13px] text-[var(--text-subtle)]">Preview unavailable.</p>
          )}
          <div className="mt-5 flex flex-col items-center gap-2.5 text-center">
            <span className="text-[11.5px] text-[var(--text-subtle)]">
              Interactive web twin ({platform === 'ios' ? 'iOS HIG' : 'Material 3 Expressive'})
            </span>
            <button
              type="button"
              onClick={() => copyText(mcpCall, 'mcp')}
              title="Copy MCP tool call"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
            >
              {copied === 'mcp' ? (
                <Check className="h-3 w-3 text-[var(--component-accent)]" aria-hidden="true" />
              ) : (
                <Terminal className="h-3 w-3" aria-hidden="true" />
              )}
              {copied === 'mcp' ? 'Copied MCP call' : 'Copy MCP call'}
            </button>
          </div>
        </div>

        {/* Native code excerpt inspector */}
        <div className="flex min-w-0 flex-col overflow-hidden rounded-[28px] border border-[var(--border)] bg-[var(--surface)]">
          {/* Single-row scrollable tabs + pinned Copy action */}
          <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-3 py-2.5">
            <div className="relative min-w-0 flex-1">
              <div className="flex items-center gap-1 overflow-x-auto pr-8 pb-0.5">
                {tabs.map((tab, idx) => (
                  <button
                    key={`${tab.platform}-${tab.repo}`}
                    type="button"
                    onClick={() => { setActiveTabIdx(idx); setSelectedRepoFile(null); setCopied(''); }}
                    aria-pressed={!selectedRepoFile && idx === activeTabIdx}
                    className={`shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[12px] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent)] ${
                      !selectedRepoFile && idx === activeTabIdx
                        ? 'bg-[var(--sunken)] font-semibold text-[var(--text-primary)]'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--elevated)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {tab.platform}
                  </button>
                ))}
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[var(--surface)] to-transparent"
              />
            </div>
            {hasFullRepo && repoManifest ? (
              <button
                type="button"
                onClick={() => setRepoOpen((o) => !o)}
                aria-pressed={repoOpen}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)] ${
                  repoOpen
                    ? 'border-[var(--component-accent)] bg-[var(--sunken)] text-[var(--component-accent)]'
                    : 'border-[var(--border)] bg-[var(--elevated)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                }`}
              >
                <FolderOpen className="h-3.5 w-3.5" aria-hidden="true" />
                {repoManifest.totalFiles} files
              </button>
            ) : null}
            <button
              type="button"
              onClick={() => copyText(activeTab?.code, 'snippet')}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-semibold text-[var(--neutral-0)] transition-transform active:scale-95 motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)]"
              style={{ backgroundColor: 'var(--component-accent-fill)' }}
            >
              {copied === 'snippet' ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
              {copied === 'snippet' ? 'Copied' : 'Copy'}
            </button>
          </div>

          {repoOpen && repoManifest ? (
            <div className="border-b border-[var(--border)] bg-[var(--sunken)] p-3">
              <div className="mb-2 flex items-center gap-2">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-subtle)]" aria-hidden="true" />
                  <input
                    type="text"
                    value={repoQuery}
                    onChange={(e) => setRepoQuery(e.target.value)}
                    placeholder={`Search all ${repoManifest.totalFiles} files in ${repoManifest.repo}...`}
                    aria-label="Search repository files"
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] py-1.5 pl-8 pr-8 text-[12px] text-[var(--text-primary)] outline-none placeholder:text-[var(--text-subtle)] focus-visible:border-[var(--component-accent)]"
                  />
                  {repoQuery ? (
                    <button
                      type="button"
                      onClick={() => setRepoQuery('')}
                      aria-label="Clear file filter"
                      className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer text-[var(--text-subtle)] hover:text-[var(--text-primary)]"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  ) : null}
                </div>
                <span className="shrink-0 font-mono text-[11px] tabular-nums text-[var(--text-subtle)]">
                  {filteredRepoFiles.length} / {repoManifest.totalFiles}
                </span>
              </div>
              <div className="max-h-48 overflow-y-auto rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1">
                {filteredRepoFiles.map((entry) => {
                  const isSelected = selectedRepoFile?.filePath === entry.filePath;
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => openRepoFile(entry)}
                      className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-2.5 py-1.5 text-left text-[11.5px] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent)] ${
                        isSelected
                          ? 'bg-[var(--sunken)] font-semibold text-[var(--component-accent)]'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--elevated)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <span className="min-w-0 truncate font-mono">{entry.filePath}</span>
                      <span className="shrink-0 text-[10.5px] tabular-nums text-[var(--text-subtle)]">
                        {entry.lineCount} lines
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}

          {loadingRepoFile ? (
            <div className="p-8 text-center text-[13px] text-[var(--text-subtle)]">Loading source file…</div>
          ) : activeTab ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--elevated)] px-4 py-2.5 text-[11.5px] text-[var(--text-secondary)]">
                <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1">
                  <span className="font-semibold text-[var(--text-primary)]">{activeTab.repo}</span>
                  <span className="truncate font-mono text-[11px] text-[var(--text-subtle)]" title={activeTab.filePath}>
                    {activeTab.filePath}
                  </span>
                  <span className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[10.5px]">
                    {activeTab.license}
                  </span>
                </div>
                <a
                  href={activeTab.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 font-semibold text-[var(--component-accent)] hover:underline focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
                >
                  GitHub
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
              <CodeBlock
                code={activeTab.code}
                className="min-h-[420px] max-h-[640px] flex-1"
              />
            </>
          ) : (
            <div className="p-6 text-[13px] text-[var(--text-subtle)]">No snippets available.</div>
          )}
        </div>
      </div>
    </div>
  );
}
