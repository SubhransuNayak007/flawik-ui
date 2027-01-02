import React from 'react';

const cn = (...classes) => classes.filter(Boolean).join(' ');

function Avatar({ name, className }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold',
        className,
      )}
    >
      {String(name || 'M').trim().charAt(0).toUpperCase()}
    </span>
  );
}

/**
 * AnimataCardComment — comment card that slides up to reveal an accented reply drawer on hover.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataCardComment({ commenter = 'Miso', replier = 'Soba' }) {
  return (
    <div className="group/comment relative h-44 w-[400px] max-w-full overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] shadow-md">
      <div className="p-6 transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/comment:-translate-y-full group-hover/comment:opacity-60">
        <div className="flex items-center gap-2.5">
          <Avatar
            name={commenter}
            className="bg-[var(--sunken)] text-[var(--text-primary)] border border-[var(--border)]"
          />
          <span className="text-[15px] font-semibold">{commenter.trim()} commented</span>
        </div>
        <div className="mt-3 h-2.5 w-full rounded-full bg-[var(--sunken)]" />
        <div className="mt-2 h-2.5 w-2/5 rounded-full bg-[var(--sunken)]" />
      </div>

      <div className="absolute inset-x-3 bottom-3 translate-y-[calc(100%+1rem)] rounded-2xl bg-[var(--component-accent-fill)] p-4 text-[var(--text-inverse)] transition-transform duration-500 ease-[cubic-bezier(0.22,1.2,0.36,1)] group-hover/comment:translate-y-0">
        <div className="flex items-center gap-2.5">
          <Avatar name={replier} className="bg-white/20 text-[var(--text-inverse)]" />
          <span className="text-[15px] font-semibold">{replier.trim()} replied</span>
        </div>
        <div className="mt-3 h-2.5 w-full rounded-full bg-white/35" />
        <div className="mt-2 h-2.5 w-3/5 rounded-full bg-white/35" />
      </div>
    </div>
  );
}
