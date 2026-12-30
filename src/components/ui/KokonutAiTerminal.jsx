import React, { useState } from 'react';
import { CornerDownLeft, Terminal } from 'lucide-react';

const COMMANDS = {
  help: 'Commands: help, stats, cats, tokens, clear',
  stats: 'Catalog: 518 React UI | 3,144 HTML/CSS | 55,417 icons | 409 styles',
  cats: 'Resident cats: Miso (east sill), Clover (paper box), Juniper (library)',
  tokens: 'Accent: #007AFF light, #4DA3FF dark, #0071EB fill. Greys: R=G=B only.',
};

const QUICK = ['stats', 'cats', 'tokens', 'help'];
const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DA3FF] focus-visible:ring-offset-1 focus-visible:ring-offset-[#0A0A0A]';

/**
 * KokonutAiTerminal — interactive monochrome CLI console running built-in
 * Flawik commands with history navigation, quick pills, and crisp output rows.
 * Inspired by kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiTerminal({ className = '' }) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([]);
  const [histIdx, setHistIdx] = useState(-1);
  const [lines, setLines] = useState([
    { type: 'sys', text: 'Flawik shell ready. Type help or pick a command below.' },
    { type: 'cmd', text: 'stats' },
    { type: 'out', text: COMMANDS.stats },
  ]);

  const execute = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    setHistory((h) => [cmd, ...h.slice(0, 14)]);
    setHistIdx(-1);
    if (cmd === 'clear') {
      setLines([{ type: 'sys', text: 'Cleared. Type help for commands.' }]);
      return;
    }
    const output = COMMANDS[cmd] || `Unknown command "${cmd}". Try: help, stats, cats, tokens, clear`;
    setLines((prev) => [...prev.slice(-10), { type: 'cmd', text: cmd }, { type: 'out', text: output }]);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    execute(input);
    setInput('');
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowUp' && history.length > 0) {
      e.preventDefault();
      const next = Math.min(history.length - 1, histIdx + 1);
      setHistIdx(next);
      setInput(history[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (histIdx <= 0) {
        setHistIdx(-1);
        setInput('');
      } else {
        const next = histIdx - 1;
        setHistIdx(next);
        setInput(history[next]);
      }
    }
  };

  return (
    <div className={`w-full max-w-[460px] overflow-hidden rounded-3xl border border-[#262626] bg-[#0A0A0A] text-[#FAFAFA] shadow-2xl ${className}`}>
      <div className="flex items-center justify-between border-b border-[#262626] px-4 py-3">
        <div className="flex items-center gap-2">
          <Terminal className="h-3.5 w-3.5 text-[#4DA3FF]" />
          <span className="font-mono text-[12px] font-semibold">flawik-shell</span>
        </div>
        <div className="flex gap-1">
          {QUICK.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => execute(q)}
              className={`rounded-md bg-[#171717] px-2 py-0.5 font-mono text-[10px] text-[#A3A3A3] transition-colors hover:text-[#4DA3FF] ${FOCUS}`}
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      <div className="h-[168px] space-y-1.5 overflow-y-auto px-4 py-3 font-mono text-[12px] leading-relaxed" aria-live="polite">
        {lines.map((line, i) => (
          <div key={i}>
            {line.type === 'cmd' ? (
              <p className="text-[#4DA3FF]">$ {line.text}</p>
            ) : line.type === 'sys' ? (
              <p className="text-[#737373]">{line.text}</p>
            ) : (
              <p className="text-[#E5E5E5]">{line.text}</p>
            )}
          </div>
        ))}
      </div>

      <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-[#262626] bg-[#171717] px-3 py-2.5">
        <span className="font-mono text-[12px] font-semibold text-[#4DA3FF]">$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Type a command (try cats or tokens)..."
          aria-label="Terminal command input"
          className={`min-w-0 flex-1 bg-transparent font-mono text-[12px] text-white placeholder:text-[#737373] ${FOCUS}`}
        />
        <button
          type="submit"
          aria-label="Run command"
          className={`flex h-7 w-7 items-center justify-center rounded-lg bg-[#0071EB] text-white ${FOCUS}`}
        >
          <CornerDownLeft className="h-3.5 w-3.5" />
        </button>
      </form>
    </div>
  );
}
