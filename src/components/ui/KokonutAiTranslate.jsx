import React, { useState } from 'react';
import { ArrowLeftRight, Check, Copy } from 'lucide-react';

const PHRASES = {
  en: 'Quiet bench beside the sunny window.',
  fr: 'Banc calme pres de la fenetre ensoleillee.',
  es: 'Banco tranquilo junto a la ventana soleada.',
  ja: 'Hi no ataru mado no soba no shizuka na benchi.',
};

const LANGS = [
  { code: 'en', name: 'English' },
  { code: 'fr', name: 'French' },
  { code: 'es', name: 'Spanish' },
  { code: 'ja', name: 'Japanese' },
];

/**
 * KokonutAiTranslate — compact interactive translation card with instant
 * language swap and copy confirmation.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiTranslate({ className = '' }) {
  const [from, setFrom] = useState('en');
  const [to, setTo] = useState('fr');
  const [copied, setCopied] = useState(false);

  const swap = () => {
    setFrom(to);
    setTo(from);
  };

  const copyOut = () => {
    navigator.clipboard?.writeText(PHRASES[to]).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    }).catch(() => {});
  };

  return (
    <div className={`w-full max-w-[350px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}>
      <div className="mb-3 flex items-center justify-between gap-2">
        <select
          aria-label="Source language"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          className="h-8 flex-1 rounded-xl border border-[var(--border)] bg-[var(--sunken)] px-2.5 text-[12px] font-semibold text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          {LANGS.map((l) => <option key={l.code} value={l.code}>{l.name}</option>)}
        </select>
        <button
          type="button"
          onClick={swap}
          aria-label="Swap languages"
          className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--sunken)] text-[var(--text-primary)] transition-colors hover:bg-[var(--border)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
        <select
          aria-label="Target language"
          value={to}
          onChange={(e) => setTo(e.target.value)}
          className="h-8 flex-1 rounded-xl border border-[var(--border)] bg-[var(--sunken)] px-2.5 text-[12px] font-semibold text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          {LANGS.map((l) => <option key={l.code} value={l.code}>{l.name}</option>)}
        </select>
      </div>

      <div className="rounded-xl bg-[var(--sunken)] p-3">
        <p className="text-[12.5px] leading-relaxed text-[var(--text-secondary)]">{PHRASES[from]}</p>
      </div>

      <div className="mt-2.5 flex items-start justify-between gap-2 rounded-xl border border-[var(--border)] p-3">
        <p className="text-[13px] font-semibold leading-relaxed text-[var(--text-primary)]">{PHRASES[to]}</p>
        <button
          type="button"
          onClick={copyOut}
          aria-label={copied ? 'Copied translation' : 'Copy translation'}
          className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[var(--text-secondary)] transition-colors hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-[var(--component-accent,#007aff)]" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
        </button>
      </div>
    </div>
  );
}
