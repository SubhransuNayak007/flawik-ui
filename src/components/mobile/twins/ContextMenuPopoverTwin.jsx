import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MoreHorizontal, Copy, Pin, Archive, Trash2, BookOpen } from 'lucide-react';
import PhoneFrame from './PhoneFrame';

const MENU_ITEMS = [
  { id: 'pin', label: 'Pin to shelf', Icon: Pin },
  { id: 'copy', label: 'Copy citation', Icon: Copy },
  { id: 'archive', label: 'Archive note', Icon: Archive },
  { id: 'delete', label: 'Remove item', Icon: Trash2 },
];

/**
 * Interactive native context menu & popover twin.
 * Models `nandorojo/zeego`, `nathantannar4/Transmission`,
 * and `wix/react-native-ui-lib` floating menus.
 */
export default function ContextMenuPopoverTwin({ platform = 'ios', dark = false }) {
  const [open, setOpen] = useState(true);
  const [lastAction, setLastAction] = useState('Tap an action');
  const isIos = platform === 'ios';

  return (
    <PhoneFrame platform={platform} dark={dark} title="Menus">
      <div className="relative flex h-full flex-col gap-3 px-3.5 pb-4 pt-1">
        <div
          className={`flex items-center justify-between border border-[var(--m-border)] bg-[var(--m-surface)] px-3.5 py-3 ${
            isIos ? 'rounded-2xl' : 'rounded-xl'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--m-border)] bg-[var(--m-bg)]">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[12.5px] font-semibold">Quiet Afternoon</p>
              <p className="text-[10.5px] text-[var(--m-muted)]">{lastAction}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle context menu"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--m-border)] bg-[var(--m-bg)] focus-visible:outline-2 focus-visible:outline-[var(--m-accent)]"
          >
            <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <AnimatePresence>
          {open ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: -6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -4 }}
              transition={{ type: 'spring', stiffness: 480, damping: 32 }}
              role="menu"
              className={`self-end w-[200px] overflow-hidden border p-1 shadow-[0_18px_40px_rgba(0,0,0,0.24)] backdrop-blur-xl ${
                isIos ? 'rounded-[18px]' : 'rounded-[14px]'
              }`}
              style={{
                backgroundColor: dark ? 'rgba(28,28,28,0.88)' : 'rgba(255,255,255,0.92)',
                borderColor: dark ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.09)',
              }}
            >
              {MENU_ITEMS.map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setLastAction(`${label} selected`);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between px-3 py-2 text-left text-[12px] transition-colors hover:bg-[var(--m-surface)] focus-visible:outline-2 focus-visible:outline-[var(--m-accent)] ${
                    isIos ? 'rounded-[12px]' : 'rounded-[8px]'
                  }`}
                >
                  <span className={id === 'delete' ? 'font-semibold' : ''}>{label}</span>
                  <Icon className="h-3.5 w-3.5 text-[var(--m-muted)]" aria-hidden="true" />
                </button>
              ))}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </PhoneFrame>
  );
}
