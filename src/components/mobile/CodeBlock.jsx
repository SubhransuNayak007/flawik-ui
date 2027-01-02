import React, { useMemo } from 'react';

const KEYWORDS = new Set([
  // Swift / Kotlin / Dart / TS / Metal shared
  'import', 'export', 'default', 'from', 'package', 'public', 'private', 'internal', 'protected',
  'open', 'static', 'final', 'override', 'struct', 'class', 'enum', 'protocol', 'extension',
  'interface', 'type', 'fun', 'func', 'function', 'var', 'val', 'let', 'const', 'mutating',
  'return', 'if', 'else', 'when', 'switch', 'case', 'for', 'while', 'in', 'is', 'as', 'try',
  'catch', 'throw', 'throws', 'async', 'await', 'guard', 'some', 'true', 'false', 'null', 'nil',
  'self', 'this', 'super', 'new', 'void', 'object', 'data', 'sealed', 'companion', 'where',
  'lateinit', 'required', 'optional', 'readonly', 'abstract', 'extends', 'implements', 'const',
  'kernel', 'half', 'half4', 'float', 'float2', 'float3', 'float4', 'int', 'bool', 'widget',
]);

// Single-pass tokenizer that emits monochrome + single blue accent spans.
// Zero external dependencies, zero dangerouslySetInnerHTML, zero off-palette hues.
const TOKEN_RE =
  /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|"""[\s\S]*?"""|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|@[A-Za-z_][A-Za-z0-9_]*|\b\d+(?:\.\d+)?[a-zA-Z%]*\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;

function highlightLine(line, lineIndex) {
  const parts = [];
  let last = 0;
  TOKEN_RE.lastIndex = 0;
  let match;
  let k = 0;
  while ((match = TOKEN_RE.exec(line)) !== null) {
    if (match.index > last) {
      parts.push(
        <React.Fragment key={`${lineIndex}-${k++}`}>
          {line.slice(last, match.index)}
        </React.Fragment>,
      );
    }
    const tok = match[0];
    let cls = '';
    if (tok.startsWith('//') || tok.startsWith('/*')) {
      cls = 'text-[var(--text-subtle)] italic';
    } else if (tok.startsWith('"') || tok.startsWith("'") || tok.startsWith('`')) {
      cls = 'text-[var(--text-secondary)]';
    } else if (tok.startsWith('@')) {
      cls = 'font-semibold text-[var(--component-accent,#007aff)]';
    } else if (/^\d/.test(tok)) {
      cls = 'text-[var(--text-primary)] opacity-85';
    } else if (KEYWORDS.has(tok)) {
      cls = 'font-semibold text-[var(--component-accent,#007aff)]';
    } else if (/^[A-Z][A-Za-z0-9_]*$/.test(tok)) {
      cls = 'font-semibold text-[var(--text-primary)]';
    }
    parts.push(
      cls ? (
        <span key={`${lineIndex}-${k++}`} className={cls}>
          {tok}
        </span>
      ) : (
        <React.Fragment key={`${lineIndex}-${k++}`}>{tok}</React.Fragment>
      ),
    );
    last = TOKEN_RE.lastIndex;
  }
  if (last < line.length) {
    parts.push(
      <React.Fragment key={`${lineIndex}-${k++}`}>{line.slice(last)}</React.Fragment>,
    );
  }
  return parts.length ? parts : ' ';
}

export default function CodeBlock({ code = '', showLineNumbers = true, className = '' }) {
  const lines = useMemo(() => String(code).replace(/\r\n/g, '\n').split('\n'), [code]);

  return (
    <pre
      className={`overflow-auto bg-[var(--sunken)] font-mono text-[12px] leading-[1.65] text-[var(--text-primary)] ${className}`}
    >
      <code className="block min-w-max py-4">
        {lines.map((line, i) => (
          <span key={i} className="flex px-4 hover:bg-[var(--elevated)]/70">
            {showLineNumbers ? (
              <span
                aria-hidden="true"
                className="mr-5 w-7 shrink-0 select-none text-right tabular-nums text-[var(--text-subtle)] opacity-60"
              >
                {i + 1}
              </span>
            ) : null}
            <span className="flex-1 whitespace-pre">{highlightLine(line, i)}</span>
          </span>
        ))}
      </code>
    </pre>
  );
}
