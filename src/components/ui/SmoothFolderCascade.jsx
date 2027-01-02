import React, { useEffect, useId, useRef, useState } from 'react';
import { ChevronLeft, FileText } from 'lucide-react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion } from 'framer-motion';

const DURATION_INSTANT = { duration: 0 };
const EASE_OUT = [0.23, 1, 0.32, 1];
const cn = (...args) => args.filter(Boolean).join(' ');

function FolderStock({ className = '' }) {
  const back = useId();
  const front = useId();
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 120 100" fill="none">
      <defs>
        <linearGradient id={back} x2="0" y2="1">
          <stop stopColor="#4da3ff" />
          <stop offset="1" stopColor="#0071eb" />
        </linearGradient>
        <linearGradient id={front} x2="0" y2="1">
          <stop stopColor="#66b2ff" />
          <stop offset="1" stopColor="#007aff" />
        </linearGradient>
      </defs>
      <path
        d="M6 15a7 7 0 0 1 7-7h27.5a6 6 0 0 1 4.6 2.2L49 15h58a7 7 0 0 1 7 7v63a7 7 0 0 1-7 7H13a7 7 0 0 1-7-7Z"
        fill={`url(#${back})`}
      />
      <rect x="4" y="34" width="112" height="58" rx="7" fill={`url(#${front})`} />
      <path d="M11 34.6h98" stroke="#ffffff" strokeOpacity=".7" strokeLinecap="round" />
    </svg>
  );
}

