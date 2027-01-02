import React from 'react';
import { BookOpen } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

function DefaultLogo() {
  return (
    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--sunken)] border border-[var(--border)]">
      <BookOpen className="h-4 w-4 text-[var(--component-accent)]" aria-hidden="true" />
    </div>
  );
}

/**
 * AnimataNotificationCard — entrance-animated alert card with a floating user pill below.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataNotificationCard({
  title = 'Library Desk',
  message = 'Your reserved copy of Midnight Tabby Tales is ready on Shelf A.',
  userInfo = {
    name: 'Miso',
    title: 'Head Archivist',
    avatar: '/images/cats/moon-cat.jpg',
  },
  Logo = DefaultLogo,
}) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative mb-20 w-[400px] max-w-full">
      <motion.div
        initial={prefersReduced ? { opacity: 0 } : { y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 text-[var(--text-primary)] shadow-md"
      >
        <div className="flex items-center gap-3">
          <Logo />
          <h4 className="text-sm font-semibold text-[var(--text-secondary)]">{title}</h4>
        </div>
        <p className="mt-2 ml-11 text-sm font-medium text-[var(--text-primary)]">{message}</p>
      </motion.div>

      <div className="flex justify-center">
        <motion.div
          initial={prefersReduced ? { opacity: 0 } : { y: 0, opacity: 0 }}
          animate={{ y: 56, opacity: 1 }}
          transition={{ delay: prefersReduced ? 0 : 0.3, duration: 0.45, ease: 'easeOut' }}
          className="absolute -bottom-4 w-3/5 rounded-full bg-[var(--component-accent-fill)] p-2 shadow-md"
        >
          <div className="flex items-center gap-3">
            <img
              src={userInfo.avatar}
              alt={userInfo.name}
              className="h-9 w-9 rounded-full border-2 border-white object-cover"
            />
            <div className="min-w-0">
              <h4 className="truncate text-sm font-semibold leading-tight text-[var(--text-inverse)]">
                {userInfo.name}
              </h4>
              <p className="truncate text-xs text-white/80">{userInfo.title}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
