import { ArrowUp, Paperclip, Square, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useCallback, useId, useLayoutEffect, useRef, useState } from 'react';
import { getAIStateAccentColor, getAIStateMotion } from './SmoothAiCore';

const SUBMIT_ICON_SIZE = 17;
const STOP_ICON_SIZE = 13;
const MIN_ROWS = 1;
const MAX_ROWS = 8;
const COUNTER_VISIBLE_RATIO = 0.8;
const SPRING_DEFAULT = { bounce: 0.1, duration: 0.25, type: 'spring' };
const SPRING_SNAPPY = { bounce: 0, duration: 0.2, type: 'spring' };
const EASE_OUT = [0.23, 1, 0.32, 1];
const ATTACHMENT_STAGGER = 0.035;

const cx = (...args) => args.filter(Boolean).join(' ');

const formatSize = (bytes) => {
  const kilobyte = 1024;
  if (bytes < kilobyte) return `${bytes} B`;
  const megabyte = kilobyte * kilobyte;
  if (bytes < megabyte) return `${Math.round(bytes / kilobyte)} KB`;
  return `${(bytes / megabyte).toFixed(1)} MB`;
};

const AIPromptSubmit = ({
  disabled,
  isStreaming,
  onClick,
  shouldReduceMotion,
  speed,
}) => (
  <motion.button
    aria-label={isStreaming ? 'Stop generating' : 'Send message'}
    className={cx(
      'relative flex size-8 items-center justify-center rounded-md outline-none transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]',
      disabled
        ? 'cursor-not-allowed bg-[var(--sunken)] text-[var(--text-subtle)]'
        : 'cursor-pointer bg-[var(--text-primary)] text-[var(--text-inverse)]',
    )}
    disabled={disabled}
    onClick={onClick}
    transition={shouldReduceMotion ? { duration: 0 } : SPRING_DEFAULT}
    type="button"
    whileHover={disabled || shouldReduceMotion ? undefined : { scale: 1.05 }}
    whileTap={disabled || shouldReduceMotion ? undefined : { scale: 0.95 }}
  >
    <AnimatePresence initial={false} mode="popLayout">
      <motion.span
        animate={{ opacity: 1, scale: 1 }}
        className="flex items-center justify-center"
        exit={
          shouldReduceMotion
            ? { opacity: 0, transition: { duration: 0 } }
            : { opacity: 0, scale: 0.6 }
        }
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.6 }}
        key={isStreaming ? 'stop' : 'send'}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { duration: 0.18 / speed, ease: EASE_OUT }
        }
      >
        {isStreaming ? (
          <Square
            aria-hidden="true"
            className="fill-current"
            size={STOP_ICON_SIZE}
            strokeWidth={0}
          />
        ) : (
          <ArrowUp aria-hidden="true" size={SUBMIT_ICON_SIZE} />
        )}
      </motion.span>
    </AnimatePresence>
  </motion.button>
);

