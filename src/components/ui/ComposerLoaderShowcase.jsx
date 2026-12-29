import React, { useState } from 'react';
import { ArrowUp, Square } from 'lucide-react';
import ComposerLoader from './ComposerLoader';

export default function ComposerLoaderShowcase() {
  const [active, setActive] = useState(true);
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setActive((prev) => !prev);
  };

  return (
    <div className="flex w-full max-w-[460px] flex-col items-center gap-4 px-4">
      <ComposerLoader active={active} className="w-full">
        <form onSubmit={handleSubmit} className="flex items-center gap-2 px-4 py-2.5">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Ask Flawik about Mochi’s nap schedule…"
            className="min-w-0 flex-1 bg-transparent text-[14px] text-[var(--text-primary)] outline-none placeholder:text-[var(--text-subtle)]"
          />
          <button
            type="submit"
            aria-label={active ? 'Stop thinking' : 'Send prompt'}
            className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] transition-opacity hover:opacity-90"
          >
            {active ? <Square className="h-3.5 w-3.5 fill-current" /> : <ArrowUp className="h-4 w-4" />}
          </button>
        </form>
      </ComposerLoader>
      <p className="text-[12px] text-[var(--text-subtle)]">
        {active ? 'Orbiting beam active — click stop to rest' : 'Idle — click send to start the rim beam'}
      </p>
    </div>
  );
}
