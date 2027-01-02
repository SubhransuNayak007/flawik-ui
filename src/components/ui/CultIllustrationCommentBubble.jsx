import React, { useState } from 'react';
import { MessageSquare } from 'lucide-react';

/**
 * CultIllustrationCommentBubble — stacked monochrome annotation bubble with toggleable reply.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultIllustrationCommentBubble({
  author = 'Mochi',
  comment = 'Move the vase specimen two pixels left.',
  className = '',
}) {
  const [resolved, setResolved] = useState(false);

  return (
    <div
      className={`w-full max-w-[320px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--component-accent-fill,#0071EB)] text-[10px] font-semibold text-white">
            {author.slice(0, 1)}
          </span>
          <span className="text-[12.5px] font-semibold text-[var(--text-primary)]">{author}</span>
        </div>
        <button
          type="button"
          aria-pressed={resolved}
          onClick={() => setResolved((v) => !v)}
          className="rounded-lg border border-[var(--border)] bg-[var(--sunken)] px-2 py-0.5 text-[11px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
        >
          {resolved ? 'Resolved' : 'Resolve'}
        </button>
      </div>
      <p className="mt-2.5 flex items-start gap-2 text-[12.5px] text-[var(--text-secondary)]">
        <MessageSquare size={14} aria-hidden="true" className="mt-0.5 shrink-0 text-[var(--component-accent,#007AFF)]" />
        <span>{comment}</span>
      </p>
    </div>
  );
}
