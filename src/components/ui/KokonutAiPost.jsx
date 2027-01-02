import React, { useState } from 'react';
import { Check, Send } from 'lucide-react';

const DEFAULT_TARGETS = [
  { id: 'journal', platform: 'CatJournal', account: '@east-wing', status: 'scheduled' },
  { id: 'bulletin', platform: 'ShelfBoard', account: 'Floor 2', status: 'scheduled' },
];

/**
 * KokonutAiPost — multi-channel post preview card with editable caption and publish trigger.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiPost({
  caption: initialCaption = 'Afternoon sunbeams have reached East Window Bench 4B. Two tabby residents are on duty.',
  targets: initialTargets = DEFAULT_TARGETS,
  className = '',
}) {
  const [caption, setCaption] = useState(initialCaption);
  const [targets, setTargets] = useState(initialTargets);
  const [posted, setPosted] = useState(false);

  const publish = () => {
    setPosted(true);
    setTargets((prev) => prev.map((t) => ({ ...t, status: 'posted' })));
  };

  return (
    <div className={`w-full max-w-[350px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-[12px] font-semibold text-[var(--text-primary)]">Library Bulletin Draft</span>
        <span className="text-[11px] text-[var(--text-subtle)] tabular-nums">{caption.length} chars</span>
      </div>

      <textarea
        rows={3}
        value={caption}
        onChange={(e) => {
          setPosted(false);
          setCaption(e.target.value);
        }}
        aria-label="Bulletin caption"
        className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-2.5 text-[12px] leading-relaxed text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--component-accent,#007aff)]"
      />

      <div className="mt-3 space-y-1.5">
        {targets.map((t) => (
          <div key={t.id} className="flex items-center justify-between rounded-lg bg-[var(--sunken)] px-2.5 py-1.5 text-[12px]">
            <div>
              <span className="font-semibold text-[var(--text-primary)]">{t.platform}</span>{' '}
              <span className="text-[var(--text-subtle)]">{t.account}</span>
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--component-accent,#007aff)]">
              {t.status === 'posted' && <Check className="h-3 w-3" aria-hidden="true" />}
              {t.status === 'posted' ? 'Posted' : 'Ready'}
            </span>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={publish}
        className="mt-3 inline-flex h-8 w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[var(--component-accent-fill,#0071eb)] text-[12px] font-semibold text-white"
      >
        <Send className="h-3.5 w-3.5" aria-hidden="true" />
        {posted ? 'Published to all' : 'Post now'}
      </button>
    </div>
  );
}
