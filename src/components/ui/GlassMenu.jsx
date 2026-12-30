import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, ChevronRight, Download, FolderInput, Heart, MoreHorizontal, Share2, Trash2 } from 'lucide-react';

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

const FOLDERS = ['Sunbeams', 'Favorites', 'Archive'];

/**
 * GlassMenu — round icon button that morphs into a nested frosted glass menu
 * featuring submenu drill-in, saved check toggle, radio folder selection, and shortcuts.
 * Adapted from bilalgursen/liquid-glass (MIT).
 */
export default function GlassMenu({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(true);
  const [subOpen, setSubOpen] = useState(false);
  const [saved, setSaved] = useState(true);
  const [folder, setFolder] = useState('Sunbeams');
  const [notice, setNotice] = useState('');
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (subOpen) setSubOpen(false);
        else setOpen(false);
      }
    };
    const onDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
        setSubOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [open, subOpen]);

  const act = (msg) => {
    setNotice(msg);
    setOpen(false);
    setSubOpen(false);
  };

  return (
    <div ref={wrapRef} className={`relative flex min-h-[290px] w-full max-w-[380px] flex-col items-center justify-center ${className}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-45"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
          maskImage: 'radial-gradient(circle at center, #000 35%, transparent 82%)',
          WebkitMaskImage: 'radial-gradient(circle at center, #000 35%, transparent 82%)',
        }}
      />

      <AnimatePresence mode="popLayout" initial={false}>
        {!open ? (
          <motion.button
            key="dots"
            type="button"
            aria-label="More options"
            aria-haspopup="menu"
            aria-expanded={false}
            onClick={() => setOpen(true)}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.72 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85, transition: { duration: 0.1 } }}
            transition={{ type: 'spring', stiffness: 460, damping: 28 }}
            className={`relative z-10 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/80 text-[var(--text-primary)] backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_12px_28px_-14px_rgba(0,0,0,0.45)] ${FOCUS}`}
          >
            <MoreHorizontal className="h-5 w-5" />
          </motion.button>
        ) : (
          <motion.div
            key="menu"
            role="menu"
            aria-label="Specimen options"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.72 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.82, transition: { duration: 0.12 } }}
            transition={{ type: 'spring', stiffness: 400, damping: 28 }}
            className="relative z-10 w-[240px] rounded-[24px] border border-[var(--border-strong)] bg-[var(--surface)]/85 p-1.5 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_24px_48px_-18px_rgba(0,0,0,0.48)]"
          >
            {!subOpen ? (
              <div className="space-y-0.5">
                <button
                  type="button"
                  role="menuitemcheckbox"
                  aria-checked={saved}
                  onClick={() => setSaved((s) => !s)}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-2xl px-3 py-2 text-[13px] font-semibold text-[var(--text-primary)] hover:bg-[var(--sunken)] ${FOCUS}`}
                >
                  <span className="flex items-center gap-2.5">
                    <Heart className={`h-4 w-4 ${saved ? 'fill-[var(--component-accent,#007aff)] text-[var(--component-accent,#007aff)]' : 'text-[var(--text-secondary)]'}`} />
                    Save to library
                  </span>
                  {saved && <Check className="h-3.5 w-3.5 text-[var(--component-accent,#007aff)]" />}
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => act('Shared link')}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-2xl px-3 py-2 text-[13px] font-semibold text-[var(--text-primary)] hover:bg-[var(--sunken)] ${FOCUS}`}
                >
                  <span className="flex items-center gap-2.5">
                    <Share2 className="h-4 w-4 text-[var(--text-secondary)]" />
                    Share
                  </span>
                  <kbd className="font-mono text-[10px] text-[var(--text-subtle)]">S</kbd>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => act('Downloaded specimen')}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-2xl px-3 py-2 text-[13px] font-semibold text-[var(--text-primary)] hover:bg-[var(--sunken)] ${FOCUS}`}
                >
                  <span className="flex items-center gap-2.5">
                    <Download className="h-4 w-4 text-[var(--text-secondary)]" />
                    Download
                  </span>
                  <kbd className="font-mono text-[10px] text-[var(--text-subtle)]">D</kbd>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  aria-haspopup="menu"
                  onClick={() => setSubOpen(true)}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-2xl px-3 py-2 text-[13px] font-semibold text-[var(--text-primary)] hover:bg-[var(--sunken)] ${FOCUS}`}
                >
                  <span className="flex items-center gap-2.5">
                    <FolderInput className="h-4 w-4 text-[var(--text-secondary)]" />
                    Move to
                  </span>
                  <ChevronRight className="h-3.5 w-3.5 text-[var(--text-subtle)]" />
                </button>
                <div className="my-1 h-px bg-[var(--border)]" role="separator" />
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => act('Deleted entry')}
                  className={`flex w-full cursor-pointer items-center gap-2.5 rounded-2xl px-3 py-2 text-[13px] font-semibold text-[var(--text-primary)] hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)] ${FOCUS}`}
                >
                  <Trash2 className="h-4 w-4" />
                  Delete
                </button>
              </div>
            ) : (
              <div className="space-y-0.5">
                <button
                  type="button"
                  onClick={() => setSubOpen(false)}
                  className={`flex w-full cursor-pointer items-center gap-1.5 rounded-2xl px-3 py-1.5 text-[11px] font-semibold text-[var(--text-secondary)] hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] ${FOCUS}`}
                >
                  Back to menu
                </button>
                <div className="my-1 h-px bg-[var(--border)]" />
                {FOLDERS.map((f) => (
                  <button
                    key={f}
                    type="button"
                    role="menuitemradio"
                    aria-checked={folder === f}
                    onClick={() => { setFolder(f); act(`Moved to ${f}`); }}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-2xl px-3 py-2 text-[13px] font-semibold transition-colors ${
                      folder === f ? 'bg-[var(--component-accent,#007aff)]/12 text-[var(--component-accent,#007aff)]' : 'text-[var(--text-primary)] hover:bg-[var(--sunken)]'
                    } ${FOCUS}`}
                  >
                    {f}
                    {folder === f && <Check className="h-3.5 w-3.5" />}
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {notice && !open && (
        <p className="relative z-10 mt-4 rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-3 py-1 text-[11px] font-semibold text-[var(--text-secondary)]">
          {notice}
        </p>
      )}
    </div>
  );
}
