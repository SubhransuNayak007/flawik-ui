// Original Flawik implementation inspired by the public Lightswind UI specification (MIT).
import React, { useEffect, useState } from 'react';
import { Check, Copy } from 'lucide-react';
const SNIPPET = [
  'export function greetCat(name: string) {',
  '  const perch = "east windowsill";',
  '  return { name, perch, status: "napping" };',
  '}',
];
export function AiCodeBlock() {
  const [lines, setLines] = useState(2);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    const id = setInterval(() => setLines(l => (l >= SNIPPET.length ? 1 : l + 1)), 1200);
    return () => clearInterval(id);
  }, []);
  const copy = () => {
    navigator.clipboard?.writeText(SNIPPET.join('\n')).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };
  return (
    <div className="w-full max-w-[400px] overflow-hidden rounded-2xl border border-[var(--border)] bg-neutral-950 text-neutral-100">
      <div className="flex items-center justify-between border-b border-neutral-800 px-3.5 py-2">
        <span className="font-mono text-[11px] text-neutral-400">cat.ts</span>
        <button type="button" onClick={copy} aria-label="Copy code" className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] text-neutral-300 hover:bg-neutral-800">
          {copied ? <Check className="h-3.5 w-3.5 text-[#4da3ff]" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="p-4 font-mono text-[12px] leading-relaxed">
        {SNIPPET.slice(0, lines).map((line, i) => <div key={i}><span className="mr-3 text-neutral-600">{i + 1}</span><span>{line}</span></div>)}
      </pre>
    </div>
  );
}
export default AiCodeBlock;