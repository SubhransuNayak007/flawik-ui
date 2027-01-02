import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BookMarked, Check, ChevronDown, LogOut, Moon, Settings, Sun } from 'lucide-react';

const SAMPLE_ACCOUNTS = [
  { id: 'milo', name: 'Milo Keeper', email: 'milo@flawik.cat', initials: 'MK', role: 'Head Librarian' },
  { id: 'luna', name: 'Luna Archive', email: 'luna@flawik.cat', initials: 'LA', role: 'Night Desk' },
];

/**
 * KokonutProfileDropdown — compact account switcher, theme toggle, and profile action menu.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutProfileDropdown({
  accounts = SAMPLE_ACCOUNTS,
  className = '',
}) {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState(accounts[0]?.id);
  const [theme, setTheme] = useState('light');
  const reduceMotion = useReducedMotion();

  const current = accounts.find((a) => a.id === activeId) || accounts[0];

  return (
    <div className={`relative inline-block text-left ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="inline-flex h-10 cursor-pointer items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] pl-1.5 pr-3 text-[13px] font-semibold text-[var(--text-primary)] hover:bg-[var(--sunken)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--component-accent-fill,#0071eb)] text-[11px] font-semibold text-white">
          {current?.initials}
        </span>
        <span>{current?.name}</span>
        <ChevronDown className={`h-3.5 w-3.5 text-[var(--text-secondary)] transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -4, scale: 0.97 }}
            transition={{ duration: 0.16 }}
            className="absolute right-0 z-30 mt-2 w-60 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-1.5 shadow-lg"
          >
            <div className="px-2.5 py-1.5">
              <div className="text-[12px] font-semibold text-[var(--text-primary)]">{current?.name}</div>
              <div className="text-[11px] text-[var(--text-subtle)]">{current?.email}</div>
            </div>

            <div className="my-1 h-px bg-[var(--border)]" />

            <div className="space-y-0.5">
              {accounts.map((acc) => (
                <button
                  key={acc.id}
                  type="button"
                  onClick={() => setActiveId(acc.id)}
                  className="flex w-full cursor-pointer items-center justify-between rounded-lg px-2.5 py-1.5 text-[12px] text-[var(--text-primary)] hover:bg-[var(--sunken)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
                >
                  <span>{acc.name}</span>
                  {acc.id === activeId && <Check className="h-3.5 w-3.5 text-[var(--component-accent,#007aff)]" aria-hidden="true" />}
                </button>
              ))}
            </div>

            <div className="my-1 h-px bg-[var(--border)]" />

            <button
              type="button"
              onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
              className="flex w-full cursor-pointer items-center justify-between rounded-lg px-2.5 py-1.5 text-[12px] text-[var(--text-secondary)] hover:bg-[var(--sunken)] hover:text-[var(--text-primary)]"
            >
              <span className="inline-flex items-center gap-2">
                {theme === 'light' ? <Sun className="h-3.5 w-3.5" aria-hidden="true" /> : <Moon className="h-3.5 w-3.5" aria-hidden="true" />}
                Appearance
              </span>
              <span className="text-[11px] font-semibold capitalize">{theme}</span>
            </button>

            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 py-1.5 text-[12px] text-[var(--text-secondary)] hover:bg-[var(--sunken)] hover:text-[var(--text-primary)]"
            >
              <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
              Shelf bookmarks
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 py-1.5 text-[12px] text-[var(--text-secondary)] hover:bg-[var(--sunken)] hover:text-[var(--text-primary)]"
            >
              <Settings className="h-3.5 w-3.5" aria-hidden="true" />
              Desk preferences
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 py-1.5 text-[12px] text-[var(--text-secondary)] hover:bg-[var(--sunken)] hover:text-[var(--text-primary)]"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              Sign out
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
