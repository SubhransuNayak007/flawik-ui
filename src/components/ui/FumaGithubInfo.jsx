import React from 'react';
import { Github, Star } from 'lucide-react';

/**
 * FumaGithubInfo — compact repository metadata pill for documentation headers.
 * Adapted from fuma-nama/fumadocs (MIT).
 */
export default function FumaGithubInfo({ repo = 'flawik/ui', stars = 'MIT' }) {
  return (
    <div className="inline-flex items-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 shadow-xs">
      <Github className="h-4 w-4 text-[var(--text-primary)]" aria-hidden="true" />
      <span className="font-mono text-[13px] font-semibold text-[var(--text-primary)]">{repo}</span>
      <span className="inline-flex items-center gap-1 rounded-md bg-[var(--sunken)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--component-accent)]">
        <Star className="h-3 w-3" aria-hidden="true" />
        {stars}
      </span>
    </div>
  );
}
