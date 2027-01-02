import { useState } from 'react';
import SmoothAiConversation from './SmoothAiConversation';

const INITIAL_LINES = [
  'User: Where does Moon Cat sleep?',
  'Assistant: Usually on top of the warm keyboard.',
  'User: And when the library builds?',
  'Assistant: Right beside the monitor, watching the cursor.',
  'User: Any favourite component?',
  'Assistant: The detent picker — it clicks like a purr.',
];

export default function SmoothAiConversationShowcase() {
  const [lines, setLines] = useState(INITIAL_LINES);

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6">
      <SmoothAiConversation
        className="h-44 max-w-md rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3"
        contentKey={lines.length}
      >
        <div className="space-y-2">
          {lines.map((line, i) => (
            <div
              className="rounded-lg bg-[var(--sunken)] px-3 py-2 text-xs text-[var(--text-primary)]"
              key={i}
            >
              {line}
            </div>
          ))}
        </div>
      </SmoothAiConversation>
      <button
        className="cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
        onClick={() =>
          setLines((prev) => [
            ...prev,
            `Assistant: Entry #${prev.length + 1} appended to thread.`,
          ])
        }
        type="button"
      >
        Append message
      </button>
    </div>
  );
}
