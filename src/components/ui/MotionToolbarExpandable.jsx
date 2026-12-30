import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Folder, Settings, User } from 'lucide-react';

const ITEMS = [
  { id: 'user', label: 'Profile', Icon: User, title: 'Miso the Librarian', body: 'Curating 518 animated React widgets and sunny reading benches.' },
  { id: 'msg', label: 'Notes', Icon: Bell, title: 'Quiet Alerts', body: 'Two new salmon treat reminders scheduled for 16:00.' },
  { id: 'files', label: 'Library', Icon: Folder, title: 'Cat Index', body: 'All MIT component specs and recipes verified and synced.' },
  { id: 'settings', label: 'Optics', Icon: Settings, title: 'Theme Tokens', body: 'Pure neutral ramp paired with one blue interactive accent.' },
];

/**
 * MotionToolbarExpandable — compact bottom toolbar that smoothly reveals
 * an active detail tray directly above its icon row.
 * Adapted from ibelick/motion-primitives (MIT).
 */
export default function MotionToolbarExpandable({ className = '' }) {
  const [active, setActive] = useState(null);
  const current = ITEMS.find((item) => item.id === active);

  return (
    <div className={`flex w-full max-w-[300px] flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-[0_14px_34px_-22px_rgba(0,0,0,0.32)] ${className}`}>
      <AnimatePresence initial={false}>
        {current && (
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            className="border-b border-[var(--border)] p-4"
          >
            <p className="text-[13px] font-semibold text-[var(--text-primary)]">{current.title}</p>
            <p className="mt-1 text-[12px] leading-relaxed text-[var(--text-secondary)]">{current.body}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center justify-between p-1.5" role="toolbar" aria-label="Expandable toolbar">
        {ITEMS.map(({ id, label, Icon }) => {
          const isOn = active === id;
          return (
            <button
              key={id}
              type="button"
              aria-label={label}
              aria-pressed={isOn}
              onClick={() => setActive(isOn ? null : id)}
              className={`relative flex h-9 flex-1 cursor-pointer items-center justify-center rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
                isOn ? 'text-[var(--component-accent,#007aff)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {isOn && (
                <motion.span
                  layoutId="motion-toolbar-exp-pill"
                  transition={{ type: 'spring', stiffness: 480, damping: 36 }}
                  className="absolute inset-0 rounded-xl bg-[var(--sunken)]"
                />
              )}
              <Icon className="relative z-10 h-4 w-4" aria-hidden="true" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
