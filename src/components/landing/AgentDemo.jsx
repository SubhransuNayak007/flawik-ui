import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  Check,
  Code2,
  Copy,
  Layers,
  Palette,
  Smartphone,
  Sparkles,
  Terminal,
  Wand2,
  Zap,
} from 'lucide-react';

const STACK_TILES = [
  { name: 'React 19', Icon: Layers },
  { name: 'Next.js', Icon: Zap },
  { name: 'Vite', Icon: Sparkles },
  { name: 'Tailwind v4', Icon: Palette },
  { name: 'TypeScript', Icon: Code2 },
  { name: 'SwiftUI', Icon: Smartphone },
  { name: 'Flutter', Icon: Wand2 },
  { name: 'CLI & AI', Icon: Terminal },
];

const AGENT_DEMOS = [
  {
    id: 'segmented',
    label: 'Segmented control',
    prompt: 'Add a spring-animated segmented control to switch workspace views.',
    cmd: 'npx flawik add segmented-control',
    output: [
      '✓ Downloaded SegmentedControl.tsx',
      '✓ Ready at src/components/ui/SegmentedControl.tsx',
    ],
    file: 'SegmentedControl.tsx',
    note: 'Copied straight into your repo with a GPU-accelerated sliding thumb and keyboard arrow navigation.',
    code: [
      { kind: 'kw', text: 'import ' },
      { kind: 'plain', text: 'SegmentedControl ' },
      { kind: 'kw', text: 'from ' },
      { kind: 'str', text: '"@/components/ui/SegmentedControl"' },
      { kind: 'plain', text: '\n\n' },
      { kind: 'kw', text: 'export function ' },
      { kind: 'fn', text: 'ViewToggle' },
      { kind: 'plain', text: '() {\n  ' },
      { kind: 'kw', text: 'return ' },
      { kind: 'plain', text: '<SegmentedControl ' },
      { kind: 'pk', text: 'options' },
      { kind: 'plain', text: '={[\n    { ' },
      { kind: 'pk', text: 'id' },
      { kind: 'plain', text: ': ' },
      { kind: 'str', text: '"elements"' },
      { kind: 'plain', text: ', ' },
      { kind: 'pk', text: 'label' },
      { kind: 'plain', text: ': ' },
      { kind: 'str', text: '"Elements"' },
      { kind: 'plain', text: ' },\n    { ' },
      { kind: 'pk', text: 'id' },
      { kind: 'plain', text: ': ' },
      { kind: 'str', text: '"icons"' },
      { kind: 'plain', text: ', ' },
      { kind: 'pk', text: 'label' },
      { kind: 'plain', text: ': ' },
      { kind: 'str', text: '"Icons"' },
      { kind: 'plain', text: ' },\n  ]} />\n}' },
    ],
  },
  {
    id: 'beam',
    label: 'Border beam button',
    prompt: 'Add a monochrome pill CTA button with an orbiting blue beam rim.',
    cmd: 'npx flawik add border-beam-button',
    output: [
      '✓ Downloaded BorderBeamButton.jsx',
      '✓ Added spring hover & reduced-motion fallback',
    ],
    file: 'BorderBeamButton.jsx',
    note: 'Uses a pure CSS conic-gradient ring animated cleanly on the compositor thread.',
    code: [
      { kind: 'kw', text: 'import ' },
      { kind: 'plain', text: 'BorderBeamButton ' },
      { kind: 'kw', text: 'from ' },
      { kind: 'str', text: '"@/components/ui/BorderBeamButton"' },
      { kind: 'plain', text: '\n\n' },
      { kind: 'kw', text: 'export function ' },
      { kind: 'fn', text: 'HeroCTA' },
      { kind: 'plain', text: '() {\n  ' },
      { kind: 'kw', text: 'return ' },
      { kind: 'plain', text: '<BorderBeamButton>' },
      { kind: 'str', text: 'Explore Flawik' },
      { kind: 'plain', text: '</BorderBeamButton>\n}' },
    ],
  },
  {
    id: 'switch',
    label: '3D power switch',
    prompt: 'Give me the pure HTML & CSS 3D power toggle shard from Flawik.',
    cmd: 'curl -s https://flawik.ui/elements-data/u-toggles.json',
    output: [
      '✓ Fetched 223 pure HTML + CSS toggles (0 KB JS, MIT)',
      '✓ Accessible role="switch" markup verified',
    ],
    file: 'power-switch.html',
    note: 'Runs natively with :checked and smooth cubic-bezier transitions—no dependencies needed.',
    code: [
      { kind: 'plain', text: '<label ' },
      { kind: 'pk', text: 'class' },
      { kind: 'plain', text: '=' },
      { kind: 'str', text: '"switch"' },
      { kind: 'plain', text: '>\n  <input ' },
      { kind: 'pk', text: 'role' },
      { kind: 'plain', text: '=' },
      { kind: 'str', text: '"switch"' },
      { kind: 'plain', text: ' ' },
      { kind: 'pk', text: 'type' },
      { kind: 'plain', text: '=' },
      { kind: 'str', text: '"checkbox"' },
      { kind: 'plain', text: ' />\n  <span ' },
      { kind: 'pk', text: 'class' },
      { kind: 'plain', text: '=' },
      { kind: 'str', text: '"switch__bg"' },
      { kind: 'plain', text: ' />\n</label>' },
    ],
  },
  {
    id: 'icon',
    label: 'Icon manifest',
    prompt: 'Browse or fetch the Solar & animated icon shards directly.',
    cmd: 'curl -s https://flawik.ui/icons-data/manifest.json',
    output: [
      '✓ Loaded 55,417 icons across 24 sets & 48 styles',
      '✓ Ready to copy SVG, React, Vue, Svelte & SwiftUI',
    ],
    file: 'BellIcon.tsx',
    note: 'Pick from 55,417 icons across 24 open-source sets—React, Vue, Svelte, SwiftUI, Flutter & SVG.',
    code: [
      { kind: 'kw', text: 'import ' },
      { kind: 'plain', text: '{ Bell } ' },
      { kind: 'kw', text: 'from ' },
      { kind: 'str', text: '"lucide-react"' },
      { kind: 'plain', text: '\n\n' },
      { kind: 'kw', text: 'export function ' },
      { kind: 'fn', text: 'Notice' },
      { kind: 'plain', text: '() {\n  ' },
      { kind: 'kw', text: 'return ' },
      { kind: 'plain', text: '<Bell ' },
      { kind: 'pk', text: 'size' },
      { kind: 'plain', text: '={24} ' },
      { kind: 'pk', text: 'strokeWidth' },
      { kind: 'plain', text: '={1.5} />\n}' },
    ],
  },
];

