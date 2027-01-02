import React, { useMemo, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { parseMarkdownSections } from './designTokens';

/**
 * Safely renders inline **bold**, *italic*, `code` (with live hex color dot!),
 * and [label](url) spans as React nodes without dangerouslySetInnerHTML.
 */
function renderInline(text) {
  const parts = String(text).split(/(\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`]+`|\[[^\]]+\]\(https?:\/\/[^)]+\))/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-[var(--text-primary)]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={i} className="italic text-[var(--text-primary)]">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      const code = part.slice(1, -1);
      const isHex = /^#[0-9a-fA-F]{3,8}$/.test(code.trim());
      return (
        <code
          key={i}
          className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--elevated)] px-1.5 py-0.5 font-mono text-[11.5px] text-[var(--text-primary)] align-baseline"
        >
          {isHex ? (
            <span
              aria-hidden="true"
              className="inline-block h-2.5 w-2.5 shrink-0 rounded-[3px] border border-[var(--border-strong)]"
              style={{ backgroundColor: code.trim() }}
            />
          ) : null}
          {code}
        </code>
      );
    }
    const linkMatch = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
    if (linkMatch) {
      return (
        <a
          key={i}
          href={linkMatch[2]}
          target="_blank"
          rel="noreferrer"
          className="text-[var(--component-accent,#007aff)] underline underline-offset-2 hover:opacity-80"
        >
          {linkMatch[1]}
        </a>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

function splitTableRow(line) {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((c) => c.trim());
}

function SectionBody({ lines }) {
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    const raw = lines[i];
    const line = raw.trim();

    if (!line) {
      i += 1;
      continue;
    }

    if (line.startsWith('```')) {
      const codeLines = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i += 1;
      }
      i += 1;
      blocks.push(
        <pre
          key={`code-${i}`}
          className="overflow-x-auto rounded-2xl border border-[var(--border)] bg-[var(--sunken)] p-4 font-mono text-[12px] leading-[1.6] text-[var(--text-primary)]"
        >
          {codeLines.join('\n')}
        </pre>,
      );
      continue;
    }

    // GFM Markdown table
    if (
      line.startsWith('|') &&
      i + 1 < lines.length &&
      /^\|[\s:|-]+\|/.test(lines[i + 1].trim())
    ) {
      const headers = splitTableRow(line);
      i += 2; // skip header + separator
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(splitTableRow(lines[i]));
        i += 1;
      }
      blocks.push(
        <div
          key={`tbl-${i}`}
          className="overflow-x-auto rounded-2xl border border-[var(--border)] bg-[var(--bg)]"
        >
          <table className="w-full min-w-[520px] border-collapse text-left text-[12.5px]">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--elevated)]">
                {headers.map((h, hi) => (
                  <th
                    key={hi}
                    className="whitespace-nowrap px-3.5 py-2.5 text-[11.5px] font-semibold text-[var(--text-primary)]"
                  >
                    {renderInline(h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {rows.map((cells, ri) => (
                <tr key={ri} className="hover:bg-[var(--elevated)]/60">
                  {cells.map((cell, ci) => (
                    <td
                      key={ci}
                      className={`px-3.5 py-2 align-top text-[var(--text-secondary)] ${
                        ci === 0 ? 'font-semibold text-[var(--text-primary)]' : ''
                      }`}
                    >
                      {renderInline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    if (/^####\s+/.test(line)) {
      blocks.push(
        <h5 key={`h4-${i}`} className="pt-1.5 text-[13px] font-semibold text-[var(--text-primary)]">
          {renderInline(line.replace(/^####\s+/, ''))}
        </h5>,
      );
      i += 1;
      continue;
    }

    if (/^###\s+/.test(line)) {
      blocks.push(
        <h4 key={`h3-${i}`} className="pt-2 text-[14.5px] font-semibold text-[var(--text-primary)]">
          {renderInline(line.replace(/^###\s+/, ''))}
        </h4>,
      );
      i += 1;
      continue;
    }

    if (/^[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ''));
        i += 1;
      }
      blocks.push(
        <ul key={`ul-${i}`} className="space-y-1.5 pl-4 text-[13px] leading-[1.6] text-[var(--text-secondary)] list-disc">
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ul>,
      );
      continue;
    }

    if (/^\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i += 1;
      }
      blocks.push(
        <ol key={`ol-${i}`} className="space-y-1.5 pl-5 text-[13px] leading-[1.6] text-[var(--text-secondary)] list-decimal">
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ol>,
      );
      continue;
    }

    blocks.push(
      <p key={`p-${i}`} className="text-[13.5px] leading-[1.65] text-[var(--text-secondary)]">
        {renderInline(line)}
      </p>,
    );
    i += 1;
  }

  return <div className="space-y-3">{blocks}</div>;
}

/**
 * DesignMdReader — editorial structured viewer for DESIGN.md files with
 * section jump rail and instant Formatted / Raw Markdown toggle.
 */
export default function DesignMdReader({ markdown = '', dark = true }) {
  const [view, setView] = useState('formatted');
  const [activeId, setActiveId] = useState('');
  const [copied, setCopied] = useState(false);

  const sections = useMemo(() => parseMarkdownSections(markdown), [markdown]);

  const copyMd = () => {
    navigator.clipboard?.writeText(markdown).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }).catch(() => {});
  };

  return (
    <div className="overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] px-4 py-3">
        <div className="inline-flex rounded-full border border-[var(--border)] bg-[var(--sunken)] p-0.5">
          {['formatted', 'raw'].map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={view === m}
              onClick={() => setView(m)}
              className={`cursor-pointer rounded-full px-3 py-1 text-[12px] capitalize transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)] ${
                view === m
                  ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-xs'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={copyMd}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--component-accent-fill,#0071eb)] px-3.5 py-1.5 text-[12px] font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
          {copied ? 'Copied' : 'Copy DESIGN.md'}
        </button>
      </div>

      {view === 'raw' ? (
        <pre className={`max-h-[68vh] overflow-auto whitespace-pre-wrap p-5 font-mono text-[12.5px] leading-[1.6] ${dark ? 'bg-[#0A0A0A] text-neutral-200' : 'bg-neutral-50 text-neutral-900'}`}>
          {markdown}
        </pre>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <nav
            aria-label="DESIGN.md sections"
            className="flex flex-row gap-1 overflow-x-auto border-b border-[var(--border)] p-3 lg:flex-col lg:col-span-3 lg:border-b-0 lg:border-r lg:p-4"
          >
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#design-md-${s.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveId(s.id);
                  document.getElementById(`design-md-${s.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className={`shrink-0 rounded-xl px-3 py-1.5 text-[12.5px] transition-colors ${
                  activeId === s.id
                    ? 'bg-[var(--elevated)] font-semibold text-[var(--component-accent,#007aff)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--elevated)]/60 hover:text-[var(--text-primary)]'
                }`}
              >
                {s.title}
              </a>
            ))}
          </nav>

          <div className="max-h-[68vh] space-y-6 overflow-y-auto p-5 sm:p-6 lg:col-span-9">
            {sections.map((s) => (
              <section key={s.id} id={`design-md-${s.id}`} className="scroll-mt-4 space-y-2.5 border-b border-[var(--border)] pb-5 last:border-b-0 last:pb-0">
                <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                  {s.title}
                </h3>
                <SectionBody lines={s.lines} />
              </section>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
