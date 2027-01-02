import { ArrowUpRight, Globe } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useId, useRef, useState } from 'react';

const SPRING_DEFAULT = {
  bounce: 0.1,
  duration: 0.25,
  type: 'spring',
};
const CLOSE_DELAY_MS = 120;
const CARD_WIDTH_PX = 288;
const VIEWPORT_GUTTER = 12;
const WWW_PREFIX_REGEX = /^www\./;

const cx = (...args) => args.filter(Boolean).join(' ');

const hostOf = (url) => {
  try {
    return new URL(url).hostname.replace(WWW_PREFIX_REGEX, '');
  } catch {
    return url;
  }
};

/**
 * SmoothAiCitation — inline citation pill that reveals a source preview card on hover/focus.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothAiCitation({
  className,
  description,
  favicon,
  label = 1,
  title = 'Flawik Component Library',
  url = 'https://flawik.ui',
}) {
  const shouldReduceMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const cardId = `${useId()}-card`;
  const marker = useRef(null);
  const [offset, setOffset] = useState(0);
  const closeTimeoutRef = useRef(null);

  const alignCard = useCallback(() => {
    const anchor = marker.current;
    if (!anchor) return;
    const { left, width } = anchor.getBoundingClientRect();
    const center = left + width / 2;
    const viewport = document.documentElement.clientWidth;
    const inset = Math.min(viewport / 2, CARD_WIDTH_PX / 2 + VIEWPORT_GUTTER);
    setOffset(Math.min(viewport - inset, Math.max(inset, center)) - center);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    window.addEventListener('resize', alignCard);
    return () => window.removeEventListener('resize', alignCard);
  }, [alignCard, isOpen]);

  const cancelClose = useCallback(() => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  }, []);

  const close = useCallback(() => {
    cancelClose();
    setIsOpen(false);
  }, [cancelClose]);

  const open = () => {
    cancelClose();
    alignCard();
    setIsOpen(true);
  };

  const scheduleClose = () => {
    if (marker.current?.matches(':focus-within')) return;
    cancelClose();
    closeTimeoutRef.current = setTimeout(close, CLOSE_DELAY_MS);
  };

  useEffect(() => cancelClose, [cancelClose]);

  useEffect(() => {
    if (!isOpen) return;
    const handle = (event) => {
      if (event.key === 'Escape') close();
    };
    window.addEventListener('keydown', handle);
    return () => window.removeEventListener('keydown', handle);
  }, [close, isOpen]);

  return (
    <span
      className={cx('relative inline-block align-super', className)}
      onBlur={close}
      onFocus={open}
      onMouseEnter={open}
      onMouseLeave={scheduleClose}
      ref={marker}
    >
      <a
        aria-describedby={isOpen ? cardId : undefined}
        aria-label={`${label}: ${title}`}
        className="inline-flex h-4 min-w-4 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--sunken)] px-1 text-[10px] font-semibold text-[var(--text-primary)] no-underline outline-none transition-colors hover:bg-[var(--elevated)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
        href={url}
        rel="noopener noreferrer"
        target="_blank"
      >
        {label}
      </a>

      <span className="pointer-events-none absolute inset-0 z-50 contain-layout">
        <AnimatePresence>
          {isOpen ? (
            <motion.span
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="pointer-events-auto absolute bottom-full mb-1.5 block rounded-xl border border-[var(--border)] bg-[var(--elevated)] p-3 text-left align-baseline text-[var(--text-primary)] shadow-md"
              exit={
                shouldReduceMotion
                  ? { opacity: 0, transition: { duration: 0 } }
                  : { opacity: 0, scale: 0.94, y: 4 }
              }
              id={cardId}
              initial={
                shouldReduceMotion
                  ? { opacity: 1, scale: 1, y: 0 }
                  : { opacity: 0, scale: 0.94, y: 4 }
              }
              style={{
                left: `calc(50% + ${offset}px)`,
                maxWidth: `calc(100vw - ${VIEWPORT_GUTTER * 2}px)`,
                transformOrigin: `calc(50% - ${offset}px) bottom`,
                translateX: '-50%',
                width: CARD_WIDTH_PX,
              }}
              transition={shouldReduceMotion ? { duration: 0 } : SPRING_DEFAULT}
            >
              <span className="mb-1 flex items-center gap-1.5">
                <span className="flex size-3.5 shrink-0 items-center justify-center overflow-hidden rounded-sm text-[var(--text-secondary)]">
                  {favicon ?? <Globe aria-hidden="true" size={11} />}
                </span>
                <span className="truncate text-xs text-[var(--text-secondary)]">
                  {hostOf(url)}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="ml-auto text-[var(--text-secondary)]"
                  size={12}
                />
              </span>

              <span
                aria-hidden="true"
                className="block text-sm leading-snug font-semibold text-[var(--text-primary)]"
              >
                {title}
              </span>

              {description ? (
                <span className="mt-1 block text-xs leading-relaxed text-[var(--text-secondary)]">
                  {description}
                </span>
              ) : null}
            </motion.span>
          ) : null}
        </AnimatePresence>
      </span>
    </span>
  );
}