/**
 * SmoothAiPromptInput — auto-growing prompt composer with attachments and streaming stop state.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothAiPromptInput({
  'aria-label': ariaLabel = 'Prompt',
  attachments = [],
  children,
  className,
  disabled = false,
  maxLength,
  onAttach,
  onRemoveAttachment,
  onStop,
  onSubmit,
  onValueChange,
  placeholder = 'Ask about Moon Cat or the library…',
  state = 'idle',
  value,
}) {
  const shouldReduceMotion = useReducedMotion();
  const stateMotion = getAIStateMotion(state);
  const accentColor = getAIStateAccentColor(state, 'transparent');

  const textareaRef = useRef(null);
  const [internalValue, setInternalValue] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const counterId = useId();

  const isControlled = value !== undefined;
  const draft = isControlled ? value : internalValue;
  const isStreaming = state === 'streaming';
  const canSubmit = draft.trim().length > 0 && !disabled;

  const resize = useCallback(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    textarea.style.height = 'auto';
    const lineHeight = Number.parseFloat(
      getComputedStyle(textarea).lineHeight || '20',
    );
    const maxHeight = lineHeight * MAX_ROWS;
    textarea.style.height = `${Math.min(textarea.scrollHeight, maxHeight)}px`;
    textarea.style.overflowY =
      textarea.scrollHeight > maxHeight ? 'auto' : 'hidden';
  }, []);

  useLayoutEffect(() => {
    if (draft.length === 0 && textareaRef.current) {
      textareaRef.current.style.height = '';
    }
    resize();
  }, [draft, resize]);

  const handleChange = (event) => {
    const next = event.target.value;
    if (!isControlled) {
      setInternalValue(next);
    }
    onValueChange?.(next);
  };

  const submit = () => {
    if (disabled) return;
    if (isStreaming) {
      onStop?.();
      return;
    }
    if (!canSubmit) return;
    onSubmit?.(draft.trim());
    if (!isControlled) {
      setInternalValue('');
    }
  };

  const handleKeyDown = (event) => {
    if (
      event.key === 'Enter' &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
      submit();
    }
  };

  const counterVisible =
    maxLength !== undefined &&
    draft.length >= maxLength * COUNTER_VISIBLE_RATIO;
  const overLimit = maxLength !== undefined && draft.length > maxLength;

  return (
    <motion.div
      className={cx(
        'relative w-full rounded-xl border bg-[var(--surface)] shadow-xs transition-colors',
        isFocused
          ? 'border-[var(--component-accent)]'
          : 'border-[var(--border)]',
        disabled &&
          'cursor-not-allowed border-[var(--border)] bg-[var(--sunken)] text-[var(--text-subtle)]',
        className,
      )}
      layout={shouldReduceMotion ? false : 'position'}
      style={{
        boxShadow:
          !isFocused && (state === 'error' || state === 'done')
            ? `0 0 0 1px ${accentColor}`
            : undefined,
      }}
      transition={shouldReduceMotion ? { duration: 0 } : SPRING_DEFAULT}
    >
      <AnimatePresence initial={false}>
        {attachments.length > 0 && (
          <motion.div
            animate={{ gridTemplateRows: '1fr', opacity: 1 }}
            className="grid overflow-hidden"
            exit={
              shouldReduceMotion
                ? { opacity: 0, transition: { duration: 0 } }
                : { gridTemplateRows: '0fr', opacity: 0 }
            }
            initial={
              shouldReduceMotion
                ? { gridTemplateRows: '1fr', opacity: 1 }
                : { gridTemplateRows: '0fr', opacity: 0 }
            }
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : {
                    gridTemplateRows: { duration: 0.25, ease: EASE_OUT },
                    opacity: { duration: 0.18, ease: EASE_OUT },
                  }
            }
          >
            <div className="min-h-0 overflow-hidden">
              <ul className="flex list-none flex-wrap gap-1.5 px-3 pt-3">
                {attachments.map((attachment, index) => (
                  <motion.li
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    className={cx(
                      'inline-flex max-w-full items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--sunken)] px-2.5 py-1 text-xs font-semibold text-[var(--text-primary)]',
                      onRemoveAttachment && 'pr-1',
                    )}
                    exit={
                      shouldReduceMotion
                        ? { opacity: 0, transition: { duration: 0 } }
                        : { opacity: 0, scale: 0.9 }
                    }
                    initial={
                      shouldReduceMotion
                        ? { opacity: 1, scale: 1, y: 0 }
                        : { opacity: 0, scale: 0.9, y: 4 }
                    }
                    key={attachment.id}
                    layout={!shouldReduceMotion}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : {
                            ...SPRING_DEFAULT,
                            delay: index * ATTACHMENT_STAGGER,
                          }
                    }
                  >
                    <span className="max-w-40 min-w-0 truncate">
                      {attachment.name}
                    </span>
                    {attachment.size !== undefined && (
                      <span className="font-normal text-[var(--text-secondary)]">
                        {formatSize(attachment.size)}
                      </span>
                    )}
                    {onRemoveAttachment ? (
                      <button
                        aria-label={`Remove ${attachment.name}`}
                        className="grid size-5 cursor-pointer place-items-center rounded-full text-[var(--text-secondary)] outline-none hover:bg-[var(--elevated)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
                        disabled={disabled}
                        onClick={() => onRemoveAttachment(attachment.id)}
                        type="button"
                      >
                        <X aria-hidden="true" size={12} />
                      </button>
                    ) : null}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <textarea
        aria-describedby={counterVisible ? counterId : undefined}
        aria-invalid={overLimit || undefined}
        aria-label={ariaLabel}
        className="max-h-64 w-full resize-none rounded-xl bg-transparent px-3 pt-2.5 pb-2 text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-subtle)] disabled:cursor-not-allowed"
        disabled={disabled}
        onBlur={() => setIsFocused(false)}
        onChange={handleChange}
        onFocus={() => setIsFocused(true)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        ref={textareaRef}
        rows={MIN_ROWS}
        value={draft}
      />

      <div className="flex items-center justify-between gap-2 px-2 pb-2">
        <div className="flex min-w-0 items-center gap-1">
          {onAttach ? (
            <button
              aria-label="Attach a file"
              className="grid size-8 cursor-pointer place-items-center rounded-md text-[var(--text-secondary)] outline-none transition-colors hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
              disabled={disabled}
              onClick={onAttach}
              type="button"
            >
              <Paperclip aria-hidden="true" size={16} />
            </button>
          ) : null}
          {children ? <div className="contents">{children}</div> : null}
        </div>

        <div className="flex items-center gap-2">
          <AnimatePresence initial={false}>
            {counterVisible ? (
              <motion.span
                animate={{ opacity: 1, y: 0 }}
                className={cx(
                  'text-xs tabular-nums',
                  overLimit
                    ? 'font-semibold text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)]',
                )}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0, transition: { duration: 0 } }
                    : { opacity: 0, y: 4 }
                }
                initial={
                  shouldReduceMotion
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 4 }
                }
                id={counterId}
                transition={
                  shouldReduceMotion ? { duration: 0 } : SPRING_SNAPPY
                }
              >
                <span aria-hidden="true">
                  {draft.length}/{maxLength}
                </span>
                <span className="sr-only">
                  {draft.length} of {maxLength} characters
                  {overLimit ? ', over limit' : ''}
                </span>
              </motion.span>
            ) : null}
          </AnimatePresence>

          <AIPromptSubmit
            disabled={disabled || !(canSubmit || isStreaming)}
            isStreaming={isStreaming}
            onClick={submit}
            shouldReduceMotion={Boolean(shouldReduceMotion)}
            speed={stateMotion.speed}
          />
        </div>
      </div>
    </motion.div>
  );
}
