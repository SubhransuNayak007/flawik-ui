'use client';
import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, ChevronLeft, ChevronRight, PenLine, Undo2, X } from 'lucide-react';

const tokens = (text) => text.match(/\s+|[\p{L}\p{N}\p{M}]+(?:['’][\p{L}\p{N}\p{M}]+)*|[^\s]/gu) ?? [];

function compare(original, suggestion) {
  const a = tokens(original);
  const b = tokens(suggestion);
  const parts = [];
  let count = 0;
  const push = (before, after) => {
    const changed = before !== after;
    const last = parts[parts.length - 1];
    if (last && (changed ? last.id >= 0 : last.id < 0)) {
      last.before += before;
      last.after += after;
    } else if (changed && last && parts.length > 1 && !last.before.trim()) {
      const prev = parts[parts.length - 2];
      prev.before += last.before + before;
      prev.after += last.before + after;
      parts.pop();
    } else {
      parts.push({ before, after, id: changed ? count++ : -1 });
    }
  };
  let i = 0;
  let j = 0;
  let m = a.length;
  let n = b.length;
  while (i < m && j < n && a[i] === b[j]) {
    i++;
    j++;
  }
  if (i) push(a.slice(0, i).join(''), b.slice(0, j).join(''));
  while (m > i && n > j && a[m - 1] === b[n - 1]) {
    m--;
    n--;
  }
  const cols = n - j + 1;
  const rows = m - i + 1;
  if (rows * cols > 1000000 || i === m || j === n) {
    if (i < m || j < n) push(a.slice(i, m).join(''), b.slice(j, n).join(''));
  } else {
    const lengths = new Uint32Array(rows * cols);
    const at = (x, y) => (m - x) * cols + n - y;
    for (let x = m - 1; x >= i; x--) {
      for (let y = n - 1; y >= j; y--) {
        lengths[at(x, y)] =
          a[x] === b[y] ? 1 + lengths[at(x + 1, y + 1)] : Math.max(lengths[at(x + 1, y)], lengths[at(x, y + 1)]);
      }
    }
    while (i < m || j < n) {
      if (i < m && j < n && a[i] === b[j]) push(a[i++], b[j++]);
      else if (j === n || (i < m && lengths[at(i + 1, j)] >= lengths[at(i, j + 1)])) push(a[i++], '');
      else push('', b[j++]);
    }
  }
  if (m < a.length) push(a.slice(m).join(''), b.slice(n).join(''));
  return { parts, count };
}

export default function RbRewriteDiff({
  original = 'The library cat naps on the warm shelf every afternoon.',
  suggestion = 'The library cat naps on the sunny window perch every morning.',
  title = 'Suggested edits',
  onChange,
  onComplete,
  addedColor = 'var(--component-accent, #007AFF)',
  removedColor = 'var(--text-secondary, #525252)',
  surfaceColor = 'var(--sunken, #F5F5F5)',
  color = 'var(--text-primary, #0A0A0A)',
  width = 408,
  radius = 22,
  duration = 260,
  fontSize = 15,
  strikeThrough = true,
  className = '',
  style
}) {
  const { parts, count } = useMemo(() => compare(original, suggestion), [original, suggestion]);
  const [review, setReview] = useState({ parts, history: [], active: 0 });
  if (review.parts !== parts) setReview({ parts, history: [], active: 0 });
  const { history, active } = review;
  const decisions = new Map(history.map((edit) => [edit.id, edit.accept]));
  const pending = Array.from({ length: count }, (_, i) => i).filter((i) => !decisions.has(i));
  const index = pending.indexOf(active);
  const complete = pending.length === 0;
  const reduced = useReducedMotion();
  const time = reduced ? 0 : Math.max(duration, 0) / 1000;
  const spring = time ? { type: 'spring', duration: time, bounce: 0.09 } : { duration: 0 };
  const fade = { duration: time * 0.55 };
  const undo = useRef(null);
  const accept = useRef(null);
  const focus = useRef(false);

  useLayoutEffect(() => {
    if (!focus.current) return;
    focus.current = false;
    (complete ? undo : accept).current?.focus({ preventScroll: true });
  }, [complete, history]);

  const move = (id) => setReview({ ...review, active: id });
  const step = (dir) => move(pending[(index + dir + pending.length) % pending.length]);
  const commit = (next, id) => {
    const accepted = new Set(next.filter((edit) => edit.accept).map((edit) => edit.id));
    const text = parts.map((part) => (accepted.has(part.id) ? part.after : part.before)).join('');
    focus.current = next.length === count || next.length === 0 || complete;
    setReview({ parts, history: next, active: id });
    onChange?.(text, count - next.length);
    if (next.length === count) onComplete?.(text);
  };
  const decide = (accepted) => {
    if (complete) return;
    commit([...history, { id: active, accept: accepted }], pending[index + 1] ?? pending[0]);
  };
  const revert = () => {
    const last = history[history.length - 1];
    if (last) commit(history.slice(0, -1), last.id);
  };

  return (
    <div
      className={`[--rd-inner:max(4px,calc(var(--rd-radius)-6px))] box-border max-w-full p-[6px] rounded-[var(--rd-radius)] border border-[var(--border)] [background:var(--rd-bg)] shadow-[0_2px_3px_rgba(0,0,0,0.04),0_10px_24px_-10px_rgba(0,0,0,0.14)] [color:var(--rd-ink)] leading-[1.4] tracking-[-0.015em] ${className}`}
      style={{
        '--rd-bg': surfaceColor,
        '--rd-ink': color,
        '--rd-added': addedColor,
        '--rd-removed': removedColor,
        '--rd-radius': `${radius}px`,
        width,
        ...style
      }}
      role="group"
      aria-label={title}
      onKeyDown={(e) => {
        if (!complete && pending.length > 1 && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
          e.preventDefault();
          step(e.key === 'ArrowRight' ? 1 : -1);
        }
      }}
    >
      <div className="flex items-center justify-between gap-[6px] px-[11px] pt-[3px] pb-[8px] pr-[4px] min-h-[32px]">
        <span className="flex gap-[7px] items-center text-[14px] font-semibold tracking-[-0.02em]" role="status">
          {complete ? <Check size={16} strokeWidth={2.2} /> : <PenLine size={16} strokeWidth={1.9} />}
          {complete ? (count ? 'Edits reviewed' : 'No changes') : title}
        </span>
        {!complete && (
          <div className="flex items-center text-[var(--text-secondary)]">
            <button
              type="button"
              className="cursor-pointer flex items-center justify-center rounded-[10px] border-0 bg-transparent text-inherit w-[30px] h-[30px] hover:bg-[var(--surface)] hover:text-[var(--text-primary)] disabled:opacity-40 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
              disabled={pending.length < 2}
              aria-label="Previous edit"
              onClick={() => step(-1)}
            >
              <ChevronLeft size={15} strokeWidth={2} />
            </button>
            <span className="text-[12px] font-medium min-w-[34px] text-center whitespace-nowrap tabular-nums" aria-live="polite">
              {index + 1} / {pending.length}
            </span>
            <button
              type="button"
              className="cursor-pointer flex items-center justify-center rounded-[10px] border-0 bg-transparent text-inherit w-[30px] h-[30px] hover:bg-[var(--surface)] hover:text-[var(--text-primary)] disabled:opacity-40 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
              disabled={pending.length < 2}
              aria-label="Next edit"
              onClick={() => step(1)}
            >
              <ChevronRight size={15} strokeWidth={2} />
            </button>
          </div>
        )}
        {complete && count > 0 && (
          <button
            type="button"
            ref={undo}
            className="cursor-pointer flex items-center justify-center gap-[5px] border-0 bg-transparent rounded-[10px] px-[10px] h-[30px] text-[13px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
            onClick={revert}
          >
            <Undo2 size={14} strokeWidth={2} /> Undo
          </button>
        )}
      </div>
      <div
        className="px-[16px] py-[14px] box-border leading-[1.9] tracking-[-0.015em] whitespace-pre-wrap [overflow-wrap:anywhere] bg-[var(--surface)] border border-[var(--border)] rounded-[var(--rd-inner)]"
        style={{ fontSize }}
      >
        {parts.map(({ before, after, id }, i) => {
          if (id === -1) {
            if (reduced || original.length > 900) return before;
            return before.split(/(\s+)/).map((word, w) =>
              word.trim() ? (
                <motion.span
                  key={`${i}:${w}`}
                  layout="position"
                  transition={spring}
                  className="inline-block max-w-full align-baseline whitespace-pre-wrap [overflow-wrap:anywhere]"
                >
                  {word}
                </motion.span>
              ) : (
                word
              )
            );
          }
          const chosen = decisions.get(id);
          if (chosen !== undefined) {
            return (
              <motion.span
                key={i}
                className="inline-block max-w-full align-baseline whitespace-pre-wrap [overflow-wrap:anywhere]"
                layout={reduced ? false : 'position'}
                initial={reduced ? false : { opacity: 0.3, y: chosen ? 3 : -3, filter: 'blur(3px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ ...spring, opacity: fade }}
              >
                {chosen ? after : before}
              </motion.span>
            );
          }
          const del = before.trim();
          const ins = after.trim();
          return (
            <motion.button
              type="button"
              key={i}
              layout={reduced ? false : 'position'}
              className="cursor-pointer p-0 border-0 m-0 inline-block max-w-full align-baseline leading-[1.65] text-inherit text-[length:inherit] text-start bg-transparent rounded-[6px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007AFF)] aria-pressed:shadow-[0_2px_0_-1px_var(--component-accent,#007AFF)]"
              data-edit={id}
              aria-pressed={id === active}
              aria-label={del && ins ? `Replace ${del} with ${ins}` : del ? `Remove ${del}` : `Insert ${ins}`}
              onClick={() => move(id)}
              onFocus={() => move(id)}
              initial={false}
              animate={{ opacity: id === active ? 1 : 0.72 }}
              transition={{ ...spring, opacity: fade }}
            >
              {(del || (!del && before)) && (
                <span
                  className="[color:var(--rd-removed)] bg-[var(--sunken)] px-[4px] py-[2px] rounded-[5px] [box-decoration-break:clone]"
                  style={{ textDecorationLine: strikeThrough ? 'line-through' : 'none' }}
                >
                  {del || '␣'}
                </span>
              )}
              {before && after ? ' ' : null}
              {(ins || (!ins && after)) && (
                <span className="[color:var(--rd-added)] bg-[color-mix(in_srgb,var(--rd-added)_12%,transparent)] px-[4px] py-[2px] rounded-[5px] [box-decoration-break:clone]">
                  {ins || '␣'}
                </span>
              )}
            </motion.button>
          );
        })}
      </div>
      <motion.div
        inert={complete}
        aria-hidden={complete}
        className="overflow-hidden"
        initial={false}
        animate={{ height: complete ? 0 : 'auto', opacity: complete ? 0 : 1 }}
        transition={{ ...spring, opacity: fade }}
      >
        <div className="flex items-center gap-[6px] pt-[6px]">
          <button
            type="button"
            className="cursor-pointer border-0 flex items-center justify-center gap-[5px] font-semibold text-[13px] bg-transparent rounded-[10px] px-[10px] h-[32px] mr-auto text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-40 disabled:cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
            disabled={!history.length}
            onClick={revert}
          >
            <Undo2 size={14} strokeWidth={2} /> Undo
          </button>
          <button
            type="button"
            className="cursor-pointer border border-[var(--border)] flex items-center justify-center gap-[5px] font-semibold text-[13px] bg-[var(--surface)] text-[var(--text-primary)] h-[36px] rounded-[var(--rd-inner)] px-[13px] active:scale-[0.97] hover:bg-[var(--elevated)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
            onClick={() => decide(false)}
          >
            <X size={14} strokeWidth={2.2} /> Reject
          </button>
          <button
            type="button"
            ref={accept}
            className="cursor-pointer border-0 flex items-center justify-center gap-[5px] font-semibold text-[13px] bg-[var(--component-accent-fill,#0071EB)] text-[var(--accent-contrast,#FFFFFF)] h-[36px] rounded-[var(--rd-inner)] px-[13px] active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
            onClick={() => decide(true)}
          >
            <Check size={15} strokeWidth={2.4} /> Accept
          </button>
        </div>
      </motion.div>
    </div>
  );
}
