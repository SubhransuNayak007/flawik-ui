import React, { useMemo, useState } from 'react';
import { ArrowLeft, Check, Copy, Download, ExternalLink, Moon, Sun } from 'lucide-react';
import { MOBILE_TWINS } from './twins';

/**
 * Full-file Mobile Component Inspector:
 *  - Interactive phone-frame live representation (iOS / Android + Light / Dark)
 *  - Real parsed API Arguments / Props / Constructor Parameters table
 *  - COMPLETE, UNTRUNCATED upstream source file with copy + download
 */
export default function MobileLibraryDetail({ item, onBack }) {
  const defaultPlat = /android|compose/i.test(item.platform) ? 'android' : 'ios';
  const [platform, setPlatform] = useState(defaultPlat);
  const [frameDark, setFrameDark] = useState(false);
  const [copied, setCopied] = useState(false);

  const Twin = MOBILE_TWINS[item.twinId] || MOBILE_TWINS['settings-screen'];
  const fileName = useMemo(() => item.filePath?.split('/').pop() || `${item.title}.${item.ext}`, [item]);

  const handleCopy = () => {
    navigator.clipboard?.writeText(item.code || '').then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    }).catch(() => {});
  };

  const handleDownload = () => {
    const blob = new Blob([item.code || ''], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[12.5px] font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to library
        </button>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-0.5 rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
            {[{ id: 'ios', label: 'iOS' }, { id: 'android', label: 'Android' }].map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPlatform(p.id)}
                className={`rounded-lg px-2.5 py-1 text-[12px] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                  platform === p.id
                    ? 'border border-[var(--border)] bg-[var(--surface)] font-semibold text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)]'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setFrameDark((d) => !d)}
            aria-label={frameDark ? 'Switch preview to light mode' : 'Switch preview to dark mode'}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
          >
            {frameDark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Title & metadata */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-[24px] font-semibold tracking-tight text-[var(--text-primary)]">{item.title}</h2>
          <p className="mt-1 font-mono text-[12px] text-[var(--text-subtle)]">
            {item.repo} / {item.filePath}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 text-[11.5px]">
          <span className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-1 font-semibold">
            {item.platform}
          </span>
          <span className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-1">
            {item.category}
          </span>
          <span className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-1 font-mono">
            {item.license}
          </span>
          <span className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-1 font-mono tabular-nums">
            {item.lineCount} lines
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[340px_minmax(0,1fr)]">
        {/* Live interactive representation */}
        <div className="flex flex-col items-center justify-start gap-4 rounded-3xl border border-[var(--border)] bg-[var(--sunken)] p-6">
          <Twin platform={platform} dark={frameDark} />
          <p className="text-center text-[11.5px] leading-snug text-[var(--text-subtle)]">
            Interactive {platform === 'ios' ? 'iOS HIG' : 'Material 3 Expressive'} representation for {item.category}.
            Native {item.ext.toUpperCase()} source is shown untruncated on the right.
          </p>
        </div>

        {/* Parsed API Arguments / Props + FULL Untruncated Source Code */}
        <div className="flex min-w-0 flex-col gap-5">
          {item.symbols?.length ? (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11.5px] font-semibold text-[var(--text-subtle)] mr-1">Exports:</span>
              {item.symbols.map((sym) => (
                <code
                  key={sym}
                  className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[11.5px] text-[var(--text-primary)]"
                >
                  {sym}
                </code>
              ))}
            </div>
          ) : null}

          {item.args?.length ? (
            <section className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
              <div className="border-b border-[var(--border)] bg-[var(--elevated)] px-4 py-2.5">
                <h3 className="text-[13px] font-semibold text-[var(--text-primary)]">
                  Arguments / Props ({item.args.length})
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-[12px]">
                  <thead>
                    <tr className="border-b border-[var(--border)] text-[11px] font-semibold text-[var(--text-subtle)]">
                      <th className="px-4 py-2">Name</th>
                      <th className="px-4 py-2">Type</th>
                      <th className="px-4 py-2">Default / Note</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border)]">
                    {item.args.map((arg, idx) => (
                      <tr key={`${arg.name}-${idx}`}>
                        <td className="px-4 py-2 font-mono font-semibold text-[var(--text-primary)]">{arg.name}</td>
                        <td className="px-4 py-2 font-mono text-[var(--component-accent,#007aff)]">{arg.type}</td>
                        <td className="px-4 py-2 font-mono text-[var(--text-subtle)]">{arg.defaultValue || 'required'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ) : null}

          <section className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--elevated)] px-4 py-2.5">
              <span className="font-mono text-[12px] font-semibold text-[var(--text-primary)]">
                {fileName} — full source ({item.lineCount} lines)
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-[11.5px] font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
                >
                  {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                  {copied ? 'Copied' : 'Copy full file'}
                </button>
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-[11.5px] font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Download
                </button>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-[11.5px] font-semibold text-[var(--component-accent,#007aff)] hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
                >
                  GitHub
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
            <pre className="max-h-[680px] overflow-auto bg-[var(--sunken)] p-4 font-mono text-[12px] leading-relaxed text-[var(--text-primary)]">
              <code>{item.code}</code>
            </pre>
          </section>
        </div>
      </div>
    </div>
  );
}
