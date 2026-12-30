import React, { useState } from 'react';
import { Heart, Send } from 'lucide-react';

/**
 * AnimataCommentReplyCard — threaded comment card with upvote toggle
 * and live inline reply submission.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataCommentReplyCard({ className = '' }) {
  const [liked, setLiked] = useState(false);
  const [reply, setReply] = useState('');
  const [replies, setReplies] = useState(['Agreed — the east shelf is quietest before noon.']);

  const sendReply = (e) => {
    e.preventDefault();
    if (!reply.trim()) return;
    setReplies((prev) => [...prev, reply.trim()]);
    setReply('');
  };

  return (
    <div className={`w-full max-w-[340px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}>
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-[13px] font-semibold text-[var(--text-primary)]">Biscuit</p>
          <p className="mt-0.5 text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
            Best window spot for reading shaders?
          </p>
        </div>
        <button
          type="button"
          aria-pressed={liked}
          onClick={() => setLiked((v) => !v)}
          className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
            liked ? 'text-[var(--component-accent,#007aff)]' : 'text-[var(--text-secondary)]'
          }`}
        >
          <Heart className={`h-3.5 w-3.5 ${liked ? 'fill-current' : ''}`} aria-hidden="true" />
          {12 + (liked ? 1 : 0)}
        </button>
      </div>

      <div className="mt-3 space-y-1.5 border-l-2 border-[var(--border)] pl-3">
        {replies.map((r, i) => (
          <p key={i} className="text-[12px] text-[var(--text-primary)]">{r}</p>
        ))}
      </div>

      <form onSubmit={sendReply} className="mt-3 flex gap-1.5">
        <input
          value={reply}
          onChange={(e) => setReply(e.target.value)}
          placeholder="Add a reply..."
          aria-label="Reply text"
          className="h-8 flex-1 rounded-xl border border-[var(--border)] bg-[var(--sunken)] px-2.5 text-[12px] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        />
        <button
          type="submit"
          aria-label="Send reply"
          className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-[var(--component-accent-fill,#0071eb)] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          <Send className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}
