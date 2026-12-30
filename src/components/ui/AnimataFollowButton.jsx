import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Plus } from 'lucide-react';

/**
 * AnimataFollowButton — tactile follow toggle pill bumping a live
 * follower count with spring feedback.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataFollowButton({ className = '' }) {
  const [following, setFollowing] = useState(false);

  return (
    <div className={`flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 py-4 ${className}`}>
      <div>
        <p className="text-[13.5px] font-semibold text-[var(--text-primary)]">@miso-archive</p>
        <p className="text-[12px] text-[var(--text-secondary)] tabular-nums">
          {(1248 + (following ? 1 : 0)).toLocaleString()} followers
        </p>
      </div>
      <motion.button
        type="button"
        whileTap={{ scale: 0.94 }}
        aria-pressed={following}
        onClick={() => setFollowing((v) => !v)}
        className={`inline-flex h-9 min-w-[104px] cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 text-[12.5px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
          following
            ? 'border border-[var(--border-strong)] bg-[var(--sunken)] text-[var(--text-primary)]'
            : 'bg-[var(--component-accent-fill,#0071eb)] text-white'
        }`}
      >
        {following ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Plus className="h-3.5 w-3.5" aria-hidden="true" />}
        {following ? 'Following' : 'Follow'}
      </motion.button>
    </div>
  );
}