function CopyButton({ text, label = 'Copy code' }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(0);

  useEffect(() => () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
  }, []);

  const onCopy = () => {
    navigator.clipboard?.writeText(text).then(() => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      setCopied(true);
      timerRef.current = window.setTimeout(() => setCopied(false), 1400);
    }).catch(() => {});
  };

  return (
    <button
      type="button"
      onClick={onCopy}
      aria-label={copied ? 'Copied' : label}
      title={copied ? 'Copied' : label}
      className="flw-copy-icon"
      data-copied={copied ? 'true' : 'false'}
    >
      <span className="flw-copy-swap">
        <Copy size={15} className="flw-copy-glyph flw-copy-glyph--a" aria-hidden="true" />
        <Check size={15} className="flw-copy-glyph flw-copy-glyph--b" aria-hidden="true" />
      </span>
    </button>
  );
}

/**
 * Interactive coding-agent chat demo inspired by icons.d2studio.dev.
 * Clicking any sample chip (or the arrow-up send button) types the prompt
 * inside the glowing composer, submits a user bubble, plays a brief thinking
 * state, types the terminal command with staggered output lines, then streams
 * the note and syntax-highlighted code file card.
 */
export default function AgentDemo() {
  const [activeIdx, setActiveIdx] = useState(0);
  // phase: 'settled' | 'typing-prompt' | 'thinking' | 'typing-cmd' | 'output' | 'streaming'
  const [phase, setPhase] = useState('settled');
  const [typedPrompt, setTypedPrompt] = useState('');
  const [typedCmd, setTypedCmd] = useState(AGENT_DEMOS[0].cmd);
  const [outCount, setOutCount] = useState(AGENT_DEMOS[0].output.length);
  const [showCode, setShowCode] = useState(true);
  const [visibleWords, setVisibleWords] = useState(999);
  const timersRef = useRef([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const schedule = useCallback((fn, delay) => {
    const id = window.setTimeout(fn, delay);
    timersRef.current.push(id);
  }, []);

  useEffect(() => () => clearTimers(), [clearTimers]);

  const runDemo = useCallback((idx) => {
    clearTimers();
    const demo = AGENT_DEMOS[idx] || AGENT_DEMOS[0];
    setActiveIdx(idx);

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (reduced) {
      setTypedPrompt('');
      setTypedCmd(demo.cmd);
      setOutCount(demo.output.length);
      setVisibleWords(999);
      setShowCode(true);
      setPhase('settled');
      return;
    }

    setTypedPrompt('');
    setTypedCmd('');
    setOutCount(0);
    setVisibleWords(0);
    setShowCode(false);
    setPhase('typing-prompt');

    const promptChars = demo.prompt.length;
    const pStep = Math.max(12, Math.min(20, Math.floor(620 / Math.max(1, promptChars))));
    for (let i = 1; i <= promptChars; i += 2) {
      schedule(() => setTypedPrompt(demo.prompt.slice(0, i)), i * pStep);
    }
    const afterPrompt = promptChars * pStep + 140;
    schedule(() => setTypedPrompt(demo.prompt), promptChars * pStep);

    schedule(() => {
      setTypedPrompt('');
      setPhase('thinking');
    }, afterPrompt);

    const startCmd = afterPrompt + 420;
    schedule(() => setPhase('typing-cmd'), startCmd);

    const cmdStep = Math.max(14, Math.min(24, Math.floor(480 / Math.max(1, demo.cmd.length))));
    for (let i = 1; i <= demo.cmd.length; i += 2) {
      schedule(() => setTypedCmd(demo.cmd.slice(0, i)), startCmd + i * cmdStep);
    }
    const afterCmd = startCmd + demo.cmd.length * cmdStep + 120;
    schedule(() => setTypedCmd(demo.cmd), startCmd + demo.cmd.length * cmdStep);

    schedule(() => {
      setPhase('output');
      demo.output.forEach((_, oi) => {
        schedule(() => setOutCount(oi + 1), oi * 140);
      });
    }, afterCmd);

    const startStream = afterCmd + demo.output.length * 150 + 140;
    const words = demo.note.split(' ');
    schedule(() => setPhase('streaming'), startStream);
    words.forEach((_, wi) => {
      schedule(() => setVisibleWords(wi + 1), startStream + wi * 38);
    });

    const showCodeAt = startStream + Math.min(words.length * 38, 420);
    schedule(() => setShowCode(true), showCodeAt);
    schedule(() => setPhase('settled'), Math.max(showCodeAt + 280, startStream + words.length * 38 + 120));
  }, [clearTimers, schedule]);

  const demo = AGENT_DEMOS[activeIdx] || AGENT_DEMOS[0];
  const noteWords = demo.note.split(' ');
  const isPromptTyping = phase === 'typing-prompt';
  const showUserBubble = phase !== 'typing-prompt';
  const showTerminal = phase === 'typing-cmd' || phase === 'output' || phase === 'streaming' || phase === 'settled';
  const showProse = phase === 'streaming' || phase === 'settled';

  const handleNext = () => {
    runDemo((activeIdx + 1) % AGENT_DEMOS.length);
  };

  return (
    <section aria-label="Works with your coding agent" className="flw-agent-section">
      <div className="flw-section-head">
        <h2 className="flw-h2">Works with your coding agent</h2>
        <p className="flw-section-sub">
          Ask for a component, switch, or icon. Your agent fetches the exact source, shows the file, and drops it straight in.
        </p>
      </div>

      {/* Glossy square icon strip with hover tooltips */}
      <ul aria-label="Supported tools and frameworks" className="flw-stack-tiles">
        {STACK_TILES.map(({ name, Icon }) => (
          <li key={name} className="flw-stack-tile" tabIndex={0} aria-label={name}>
            <Icon size={19} strokeWidth={1.75} aria-hidden="true" />
            <span className="flw-tile-tip" role="tooltip">{name}</span>
          </li>
        ))}
      </ul>

      {/* Interactive Simulated Agent Conversation */}
      <div className="flw-agent-column">
        <div className="flw-agent-thread" aria-live="polite">
          {/* Initial assistant greeting */}
          <div className="flw-bubble flw-bubble--agent">
            Hello Flawik!
          </div>

          {/* User prompt bubble */}
          {showUserBubble && (
            <div key={`user-${demo.id}`} className="flw-bubble flw-bubble--user">
              {demo.prompt}
            </div>
          )}

          {/* Brief Thinking indicator */}
          {phase === 'thinking' && (
            <div className="flw-thinking">
              <span className="flw-thinking-shimmer">Thinking</span>
              <span className="flw-thinking-dots" aria-hidden="true">
                <i /><i /><i />
              </span>
            </div>
          )}

          {/* Terminal card */}
          {showTerminal && (
            <div key={`term-${demo.id}`} className="flw-card flw-agent-term flw-chat-in">
              <div className="flw-term-head">
                <span className="flw-term-title">
                  <Terminal size={13} aria-hidden="true" />
                  Terminal
                </span>
                <CopyButton text={demo.cmd} label="Copy command" />
              </div>
              <div className="flw-etched-rule" />
              <pre className="flw-term-pre">
                <span className="flw-syn-mint">$ </span>
                <span>{typedCmd}</span>
                {phase === 'typing-cmd' && <span className="flw-term-cursor" aria-hidden="true" />}
              </pre>
              {outCount > 0 && (
                <div className="flw-term-out">
                  {demo.output.slice(0, outCount).map((line, i) => (
                    <div key={line} className="flw-term-out-line" style={{ animationDelay: `${i * 50}ms` }}>
                      {line}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Streaming explanatory note */}
          {showProse && (
            <p key={`note-${demo.id}`} className="flw-agent-note">
              {noteWords.map((word, wi) => (
                <React.Fragment key={`${demo.id}-w-${wi}`}>
                  <span className={`flw-word ${wi < visibleWords ? 'is-in' : ''}`}>
                    {word}
                  </span>
                  {wi < noteWords.length - 1 ? ' ' : ''}
                </React.Fragment>
              ))}
            </p>
          )}

          {/* Code file card */}
          {showCode && (
            <div key={`code-${demo.id}`} className="flw-card flw-agent-term flw-chat-in">
              <div className="flw-term-head">
                <span className="flw-term-title">{demo.file}</span>
                <CopyButton text={demo.code.map((p) => p.text).join('')} label="Copy snippet" />
              </div>
              <div className="flw-etched-rule" />
              <pre className="flw-term-pre">
                {demo.code.map((tok, i) => (
                  <span
                    key={i}
                    className={
                      tok.kind === 'kw'
                        ? 'flw-syn-violet'
                        : tok.kind === 'str'
                          ? 'flw-syn-mint'
                          : tok.kind === 'pk'
                            ? 'flw-syn-pink'
                            : tok.kind === 'fn'
                              ? 'flw-syn-blue'
                              : undefined
                    }
                  >
                    {tok.text}
                  </span>
                ))}
              </pre>
            </div>
          )}
        </div>

        {/* Machined outer bezel + animated rainbow border composer */}
        <div className="flw-agent-box">
          <div className={`flw-prompt-frame ${isPromptTyping ? 'is-typing' : ''}`}>
            <div className="flw-prompt-beam" aria-hidden="true" />
            <div className="flw-prompt-surface">
              <div className="flw-prompt-readout" aria-hidden="true">
                {isPromptTyping ? (
                  <span className="flw-prompt-typed">
                    {typedPrompt}
                    <span className="flw-prompt-caret" />
                  </span>
                ) : (
                  <span className="flw-prompt-placeholder">Ask your agent</span>
                )}
              </div>

              <div className="flw-prompt-foot">
                <div role="group" aria-label="Sample questions" className="flw-prompt-chips">
                  {AGENT_DEMOS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={idx === activeIdx}
                      onClick={() => runDemo(idx)}
                      className="flw-chip"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Send the next sample"
                  title="Next sample"
                  className="flw-agent-send"
                >
                  <ArrowUp size={16} strokeWidth={2.2} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
