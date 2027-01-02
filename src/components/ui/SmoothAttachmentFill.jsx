import { FileText, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef } from 'react';

const DURATION_INSTANT = { duration: 0 };
const EASE_OUT = [0.23, 1, 0.32, 1];

const cx = (...args) => args.filter(Boolean).join(' ');

const normalize = (degree) =>
  Number.isFinite(degree) ? Math.min(1, Math.max(0, degree)) : 0;

/**
 * SmoothAttachmentFill — attachment tile strip that fills from bottom to top with upload progress.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothAttachmentFill({
  attachments = [],
  className,
  onRemove,
}) {
  const reduced = useReducedMotion();
  const focusTarget = useRef(null);
  const items = useRef(new Map());
  const strip = useRef(null);

  useEffect(() => {
    const target = focusTarget.current;
    if (target === null) return;
    focusTarget.current = null;
    const next = attachments.find((item) => item.id === target);
    const element = next ? items.current.get(next.id) : strip.current;
    element?.focus({ preventScroll: true });
  }, [attachments]);

  return (
    <ul
      aria-label="Attachments"
      className={cx(
        'flex min-h-0 flex-wrap gap-2 rounded-xl outline-none focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]',
        className,
      )}
      ref={strip}
      tabIndex={-1}
    >
      <AnimatePresence initial={false} mode="popLayout">
        {attachments.map((item, index) => {
          const progress = normalize(item.progress);
          const status = item.status ?? (progress === 1 ? 'ready' : 'uploading');
          const amount = status === 'ready' ? 1 : progress;
          const percent = Math.round(amount * 100);
          const isImageUpload = Boolean(item.thumbnail) && status === 'uploading';
          const inkOpacity = isImageUpload
            ? { photo: 0.65 + amount * 0.35, wash: 0.53 + amount * 0.34 }
            : { photo: 1, wash: 1 };
          const fillTransition = reduced
            ? DURATION_INSTANT
            : { duration: 0.14, ease: EASE_OUT };
          const terminalLabel =
            status === 'error' ? 'Upload failed' : 'Uploaded';
          const note =
            status === 'uploading' ? `Uploading, ${percent}%` : terminalLabel;
          const shape =
            'absolute inset-0 grid place-items-center overflow-hidden rounded-xl [&_img]:size-full [&_img]:object-cover';

          return (
            <motion.li
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="group relative size-[3.5rem] shrink-0"
              data-attachment-state={status}
              exit={{
                opacity: 0,
                scale: reduced ? 1 : 0.94,
                y: reduced ? 0 : -5,
              }}
              initial={reduced ? false : { opacity: 0, scale: 0.95, y: 5 }}
              key={item.id}
              layout={reduced ? false : 'position'}
              transition={
                reduced ? DURATION_INSTANT : { duration: 0.23, ease: EASE_OUT }
              }
            >
              <span className="sr-only">
                {item.name}, {note}
              </span>
              <motion.div
                aria-hidden="true"
                animate={{ opacity: inkOpacity.wash }}
                className={cx(
                  shape,
                  'border border-[var(--border)] bg-[var(--sunken)] text-[var(--text-subtle)] grayscale',
                )}
                data-attachment-wash=""
                initial={false}
                transition={fillTransition}
              >
                {item.thumbnail ?? <FileText className="size-5" />}
              </motion.div>
              <motion.div
                animate={{
                  clipPath: `inset(${(1 - amount) * 100}% 0 0 0)`,
                  opacity: inkOpacity.photo,
                }}
                aria-hidden="true"
                className={cx(
                  shape,
                  item.thumbnail
                    ? 'bg-[var(--sunken)]'
                    : 'bg-[var(--component-accent)]/15 text-[var(--component-accent)]',
                  status === 'error' &&
                    'bg-[var(--sunken)] text-[var(--text-primary)]',
                )}
                data-attachment-color=""
                initial={false}
                transition={fillTransition}
              >
                {item.thumbnail ?? <FileText className="size-5" />}
              </motion.div>
              {isImageUpload ? (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl"
                >
                  <motion.div
                    animate={{ y: `${(1 - amount) * 100}%` }}
                    className="absolute inset-0 border-t-2 border-[var(--component-accent)]"
                    initial={false}
                    transition={fillTransition}
                  />
                </div>
              ) : null}
              {status === 'uploading' ? (
                <div
                  aria-label={`Uploading ${item.name}`}
                  aria-valuemax={100}
                  aria-valuemin={0}
                  aria-valuenow={percent}
                  className="absolute bottom-1.5 left-1/2 z-10 -translate-x-1/2 rounded-full bg-[var(--surface)]/95 px-1.5 text-center text-[9px] font-semibold text-[var(--text-primary)] tabular-nums shadow-sm"
                  role="progressbar"
                >
                  {percent}%
                </div>
              ) : null}
              {status === 'error' ? (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-1 bottom-1 truncate rounded bg-[var(--surface)]/90 text-center text-[8px] font-semibold text-[var(--text-primary)]"
                >
                  Failed
                </span>
              ) : null}
              {onRemove ? (
                <button
                  aria-label={`Remove ${item.name}`}
                  className="absolute -top-2 -right-2 z-20 grid size-7 cursor-pointer place-items-center rounded-full text-[var(--text-primary)] outline-none transition-opacity focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-[var(--component-accent)] sm:opacity-0 sm:group-hover:opacity-100"
                  onClick={(event) => {
                    if (event.detail === 0) {
                      focusTarget.current =
                        attachments[index + 1]?.id ??
                        attachments[index - 1]?.id ??
                        '';
                    }
                    onRemove(item);
                  }}
                  ref={(button) => {
                    if (button) {
                      items.current.set(item.id, button);
                    } else {
                      items.current.delete(item.id);
                    }
                  }}
                  type="button"
                >
                  <span className="grid size-5 place-items-center rounded-full bg-[var(--text-primary)] text-[var(--text-inverse)]">
                    <X aria-hidden="true" className="size-3" />
                  </span>
                </button>
              ) : null}
            </motion.li>
          );
        })}
      </AnimatePresence>
    </ul>
  );
}
