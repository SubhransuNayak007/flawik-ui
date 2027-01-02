import React, { useRef, useState } from 'react';
import { BookOpen, Cat, Compass, FolderArchive, Menu, Sparkles, X } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';

const cn = (...c) => c.filter(Boolean).join(' ');

const DEFAULT_ITEMS = [
  { title: 'Specimens', icon: <Cat className="h-5 w-5" />, href: '#specimens' },
  { title: 'Library', icon: <BookOpen className="h-5 w-5" />, href: '#library' },
  { title: 'Index', icon: <Compass className="h-5 w-5" />, href: '#index' },
  { title: 'Archive', icon: <FolderArchive className="h-5 w-5" />, href: '#archive' },
  { title: 'Notes', icon: <Sparkles className="h-5 w-5" />, href: '#notes' },
];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface)]';

/**
 * AnimataAnimatedDock — macOS-style magnification dock with spring scale on pointer proximity and a compact mobile toggle.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataAnimatedDock({
  items = DEFAULT_ITEMS,
  largeClassName = '',
  smallClassName = '',
}) {
  return (
    <>
      <LargeDock items={items} className={largeClassName} />
      <SmallDock items={items} className={smallClassName} />
    </>
  );
}

function LargeDock({ items, className }) {
  const mouseXPosition = useMotionValue(Infinity);

  return (
    <motion.div
      onMouseMove={(e) => mouseXPosition.set(e.pageX)}
      onMouseLeave={() => mouseXPosition.set(Infinity)}
      className={cn(
        'mx-auto hidden h-16 items-end gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/90 px-4 pb-3 shadow-sm backdrop-blur-md md:flex',
        className,
      )}
    >
      {items.map((item) => (
        <DockIcon mouseX={mouseXPosition} key={item.title} {...item} />
      ))}
    </motion.div>
  );
}

function DockIcon({ mouseX, title, icon, href }) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);

  const distanceFromMouse = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const scaleTransform = useTransform(distanceFromMouse, [-140, 0, 140], [1, 1.55, 1]);
  const scale = useSpring(scaleTransform, { mass: 0.1, stiffness: 180, damping: 14 });

  return (
    <a href={href} aria-label={title} className={cn('rounded-full', FOCUS)}>
      <motion.div
        ref={ref}
        style={{ scale: reduceMotion ? 1 : scale }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative flex h-10 w-10 origin-bottom items-center justify-center rounded-full border border-[var(--border)] bg-[var(--sunken)] text-[var(--text-primary)] shadow-sm transition-colors hover:border-[var(--component-accent)] hover:text-[var(--component-accent)]"
      >
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 2 }}
              className="pointer-events-none absolute -top-8 left-1/2 w-fit -translate-x-1/2 whitespace-nowrap rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 text-xs font-medium text-[var(--text-primary)] shadow-sm"
            >
              {title}
            </motion.div>
          )}
        </AnimatePresence>
        <div className="flex items-center justify-center">{icon}</div>
      </motion.div>
    </a>
  );
}

function SmallDock({ items, className }) {
  const [isOpen, setIsOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <div className={cn('relative block md:hidden', className)}>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="absolute inset-x-0 bottom-full mb-2 flex flex-col gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {items.map((item, index) => (
              <motion.div
                key={item.title}
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={
                  reduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 8, transition: { delay: index * 0.04 } }
                }
                transition={{ delay: reduceMotion ? 0 : (items.length - 1 - index) * 0.04 }}
              >
                <a
                  href={item.href}
                  aria-label={item.title}
                  className={cn(
                    'flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] shadow-md',
                    FOCUS,
                  )}
                >
                  <div className="flex h-4 w-4 items-center justify-center">{item.icon}</div>
                </a>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close dock menu' : 'Open dock menu'}
        onClick={() => setIsOpen((v) => !v)}
        className={cn(
          'flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] shadow-md',
          FOCUS,
        )}
      >
        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>
    </div>
  );
}
