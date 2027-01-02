import React, { useState } from 'react';
import { Check, Copy, ShieldCheck, Lock, Globe } from 'lucide-react';

const CODE_SNIPPET = `import { Archive } from './flawik';

const shelf = await Archive.open({
  theme: 'monochrome',
  accent: '#007AFF',
  specimens: ['moon-cat', 'silver-tabby'],
});`;

const FEATURES = [
  { Icon: ShieldCheck, title: 'Strict token palette', desc: 'Pure neutral greys + #007AFF' },
  { Icon: Lock, title: 'Zero external deps', desc: 'Standalone React 19 components' },
  { Icon: Globe, title: 'Accessible defaults', desc: 'Instant focus-visible & reduced motion' },
];

/**
 * CultMarketingFeatureCode — split feature list + copyable code panel in monochrome + blue.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultMarketingFeatureCode({ className = '' }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CODE_SNIPPET);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(true);
    }
  };

  return (
    <div
      className={`grid w-full max-w-[640px] gap-5 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 md:grid-cols-2 ${className}`}
    >
      <div className="flex flex-col justify-between gap-4">
        <div>
          <h3 className="text-[16px] font-semibold text-[var(--text-primary)]">
            Copy-ready archive
          </h3>
          <p className="mt-1 text-[12.5px] text-[var(--text-secondary)]">
            Every specimen ships with zero hidden wrappers.
          </p>
        </div>
        <ul className="space-y-3">
          {FEATURES.map(({ Icon, title, desc }) => (
            <li key={title} className="flex items-start gap-2.5">
              <Icon size={15} aria-hidden="true" className="mt-0.5 shrink-0 text-[var(--component-accent,#007AFF)]" />
              <div>
                <p className="text-[12.5px] font-semibold text-[var(--text-primary)]">{title}</p>
                <p className="text-[11.5px] text-[var(--text-secondary)]">{desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--sunken)]">
        <div className="flex items-center justify-between border-b border-[var(--border)] px-3 py-2">
          <span className="font-mono text-[11px] text-[var(--text-secondary)]">archive.js</span>
          <button
            type="button"
            onClick={copy}
            className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 text-[11px] font-semibold text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
          >
            {copied ? <Check size={12} aria-hidden="true" className="text-[var(--component-accent,#007AFF)]" /> : <Copy size={12} aria-hidden="true" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
        <pre className="overflow-x-auto p-3.5 font-mono text-[11.5px] leading-relaxed text-[var(--text-primary)]">
          <code>{CODE_SNIPPET}</code>
        </pre>
      </div>
    </div>
  );
}
