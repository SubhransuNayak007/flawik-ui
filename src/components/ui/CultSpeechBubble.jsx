import React, { useState } from 'react';
import { Send } from 'lucide-react';

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * CultSpeechBubble — interactive reply bubbles with quick response chips
 * appending live messages.
 * Inspired by nolly-studio/cult-ui (MIT).
 */
export default function CultSpeechBubble({ className = '' }) {
  const [msgs, setMsgs] = useState([
    { from: 'bot', text: 'East sill is free right now.' },
    { from: 'me', text: 'Saving it for Miso!' },
  ]);

  const reply = (text) => setMsgs((prev) => [...prev.slice(-3), { from: 'me', text }]);

  return (
    <div className={`w-full max-w-[360px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${className}`}>
      <div className="space-y-2 pb-3">
        {msgs.map((m, i) => (
          <div key={i} className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}>
            <span
              className={`max-w-[82%] rounded-2xl px-3.5 py-2 text-[12px] leading-snug ${
                m.from === 'me'
                  ? 'rounded-br-sm bg-[var(--component-accent-fill)] font-semibold text-white'
                  : 'rounded-bl-sm bg-[var(--sunken)] text-[var(--text-primary)]'
              }`}
            >
              {m.text}
            </span>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-3">
        {['On my way', 'Bring blanket', 'Sounds quiet'].map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => reply(t)}
            className={`inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--elevated)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-primary)] hover:border-[var(--component-accent)] ${FOCUS}`}
          >
            <Send className="h-2.5 w-2.5 text-[var(--component-accent)]" />
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}
