import { motion, useReducedMotion } from 'framer-motion';
import { Fragment, useEffect, useRef } from 'react';

const EASE_OUT = [0.23, 1, 0.32, 1];
const EASE_LINEAR = [0, 0, 1, 1];
const WORD_TRANSITION = { duration: 0.22, ease: EASE_OUT };
const WORD_BLUR_PX = 4;
const CITATION_MARKER = /^\[(\d+)\]$/;
const TOKEN_SPLIT = /(\s+|\[\d+\])/;
const HAS_WORD_CHARACTER = /[\p{L}\p{N}]/u;
const WHITESPACE_ONLY = /^\s+$/;

const cx = (...args) => args.filter(Boolean).join(' ');

const tokenize = (text, citations) =>
  text
    .split(TOKEN_SPLIT)
    .filter((value) => value !== '')
    .map((value) => {
      const match = value.match(CITATION_MARKER);
      if (!match) return { value };
      const index = Number(match[1]);
      const citation = citations.find((entry) => entry.index === index);
      return citation ? { citation, value } : { value };
    });

const AIResponseCaret = ({ shouldReduceMotion }) => (
  <motion.span
    animate={shouldReduceMotion ? { opacity: 1 } : { opacity: [1, 0.15, 1] }}
    aria-hidden="true"
    className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.15em] rounded-full bg-current align-baseline"
    transition={
      shouldReduceMotion
        ? { duration: 0 }
        : { duration: 1, ease: EASE_LINEAR, repeat: Number.POSITIVE_INFINITY }
    }
  />
);

const AIResponseCitationPill = ({ citation, isNew, shouldReduceMotion }) => {
  const shared = {
    animate: { opacity: 1, scale: 1 },
    className:
      'mr-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--sunken)] px-1 align-super text-[10px] font-semibold text-[var(--text-primary)] no-underline',
    initial:
      isNew && !shouldReduceMotion ? { opacity: 0, scale: 0.6 } : false,
    title: citation.title,
    transition: shouldReduceMotion
      ? { duration: 0 }
      : { bounce: 0.1, duration: 0.25, type: 'spring' },
  };

  if (!citation.url) {
    return <motion.span {...shared}>{citation.index}</motion.span>;
  }

  return (
    <motion.a
      {...shared}
      aria-label={`${citation.index}: ${citation.title}`}
      className={cx(
        shared.className,
        'outline-none transition-colors hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]',
      )}
      href={citation.url}
      rel="noopener noreferrer"
      target="_blank"
    >
      {citation.index}
    </motion.a>
  );
};

/**
 * SmoothAiResponse — streaming assistant text that animates newly arrived words and inline citations.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothAiResponse({
  citations = [],
  className,
  isStreaming = false,
  text = '',
}) {
  const shouldReduceMotion = useReducedMotion();
  const tokens = tokenize(text, citations);
  const paintedRef = useRef(0);
  const firstNewIndex = paintedRef.current;

  useEffect(() => {
    paintedRef.current = tokens.length;
  }, [tokens.length]);

  return (
    <p
      className={cx(
        'text-pretty text-sm leading-relaxed text-[var(--text-primary)]',
        className,
      )}
    >
      {tokens.map((token, index) => {
        const isNew = index >= firstNewIndex;
        const key = index;

        if (
          WHITESPACE_ONLY.test(token.value) ||
          !(token.citation || HAS_WORD_CHARACTER.test(token.value))
        ) {
          return <Fragment key={key}>{token.value}</Fragment>;
        }

        if (token.citation) {
          return (
            <AIResponseCitationPill
              citation={token.citation}
              isNew={isNew}
              key={key}
              shouldReduceMotion={Boolean(shouldReduceMotion)}
            />
          );
        }

        return (
          <motion.span
            animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
            className="inline-block"
            initial={
              isNew && !shouldReduceMotion
                ? { filter: `blur(${WORD_BLUR_PX}px)`, opacity: 0, y: 2 }
                : false
            }
            key={key}
            transition={shouldReduceMotion ? { duration: 0 } : WORD_TRANSITION}
          >
            {token.value}
          </motion.span>
        );
      })}
      {isStreaming ? (
        <AIResponseCaret shouldReduceMotion={shouldReduceMotion} />
      ) : null}
    </p>
  );
}
