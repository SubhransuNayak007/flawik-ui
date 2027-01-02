import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, CheckCircle2, ShieldAlert } from 'lucide-react';
import PhoneFrame from './PhoneFrame';

/**
 * Interactive toast + adaptive alert dialog twin.
 * Models `nandorojo/burnt` (RN), `exyte/PopupView` (iOS), and
 * `composablehorizons/compose-unstyled` / `MohamedRejeb/Calf` adaptive dialogs.
 */
export default function ToastDialogTwin({ platform = 'ios', dark = false }) {
  const [toast, setToast] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const isIos = platform === 'ios';

  const triggerToast = (label) => {
    setToast(label);
    setTimeout(() => setToast((cur) => (cur === label ? null : cur)), 2200);
  };

  return (
    <PhoneFrame platform={platform} dark={dark} title="Alerts">
      <div className="relative flex h-full flex-col gap-2.5 px-3.5 pb-4 pt-1">
        <p className="text-[11.5px] text-[var(--m-muted)]">
          Compare {isIos ? 'iOS pill toasts and frosted alerts' : 'Material snackbars and dialogs'}.
        </p>

        <button
          type="button"
          onClick={() => triggerToast('Saved to reading shelf')}
          className={`flex items-center justify-between border border-[var(--m-border)] bg-[var(--m-surface)] px-3.5 py-3 text-left text-[12.5px] font-semibold active:scale-[0.98] transition-transform focus-visible:outline-2 focus-visible:outline-[var(--m-accent)] ${
            isIos ? 'rounded-2xl' : 'rounded-xl'
          }`}
        >
          <span>Show floating toast</span>
          <Bell className="h-4 w-4 text-[var(--m-muted)]" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => setDialogOpen(true)}
          className={`flex items-center justify-between px-3.5 py-3 text-left text-[12.5px] font-semibold text-[#FFFFFF] active:scale-[0.98] transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--m-accent)] ${
            isIos ? 'rounded-2xl' : 'rounded-xl'
          }`}
          style={{ backgroundColor: 'var(--m-accent-fill)' }}
        >
          <span>Open adaptive dialog</span>
          <ShieldAlert className="h-4 w-4" aria-hidden="true" />
        </button>

        {/* Floating toast (iOS top pill vs Android bottom snackbar) */}
        <AnimatePresence>
          {toast ? (
            <motion.div
              key="toast"
              initial={{ opacity: 0, y: isIos ? -18 : 18, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: isIos ? -12 : 12, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 460, damping: 32 }}
              className={`absolute left-3.5 right-3.5 z-30 flex items-center gap-2 border border-[var(--m-border)] px-3.5 py-2.5 text-[12px] font-semibold shadow-[0_12px_30px_rgba(0,0,0,0.22)] ${
                isIos ? 'top-2 rounded-full backdrop-blur-xl' : 'bottom-3 rounded-xl'
              }`}
              style={{
                backgroundColor: dark ? 'rgba(30,30,30,0.92)' : 'rgba(255,255,255,0.94)',
              }}
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: 'var(--m-accent)' }} aria-hidden="true" />
              <span className="truncate">{toast}</span>
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* Adaptive dialog overlay */}
        <AnimatePresence>
          {dialogOpen ? (
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-40 flex items-center justify-center bg-[#000000]/45 px-4 backdrop-blur-[2px]"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 6 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                role="dialog"
                aria-modal="true"
                aria-label="Clear reading queue"
                className={`w-full border border-[var(--m-border)] shadow-[0_24px_48px_rgba(0,0,0,0.35)] ${
                  isIos ? 'overflow-hidden rounded-[22px] text-center' : 'rounded-[24px] p-4 text-left'
                }`}
                style={{ backgroundColor: dark ? '#1C1C1C' : '#FFFFFF' }}
              >
                <div className={isIos ? 'px-4 py-4' : ''}>
                  <h5 className="text-[14.5px] font-semibold">Reset sample shelf?</h5>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-[var(--m-muted)]">
                    This restores the cat library bookmarks to their default order.
                  </p>
                </div>
                {isIos ? (
                  <div className="grid grid-cols-2 divide-x divide-[var(--m-border)] border-t border-[var(--m-border)] text-[13px]">
                    <button
                      type="button"
                      onClick={() => setDialogOpen(false)}
                      className="py-2.5 text-[var(--m-muted)] focus-visible:outline-2 focus-visible:outline-[var(--m-accent)]"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDialogOpen(false);
                        triggerToast('Shelf reset');
                      }}
                      className="py-2.5 font-semibold focus-visible:outline-2 focus-visible:outline-[var(--m-accent)]"
                      style={{ color: 'var(--m-accent)' }}
                    >
                      Reset
                    </button>
                  </div>
                ) : (
                  <div className="mt-4 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setDialogOpen(false)}
                      className="rounded-full px-3.5 py-1.5 text-[12px] font-semibold text-[var(--m-muted)] focus-visible:outline-2 focus-visible:outline-[var(--m-accent)]"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDialogOpen(false);
                        triggerToast('Shelf reset');
                      }}
                      className="rounded-full px-3.5 py-1.5 text-[12px] font-semibold text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-[var(--m-accent)]"
                      style={{ backgroundColor: 'var(--m-accent-fill)' }}
                    >
                      Reset
                    </button>
                  </div>
                )}
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </PhoneFrame>
  );
}
