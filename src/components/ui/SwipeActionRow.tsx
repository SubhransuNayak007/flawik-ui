import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Archive, Pin, RotateCcw, Trash2 } from 'lucide-react';

interface RowItem {
  id: string;
  title: string;
  meta: string;
  pinned: boolean;
}

const INITIAL: RowItem[] = [
  { id: '1', title: 'Mochi nap log', meta: 'Updated 12m ago', pinned: false },
  { id: '2', title: 'Card motion spec', meta: 'Updated 1h ago', pinned: true },
  { id: '3', title: 'Window sill measurements', meta: 'Updated yesterday', pinned: false },
];

export default function SwipeActionRow() {
  const [rows, setRows] = useState<RowItem[]>(INITIAL);
  const [lastRemoved, setLastRemoved] = useState<RowItem | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);

  const remove = (item: RowItem) => {
    setLastRemoved(item);
    setRows((prev) => prev.filter((r) => r.id !== item.id));
    setOpenId(null);
  };

  const togglePin = (id: string) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, pinned: !r.pinned } : r)));
    setOpenId(null);
  };

  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      {rows.map((row) => {
        const isOpen = openId === row.id;
        return (
          <div
            key={row.id}
            className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--sunken)]"
          >
            <div className="absolute inset-y-0 right-0 flex items-center gap-1 pr-2">
              <button
                type="button"
                aria-label={row.pinned ? 'Unpin' : 'Pin'}
                onClick={() => togglePin(row.id)}
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--component-accent-fill,#0071eb)] text-white outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Pin className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Archive"
                onClick={() => remove(row)}
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
              >
                <Archive className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Delete"
                onClick={() => remove(row)}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <motion.div
              drag="x"
              dragConstraints={{ left: -124, right: 0 }}
              dragElastic={0.1}
              onDragEnd={(_, info) => {
                if (info.offset.x < -48) setOpenId(row.id);
                else setOpenId(null);
              }}
              animate={{ x: isOpen ? -124 : 0 }}
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              onClick={() => setOpenId(isOpen ? null : row.id)}
              className="relative z-10 flex cursor-grab items-center justify-between bg-[var(--surface)] px-4 py-3.5 active:cursor-grabbing"
            >
              <div>
                <p className="text-[14px] font-semibold text-[var(--text-primary)]">{row.title}</p>
                <p className="text-[12px] text-[var(--text-secondary)]">{row.meta}</p>
              </div>
              {row.pinned && (
                <Pin className="h-3.5 w-3.5 text-[var(--component-accent,#007aff)]" aria-hidden="true" />
              )}
            </motion.div>
          </div>
        );
      })}

      {lastRemoved && (
        <div className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--elevated)] px-3.5 py-2 text-[12px]">
          <span className="text-[var(--text-secondary)]">Removed “{lastRemoved.title}”</span>
          <button
            type="button"
            onClick={() => {
              setRows((prev) => [...prev, lastRemoved]);
              setLastRemoved(null);
            }}
            className="inline-flex items-center gap-1 font-semibold text-[var(--component-accent,#007aff)] outline-none hover:underline focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>Undo</span>
          </button>
        </div>
      )}
    </div>
  );
}
