import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send } from 'lucide-react';
import PhoneFrame from './PhoneFrame';

const INITIAL_MESSAGES = [
  { id: 1, from: 'them', text: 'Did you test the new Liquid Glass detent?' },
  { id: 2, from: 'me', text: 'Yes — snaps smoothly at 48% and 82%.' },
  { id: 3, from: 'them', text: 'Nice. The cat library tokens look crisp.' },
];

/**
 * Interactive mobile chat thread twin.
 * Models `exyte/chat` (SwiftUI) and modern RN/Compose message feeds.
 */
export default function ChatThreadTwin({ platform = 'ios', dark = false }) {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [draft, setDraft] = useState('');
  const isIos = platform === 'ios';

  const send = (e) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setMessages((prev) => [...prev, { id: Date.now(), from: 'me', text }]);
    setDraft('');
  };

  return (
    <PhoneFrame platform={platform} dark={dark} title="Milo">
      <div className="flex h-full flex-col">
        <div className="flex flex-1 flex-col justify-end gap-2 overflow-y-auto px-3 pb-2">
          <AnimatePresence initial={false}>
            {messages.slice(-5).map((m) => {
              const mine = m.from === 'me';
              return (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                  className={`max-w-[82%] px-3 py-2 text-[12px] leading-snug ${
                    mine
                      ? `self-end text-[#FFFFFF] ${isIos ? 'rounded-[18px] rounded-br-[6px]' : 'rounded-2xl rounded-br-sm'}`
                      : `self-start border border-[var(--m-border)] bg-[var(--m-surface)] text-[var(--m-text)] ${isIos ? 'rounded-[18px] rounded-bl-[6px]' : 'rounded-2xl rounded-bl-sm'}`
                  }`}
                  style={mine ? { backgroundColor: 'var(--m-accent-fill)' } : undefined}
                >
                  {m.text}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        <form
          onSubmit={send}
          className="flex shrink-0 items-center gap-2 border-t border-[var(--m-border)] px-3 py-2"
        >
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Write a note…"
            aria-label="Message text"
            className="min-w-0 flex-1 rounded-full border border-[var(--m-border)] bg-[var(--m-surface)] px-3 py-1.5 text-[12px] focus-visible:outline-2 focus-visible:outline-[var(--m-accent)]"
          />
          <button
            type="submit"
            aria-label="Send message"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#FFFFFF] active:scale-95 transition-transform focus-visible:outline-2 focus-visible:outline-[var(--m-accent)]"
            style={{ backgroundColor: 'var(--m-accent-fill)' }}
          >
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </form>
      </div>
    </PhoneFrame>
  );
}
