import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Archive, Check, CheckCheck, Undo2 } from 'lucide-react';

const SEED = [
  { id: 'n1', title: 'Miso tagged a new sunbeam preset', time: '2m ago', type: 'mention', read: false },
  { id: 'n2', title: 'Chart studio SVG warning cleared', time: '14m ago', type: 'system', read: false },
  { id: 'n3', title: 'Clover added notes to Token Workbench', time: '1h ago', type: 'mention', read: true },
  { id: 'n4', title: 'Monochrome check passed across 888 files', time: '3h ago', type: 'system', read: true },
];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * LayeredNotificationCenter — interactive inbox with spring category tabs,
 * live unread count, read toggles, mark-all-read, and archive with Undo.
 */
export default function LayeredNotificationCenter({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [items, setItems] = useState(SEED);
  const [tab, setTab] = useState('all');
  const [archived, setArchived] = useState(null);

  const unreadCount = items.filter((i) => !i.read).length;

  const visible = useMemo(() => {
    if (tab === 'unread') return items.filter((i) => !i.read);
    if (tab === 'mentions') return items.filter((i) => i.type === 'mention');
    return items;
  }, [items, tab]);

  const toggleRead = (id) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, read: !it.read } : it)));
  };

  const markAllRead = () => {
    setItems((prev) => prev.map((it) => ({ ...it, read: true })));
  };

  const archiveOne = (item) => {
    setArchived(item);
    setItems((prev) => prev.filter((it) => it.id !== item.id));
  };

  const undoArchive = () => {
    if (!archived) return;
    setItems((prev) => [archived, ...prev]);
    setArchived(null);
  };

  return (
    <div className={`w-full max-w-[420px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${className}`}>
      <div className="flex items-center justify-between gap-2 pb-3">
        <div className="flex items-center gap-2">
          <p className="text-[14px] font-semibold text-[var(--text-primary)]">Notifications</p>
          <span className="rounded-full bg-[var(--component-accent)]/12 px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-[var(--component-accent)]">
            {unreadCount} unread
          </span>
        </div>
        <button
          type="button"
          disabled={unreadCount === 0}
          onClick={markAllRead}
          className={`flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-40 ${FOCUS}`}
        >
          <CheckCheck className="h-3.5 w-3.5" />
          Mark all read
        </button>
      </div>

      <div className="relative flex gap-1 rounded-xl bg-[var(--sunken)] p-1" role="tablist" aria-label="Notification filter">
        {[
          { id: 'all', label: 'All' },
          { id: 'unread', label: 'Unread' },
          { id: 'mentions', label: 'Mentions' },
        ].map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(t.id)}
              className={`relative z-10 flex-1 rounded-lg px-2 py-1 text-[11px] font-semibold transition-colors ${
                active ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'
              } ${FOCUS}`}
            >
              {active && (
                <motion.span
                  layoutId="notifTabPill"
                  transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-lg bg-[var(--surface)] shadow-xs"
                />
              )}
              {t.label}
            </button>
          );
        })}
      </div>

      <div className="mt-3 min-h-[210px] space-y-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -24 }}
              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
              className={`flex items-start justify-between gap-2 rounded-2xl border p-3 ${
                item.read
                  ? 'border-[var(--border)] bg-[var(--surface)]'
                  : 'border-[var(--component-accent)]/35 bg-[var(--component-accent)]/5'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleRead(item.id)}
                className={`min-w-0 flex-1 text-left ${FOCUS}`}
              >
                <p className={`text-[12px] leading-snug ${item.read ? 'text-[var(--text-secondary)]' : 'font-semibold text-[var(--text-primary)]'}`}>
                  {item.title}
                </p>
                <p className="mt-1 font-mono text-[10px] text-[var(--text-subtle)]">
                  {item.time}, {item.read ? 'Read' : 'Unread'}
                </p>
              </button>
              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={() => toggleRead(item.id)}
                  aria-label={item.read ? 'Mark unread' : 'Mark read'}
                  className={`flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--component-accent)] ${FOCUS}`}
                >
                  <Check className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => archiveOne(item)}
                  aria-label={`Archive ${item.title}`}
                  className={`flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] ${FOCUS}`}
                >
                  <Archive className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {visible.length === 0 && (
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--elevated)] px-4 py-8 text-center text-[12px] text-[var(--text-secondary)]">
            Nothing left in this filter.
          </div>
        )}
      </div>

      {archived && (
        <div className="mt-3 flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--sunken)] px-3 py-2 text-[11px]">
          <span className="truncate text-[var(--text-secondary)]">Archived item</span>
          <button
            type="button"
            onClick={undoArchive}
            className={`ml-2 flex shrink-0 items-center gap-1 font-semibold text-[var(--component-accent)] ${FOCUS}`}
          >
            <Undo2 className="h-3 w-3" />
            Undo
          </button>
        </div>
      )}
    </div>
  );
}
