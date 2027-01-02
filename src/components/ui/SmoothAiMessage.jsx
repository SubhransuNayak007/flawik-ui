import { Check, Copy, RotateCcw, ThumbsDown, ThumbsUp } from 'lucide-react';
import { useEffect, useState } from 'react';

const COPIED_RESET_MS = 1600;
const ACTION_STAGGER_MS = 30;

const cx = (...args) => args.filter(Boolean).join(' ');

const ACTION_STYLES = `
.ai-message-action {
  transition:
    opacity 200ms cubic-bezier(.23, 1, .32, 1),
    transform 200ms cubic-bezier(.23, 1, .32, 1),
    background-color 150ms ease,
    color 150ms ease;
}
.ai-message-action-agent { --ai-message-slide: -6px; }
.ai-message-action-user { --ai-message-slide: 6px; }
@media (hover: hover) and (pointer: fine) {
  .ai-message-root:not(:hover):not(:focus-within) .ai-message-action {
    opacity: 0;
    transform: translateX(var(--ai-message-slide)) scale(0.95);
  }
}
.ai-message-pop { animation: ai-message-pop 250ms cubic-bezier(.23, 1, .32, 1); }
@keyframes ai-message-pop {
  0% { transform: scale(1); }
  45% { transform: scale(1.25); }
  100% { transform: scale(1); }
}
@media (prefers-reduced-motion: reduce) {
  .ai-message-action { transition-duration: 0ms; transition-delay: 0ms !important; transform: none; }
  .ai-message-root:not(:hover):not(:focus-within) .ai-message-action { transform: none; }
  .ai-message-pop { animation: none; }
}
`;

/**
 * SmoothAiMessage — chat message bubble with hover/focus-revealed action row.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothAiMessage({
  avatar,
  bubble = true,
  children,
  className,
  copyText,
  onRetry,
  onVote,
  from = 'assistant',
  timestamp,
}) {
  const [hasCopied, setHasCopied] = useState(false);
  const [vote, setVote] = useState(null);
  const isUser = from === 'user';

  useEffect(() => {
    if (!hasCopied) return;
    const timeout = setTimeout(() => setHasCopied(false), COPIED_RESET_MS);
    return () => clearTimeout(timeout);
  }, [hasCopied]);

  const copy = async () => {
    if (!copyText) return;
    try {
      await navigator.clipboard.writeText(copyText);
      setHasCopied(true);
    } catch {
      // Ignore clipboard permission errors.
    }
  };

  const actions = [
    copyText
      ? {
          active: hasCopied,
          icon: hasCopied ? Check : Copy,
          key: 'copy',
          label: hasCopied ? 'Copied' : 'Copy',
          onClick: copy,
        }
      : null,
    onRetry
      ? {
          active: false,
          icon: RotateCcw,
          key: 'retry',
          label: 'Retry',
          onClick: onRetry,
        }
      : null,
    onVote && !isUser
      ? {
          active: vote === 'up',
          icon: ThumbsUp,
          key: 'up',
          label: 'Good response',
          onClick: () => {
            setVote('up');
            onVote('up');
          },
        }
      : null,
    onVote && !isUser
      ? {
          active: vote === 'down',
          icon: ThumbsDown,
          key: 'down',
          label: 'Bad response',
          onClick: () => {
            setVote('down');
            onVote('down');
          },
        }
      : null,
  ].filter(Boolean);

  return (
    <div
      className={cx(
        'ai-message-root flex w-full gap-2.5',
        isUser ? 'flex-row-reverse' : 'flex-row',
        className,
      )}
    >
      <style dangerouslySetInnerHTML={{ __html: ACTION_STYLES }} />

      {avatar ? <div className="mt-0.5 shrink-0">{avatar}</div> : null}

      <div className={cx('flex min-w-0 flex-col gap-1', isUser && 'items-end')}>
        <div
          className={cx(
            'w-fit max-w-prose text-sm leading-relaxed',
            bubble && 'rounded-2xl px-3.5 py-2.5',
            bubble &&
              isUser &&
              'rounded-br-md bg-[var(--text-primary)] text-[var(--text-inverse)]',
            bubble &&
              !isUser &&
              'rounded-bl-md border border-[var(--border)] bg-[var(--sunken)] text-[var(--text-primary)]',
            !bubble && 'text-[var(--text-primary)]',
          )}
        >
          {children}
        </div>

        <div
          className={cx(
            'flex items-center gap-1 px-1',
            isUser ? 'flex-row-reverse' : 'flex-row',
          )}
        >
          {timestamp ? (
            <span className="text-xs text-[var(--text-subtle)] tabular-nums">
              {timestamp}
            </span>
          ) : null}

          {actions.map((action, index) => {
            const Icon = action.icon;
            return (
              <button
                aria-label={action.label}
                aria-pressed={action.active}
                className={cx(
                  'ai-message-action grid size-7 cursor-pointer place-items-center rounded-md outline-none hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]',
                  isUser ? 'ai-message-action-user' : 'ai-message-action-agent',
                  action.active
                    ? 'text-[var(--component-accent)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
                )}
                key={action.key}
                onClick={action.onClick}
                style={{ transitionDelay: `${index * ACTION_STAGGER_MS}ms` }}
                type="button"
              >
                <Icon
                  aria-hidden="true"
                  className={
                    action.key === 'copy' && hasCopied
                      ? 'ai-message-pop'
                      : undefined
                  }
                  key={action.key === 'copy' && hasCopied ? 'copied' : 'idle'}
                  size={14}
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
