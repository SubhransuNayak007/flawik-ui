import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, RotateCcw, Send, Square, Wrench } from 'lucide-react';

const PROMPTS = [
  {
    q: 'Check sunlit window spots',
    tool: 'search_catalog("sunbeam")',
    reasoning: 'Checked room orientation, morning shelf glare, and cushion warmth values before ranking three quiet spots.',
    answer: 'East windowsill stays warm until 11:40, followed by the reading bench beside the tall bookshelf.',
  },
  {
    q: 'Summarize nap schedule tokens',
    tool: 'inspect_tokens("spacing")',
    reasoning: 'Read semantic surface tokens, checked contrast ratio on neutral-50 and neutral-950, and confirmed blue focus rings.',
    answer: 'All surfaces map to pure grey steps with one blue accent reserved for active states and focus outlines.',
  },
  {
    q: 'Draft cat library greeting',
    tool: 'compose_copy("intro")',
    reasoning: 'Kept sentence length compact, skipped filler labels, and stayed grounded in calm library tone.',
    answer: 'Pick a quiet corner, explore live interactive shelves, and copy any specimen straight into your app.',
  },
];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * AiStreamingChatLab — simulated streaming AI assistant workspace with model
 * picker, prompt chips, tool-call chip, expandable reasoning trace, Stop, and Regenerate.
 */
export default function AiStreamingChatLab({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [model, setModel] = useState('Flawik Pro');
  const [activePrompt, setActivePrompt] = useState(PROMPTS[0]);
  const [input, setInput] = useState('');
  const [shownWords, setShownWords] = useState(() => PROMPTS[0].answer.split(' ').length);
  const [streaming, setStreaming] = useState(false);
  const [traceOpen, setTraceOpen] = useState(false);
  const timerRef = useRef(null);

  const words = activePrompt.answer.split(' ');
  const isDone = !streaming && shownWords >= words.length;

  const stopStream = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setStreaming(false);
  };

  const runPrompt = (promptObj) => {
    stopStream();
    setActivePrompt(promptObj);
    const total = promptObj.answer.split(' ').length;
    if (reduceMotion) {
      setShownWords(total);
      setStreaming(false);
      return;
    }
    setShownWords(1);
    setStreaming(true);
    timerRef.current = setInterval(() => {
      setShownWords((prev) => {
        if (prev + 1 >= total) {
          clearInterval(timerRef.current);
          timerRef.current = null;
          setStreaming(false);
          return total;
        }
        return prev + 1;
      });
    }, 85);
  };

  useEffect(() => () => stopStream(), []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    runPrompt({
      q: trimmed,
      tool: 'search_catalog("custom")',
      reasoning: 'Matched your query against the monochrome catalog tokens and drafted a direct single-sentence reply.',
      answer: `For "${trimmed}", start from neutral surfaces, add crisp Semibold hierarchy, and reserve blue for the active control.`,
    });
    setInput('');
  };

  return (
    <div className={`w-full max-w-[460px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${className}`}>
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
        <div>
          <p className="text-[14px] font-semibold text-[var(--text-primary)]">AI Streaming Lab</p>
          <p className="text-[11px] text-[var(--text-secondary)]">Live token stream and tool trace</p>
        </div>
        <div className="flex rounded-xl bg-[var(--sunken)] p-0.5">
          {['Flawik Mini', 'Flawik Pro'].map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={model === m}
              onClick={() => setModel(m)}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                model === m ? 'bg-[var(--surface)] text-[var(--component-accent)] shadow-xs' : 'text-[var(--text-secondary)]'
              } ${FOCUS}`}
            >
              {m.replace('Flawik ', '')}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {PROMPTS.map((p) => (
          <button
            key={p.q}
            type="button"
            onClick={() => runPrompt(p)}
            className={`rounded-full border border-[var(--border)] bg-[var(--sunken)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--component-accent)] hover:text-[var(--text-primary)] ${FOCUS}`}
          >
            {p.q}
          </button>
        ))}
      </div>

      <div className="mt-3.5 space-y-2.5 rounded-2xl border border-[var(--border)] bg-[var(--elevated)] p-3.5">
        <div className="flex justify-end">
          <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-[var(--accent)] px-3 py-2 text-[12px] font-semibold text-[var(--accent-contrast)]">
            {activePrompt.q}
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]">
              <Wrench className="h-3 w-3 text-[var(--component-accent)]" />
              {activePrompt.tool}
            </span>
            <button
              type="button"
              aria-expanded={traceOpen}
              onClick={() => setTraceOpen((o) => !o)}
              className={`inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] ${FOCUS}`}
            >
              Reasoning trace
              <ChevronDown className={`h-3 w-3 transition-transform ${traceOpen ? 'rotate-180' : ''}`} />
            </button>
          </div>

          <AnimatePresence initial={false}>
            {traceOpen && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: reduceMotion ? 0 : 0.16 }}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[11px] leading-relaxed text-[var(--text-secondary)]"
              >
                {activePrompt.reasoning}
              </motion.div>
            )}
          </AnimatePresence>

          <p className="min-h-[42px] text-[13px] leading-relaxed text-[var(--text-primary)]">
            {words.slice(0, shownWords).join(' ')}
            {streaming && (
              <span className="ml-1 inline-block h-3.5 w-1.5 align-middle bg-[var(--component-accent)]" aria-hidden="true" />
            )}
          </p>

          <div className="flex items-center justify-between pt-1">
            <span className="font-mono text-[10px] tabular-nums text-[var(--text-subtle)]">
              {model}, {shownWords} tokens{streaming ? ', streaming' : isDone ? ', done' : ', stopped'}
            </span>
            <div className="flex items-center gap-1.5">
              {streaming ? (
                <button
                  type="button"
                  onClick={stopStream}
                  className={`flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2 py-1 text-[11px] font-semibold text-[var(--text-primary)] ${FOCUS}`}
                >
                  <Square className="h-3 w-3 fill-current" />
                  Stop
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => runPrompt(activePrompt)}
                  className={`flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2 py-1 text-[11px] font-semibold text-[var(--text-primary)] hover:text-[var(--component-accent)] ${FOCUS}`}
                >
                  <RotateCcw className="h-3 w-3" />
                  Regenerate
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-3 flex items-center gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about tokens or cats..."
          aria-label="Prompt input"
          className={`min-w-0 flex-1 rounded-xl border border-[var(--border)] bg-[var(--sunken)] px-3 py-2 text-[12px] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] ${FOCUS}`}
        />
        <button
          type="submit"
          aria-label="Send prompt"
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--component-accent-fill)] text-white transition-transform active:scale-95 ${FOCUS}`}
        >
          <Send className="h-3.5 w-3.5" />
        </button>
      </form>
    </div>
  );
}