/**
 * SmoothFolderCascade — spring-loaded cascading folder tree supporting
 * drag-and-drop or click-to-move file filing.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothFolderCascade({
  className = '',
  file = 'cat-notes.md',
  folder,
  onMove,
}) {
  const reduced = Boolean(useReducedMotion());
  const surface = useRef(null);
  const source = useRef(null);
  const held = useRef(null);
  const pending = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [menu, setMenu] = useState(null);
  const [path, setPath] = useState([]);
  const menuRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const levels = [folder];
  for (const index of menu ?? []) {
    const next = levels.at(-1)?.children?.[index];
    if (next) levels.push(next);
  }

  function show(next) {
    menuRef.current = next;
    setMenu(next);
  }
  function clearHover() {
    window.clearTimeout(pending.current?.timer);
    pending.current = null;
  }
  useEffect(() => () => window.clearTimeout(pending.current?.timer), []);

  function finish(targetPath) {
    clearHover();
    held.current = null;
    setDragging(false);
    show(null);
    if (targetPath) {
      setPath(targetPath);
      onMove?.(targetPath);
    }
  }

  function destination(indices) {
    let current = folder;
    const names = [current.name];
    for (const index of indices) {
      const match = current.children?.[index];
      if (!match) break;
      names.push(match.name);
      current = match;
    }
    return names;
  }

  function queue(indices) {
    const key = indices.join('.');
    if (pending.current?.key === key || menuRef.current?.join('.') === key) return;
    clearHover();
    pending.current = { key, timer: window.setTimeout(() => show(indices), 205) };
  }

  function hover(clientX, clientY) {
    if (!surface.current) return undefined;
    const el = document.elementFromPoint(clientX, clientY)?.closest('[data-folder-path]');
    return el && surface.current.contains(el) ? el.dataset.folderPath : undefined;
  }

  function parse(value) {
    return value === 'root' ? [] : value.split('.').map(Number);
  }

  return (
    <div
      className={cn(
        'relative h-[260px] w-full max-w-[440px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--sunken)]',
        className,
      )}
      ref={surface}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menu !== null) {
          finish();
          source.current?.focus();
        }
      }}
    >
      <button
        aria-expanded={menu !== null}
        aria-label={`Open ${folder.name}`}
        className="absolute top-4 right-3 z-10 grid size-14 cursor-pointer place-items-center rounded-lg px-1 text-[10px] font-semibold text-[var(--text-primary)] hover:bg-[var(--surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        data-folder-path="root"
        onClick={() => show(menu === null ? [] : null)}
        type="button"
      >
        <FolderStock className="h-9 w-11 drop-shadow-sm" />
        <span className="max-w-full truncate">{folder.name}</span>
      </button>

      {path.length ? null : (
        <button
          aria-label={`Move ${file}`}
          className={cn(
            'absolute top-22 right-3 flex w-20 cursor-grab touch-none select-none flex-col items-center rounded-lg p-2 text-center text-[10px] font-semibold text-[var(--text-primary)] hover:bg-[var(--surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] active:cursor-grabbing',
            dragging && 'opacity-25',
          )}
          onClick={(event) => {
            if (!event.detail) show([]);
          }}
          onLostPointerCapture={() => {
            if (held.current) finish();
          }}
          onPointerCancel={() => finish()}
          onPointerDown={(event) => {
            if (event.button !== 0 || !event.isPrimary) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            held.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
          }}
          onPointerMove={(event) => {
            const gesture = held.current;
            if (gesture?.id !== event.pointerId) return;
            if (Math.hypot(event.clientX - gesture.x, event.clientY - gesture.y) < 5 && !dragging) return;
            const bounds = surface.current?.getBoundingClientRect();
            if (!bounds) return;
            setDragging(true);
            x.set(event.clientX - bounds.left);
            y.set(event.clientY - bounds.top);
            const target = hover(event.clientX, event.clientY);
            if (target === undefined) clearHover();
            else queue(parse(target));
          }}
          onPointerUp={(event) => {
            if (held.current?.id !== event.pointerId) return;
            const target = hover(event.clientX, event.clientY);
            finish(dragging && target !== undefined ? destination(parse(target)) : undefined);
          }}
          ref={source}
          type="button"
        >
          <FileText aria-hidden="true" className="mb-1 size-7 text-[var(--text-primary)]" />
          <span className="max-w-full truncate">{file}</span>
        </button>
      )}

      <div className="pointer-events-none absolute inset-x-2 top-5 right-[4.5rem] z-20 flex flex-row-reverse items-start gap-1">
        <AnimatePresence initial={false}>
          {menu === null
            ? null
            : levels.map((level, depth) => {
                const prefix = menu.slice(0, depth);
                const selected = menu[depth];
                return (
                  <motion.div
                    animate={{ opacity: 1, x: 0 }}
                    className="pointer-events-auto w-[110px] min-w-0 shrink-0 rounded-xl border border-[var(--border)] bg-[var(--elevated)] p-1 text-[var(--text-primary)] shadow-md"
                    data-folder-level={depth}
                    exit={{ opacity: 0, x: reduced ? 0 : 5 }}
                    initial={reduced ? false : { opacity: 0, x: 7 }}
                    key={destination(prefix).join('/')}
                    style={{ marginTop: depth * 12 }}
                    transition={reduced ? DURATION_INSTANT : { duration: 0.19, ease: EASE_OUT }}
                  >
                    <div className="truncate px-1.5 py-1 text-[9px] font-semibold text-[var(--text-subtle)]">
                      {level.name}
                    </div>
                    {level.children?.map((child, index) => {
                      const indices = [...prefix, index];
                      return (
                        <button
                          aria-expanded={Boolean(child.children?.length || child.files?.length) && selected === index}
                          className={cn(
                            'flex min-h-7 w-full min-w-0 cursor-pointer items-center gap-1 rounded px-1 text-left text-[10px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]',
                            selected === index
                              ? 'bg-[var(--component-accent-fill,#0071eb)] text-white'
                              : 'hover:bg-[var(--sunken)]',
                          )}
                          data-folder-path={indices.join('.')}
                          key={child.name}
                          onClick={() => show(indices)}
                          type="button"
                        >
                          <ChevronLeft aria-hidden="true" className="size-2.5 shrink-0" />
                          <span className="truncate">{child.name}</span>
                        </button>
                      );
                    })}
                    {dragging || path.length ? null : (
                      <button
                        className="mt-0.5 min-h-7 w-full cursor-pointer truncate rounded px-1.5 text-left text-[9px] font-semibold text-[var(--component-accent,#007aff)] hover:bg-[var(--sunken)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
                        onClick={() => finish(destination(prefix))}
                        type="button"
                      >
                        Move here
                      </button>
                    )}
                  </motion.div>
                );
              })}
        </AnimatePresence>
      </div>

      {dragging ? (
        <motion.div aria-hidden="true" className="pointer-events-none absolute top-0 left-0 z-30" style={{ x, y }}>
          <div className="relative -translate-x-1/2 -translate-y-2/3 text-center drop-shadow-lg">
            <FileText className="mx-auto size-8 text-[var(--text-primary)]" />
            <span className="rounded bg-[var(--surface)] px-1.5 py-0.5 text-[9px] font-semibold text-[var(--text-primary)] shadow">
              {file}
            </span>
          </div>
        </motion.div>
      ) : null}

      <p className="absolute right-4 bottom-3 left-4 text-xs text-[var(--text-secondary)]" role="status">
        {path.length ? `${file} moved to ${path.join(' / ')}` : 'Click Library or drag the file onto a folder'}
      </p>
    </div>
  );
}
