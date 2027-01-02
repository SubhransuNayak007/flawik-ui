import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronRight, Copy, Star, Trash2, BookOpen } from 'lucide-react';
import PhoneFrame from './PhoneFrame';

/**
 * Interactive twin for dominicstop/react-native-ios-context-menu (React Native):
 * native iOS UIMenu context menu with interactive preview lift, submenu & checkmarks.
 */
export default function IosContextMenuTwin({ platform = 'ios', dark = false }) {
  const [menuOpen, setMenuOpen] = useState(true);
  const [pinned, setPinned] = useState(true);
  const [status, setStatus] = useState('Hold or tap card');
  const isIos = platform === 'ios';

  return (
    <PhoneFrame platform={platform} dark={dark} title="UIMenu">
      <div className="relative flex h-full flex-col gap-3 px-3.5 pb-4 pt-1">
        {/* Source preview card lifts when menu opens */}
        <motion.button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          animate={{ scale: menuOpen ? 1.03 : 1 }}
          transition={{ type: 'spring', stiffness: 420, damping: 28 }}
          className={`relative z-20 flex w-full cursor-pointer items-center gap-3 border border-[var(--m-border)] p-3 text-left shadow-[var(--shadow-md)] focus-visible:outline-2 focus-visible:outline-[var(--m-accent)] ${
            isIos ? 'rounded-[22px]' : 'rounded-[16px]'
          }`}
          style={{ backgroundColor: dark ? 'var(--neutral-900)' : 'var(--neutral-0)' }}
        >
          <span
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl"
            style={{ backgroundColor: 'var(--m-accent-fill)', color: 'var(--neutral-0)' }}
          >
            <BookOpen className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[13px] font-semibold">Reading Archive</span>
            <span className="block truncate text-[10.5px] text-[var(--m-muted)]">{status}</span>
          </span>
        </motion.button>

        {/* Dim backdrop while context menu is active */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              key="dim"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="absolute inset-0 z-10 bg-black/25"
            />
          )}
        </AnimatePresence>

        {/* Native UIMenu popover */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              key="uimenu"
              role="menu"
              initial={{ opacity: 0, scale: 0.88, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -8 }}
              transition={{ type: 'spring', stiffness: 480, damping: 32 }}
              className={`relative z-30 w-[212px] overflow-hidden border border-[var(--m-border)] shadow-[var(--shadow-xl)] backdrop-blur-xl ${
                isIos ? 'rounded-[18px]' : 'rounded-[14px]'
              }`}
              style={{
                backgroundColor: dark ? 'rgba(28,28,28,0.92)' : 'rgba(255,255,255,0.94)',
              }}
            >
              <button
                type="button"
                role="menuitem"
                onClick={() => { setPinned((v) => !v); setStatus(pinned ? 'Unpinned' : 'Pinned'); }}
                className="flex w-full cursor-pointer items-center justify-between border-b border-[var(--m-border)] px-3.5 py-2.5 text-[12px] hover:bg-[var(--m-surface)]"
              >
                <span className="flex items-center gap-2">
                  {pinned ? <Check className="h-3.5 w-3.5" style={{ color: 'var(--m-accent)' }} aria-hidden="true" /> : <span className="w-3.5" />}
                  Pin to top
                </span>
                <Star className="h-3.5 w-3.5 text-[var(--m-muted)]" aria-hidden="true" />
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => { setStatus('Link copied'); setMenuOpen(false); }}
                className="flex w-full cursor-pointer items-center justify-between border-b border-[var(--m-border)] px-3.5 py-2.5 text-[12px] hover:bg-[var(--m-surface)]"
              >
                <span className="pl-5">Copy link</span>
                <Copy className="h-3.5 w-3.5 text-[var(--m-muted)]" aria-hidden="true" />
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => { setStatus('Opened submenu'); setMenuOpen(false); }}
                className="flex w-full cursor-pointer items-center justify-between border-b border-[var(--m-border)] px-3.5 py-2.5 text-[12px] hover:bg-[var(--m-surface)]"
              >
                <span className="pl-5">Move to folder</span>
                <ChevronRight className="h-3.5 w-3.5 text-[var(--m-muted)]" aria-hidden="true" />
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => { setStatus('Deleted'); setMenuOpen(false); }}
                className="flex w-full cursor-pointer items-center justify-between px-3.5 py-2.5 text-[12px] font-semibold hover:bg-[var(--m-surface)]"
              >
                <span className="pl-5">Delete</span>
                <Trash2 className="h-3.5 w-3.5 text-[var(--m-muted)]" aria-hidden="true" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PhoneFrame>
  );
}
