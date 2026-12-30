import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BadgeCheck, Bookmark, Heart, Repeat2 } from 'lucide-react';

/**
 * MagicClientTweetCard — interactive monochrome social post card with
 * spring-animated like, repost, and bookmark toggles.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function MagicClientTweetCard({ className = '' }) {
  const [liked, setLiked] = useState(false);
  const [reposted, setReposted] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <article className={`w-full max-w-[330px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[0_14px_34px_-24px_rgba(0,0,0,0.3)] ${className}`}>
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--sunken)] text-[14px] font-semibold text-[var(--text-primary)]">
          CL
        </div>
        <div className="min-w-0">
          <p className="flex items-center gap-1 text-[13.5px] font-semibold text-[var(--text-primary)]">
            <span className="truncate">Cat Library</span>
            <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-[var(--component-accent,#007aff)]" aria-hidden="true" />
          </p>
          <p className="text-[12px] text-[var(--text-secondary)]">@flawikcats</p>
        </div>
      </div>

      <p className="mt-3 text-[13px] leading-relaxed text-[var(--text-primary)]">
        Moved every glass button onto real WebGL2 refraction shaders today. Miso immediately claimed the warmest spot beside the test bench.
      </p>

      <div className="mt-3.5 flex items-center justify-between border-t border-[var(--border)] pt-2.5 text-[12px]">
        <motion.button
          type="button"
          whileTap={{ scale: 0.9 }}
          aria-pressed={liked}
          onClick={() => setLiked((v) => !v)}
          className={`flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1 font-semibold tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
            liked ? 'text-[var(--component-accent,#007aff)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          <Heart className={`h-3.5 w-3.5 ${liked ? 'fill-current' : ''}`} aria-hidden="true" />
          {142 + (liked ? 1 : 0)}
        </motion.button>

        <motion.button
          type="button"
          whileTap={{ scale: 0.9 }}
          aria-pressed={reposted}
          onClick={() => setReposted((v) => !v)}
          className={`flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1 font-semibold tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
            reposted ? 'text-[var(--component-accent,#007aff)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          <Repeat2 className="h-3.5 w-3.5" aria-hidden="true" />
          {38 + (reposted ? 1 : 0)}
        </motion.button>

        <motion.button
          type="button"
          whileTap={{ scale: 0.9 }}
          aria-pressed={saved}
          aria-label="Bookmark post"
          onClick={() => setSaved((v) => !v)}
          className={`flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
            saved ? 'text-[var(--component-accent,#007aff)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          <Bookmark className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`} aria-hidden="true" />
        </motion.button>
      </div>
    </article>
  );
}
