import React, { useState } from 'react';
import { ArrowUp, ThumbsDown, ThumbsUp } from 'lucide-react';

const INITIAL_MESSAGES = [
  { id: '1', role: 'user', text: 'Where is the sunniest bench for reading?' },
  { id: '2', role: 'assistant', text: 'East Window Bench 4B gets direct morning light until 11:30. Two tabby residents usually nap there.' },
];

/**
 * KokonutAiChat — compact conversational thread with message feedback and reply composer.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiChat({
  messages: initial = INITIAL_MESSAGES,
  placeholder = 'Ask the library assistant...',
  className = '',
}) {
  const [messages, setMessages] = useState(initial);
  const [input, setInput] = useState('');
  const [votes, setVotes] = useState({});

  const send = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const userMsg = { id: String(Date.now()), role: 'user', text: input.trim() };
    const replyMsg = {
      id: String(Date.now() + 1),
      role: 'assistant',
      text: 'Checked Wing B shelves: 3 quiet folios are available near the sunlit conservatory.',
    };
    setMessages((prev) => [...prev, userMsg, replyMsg]);
    setInput('');
  };

  return (
    <div className={`flex h-[270px] w-full max-w-[360px] flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] ${className}`}>
      <div className="flex-1 space-y-2.5 overflow-y-auto p-3.5">
        {messages.map((m) => (
          <div key={m.id} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
            <div
              className={`max-w-[85%] rounded-2xl px-3 py-2 text-[12px] leading-relaxed ${
                m.role === 'user'
                  ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                  : 'border border-[var(--border)] bg-[var(--sunken)] text-[var(--text-primary)]'
              }`}
            >
              {m.text}
            </div>
            {m.role === 'assistant' && (
              <div className="mt-1 flex items-center gap-1">
                <button
                  type="button"
                  aria-label="Helpful"
                  onClick={() => setVotes((v) => ({ ...v, [m.id]: 'up' }))}
                  className={`cursor-pointer rounded p-1 ${
                    votes[m.id] === 'up' ? 'text-[var(--component-accent,#007aff)]' : 'text-[var(--text-subtle)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <ThumbsUp className="h-3 w-3" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Not helpful"
                  onClick={() => setVotes((v) => ({ ...v, [m.id]: 'down' }))}
                  className={`cursor-pointer rounded p-1 ${
                    votes[m.id] === 'down' ? 'text-[var(--text-primary)]' : 'text-[var(--text-subtle)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <ThumbsDown className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      <form onSubmit={send} className="flex items-center gap-2 border-t border-[var(--border)] p-2.5">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={placeholder}
          aria-label="Chat message"
          className="min-w-0 flex-1 bg-transparent px-1.5 text-[12px] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus:outline-none"
        />
        <button
          type="submit"
          disabled={!input.trim()}
          aria-label="Send message"
          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-[var(--component-accent-fill,#0071eb)] text-white disabled:opacity-40"
        >
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}
