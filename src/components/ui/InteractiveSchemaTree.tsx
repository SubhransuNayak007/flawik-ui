import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';

const SCHEMA = [
  { name: 'slug', type: 'string', required: true, desc: 'Unique registry identifier' },
  { name: 'palette', type: '"ui" | "own"', required: true, desc: 'Neutral chrome vs visual subject' },
  {
    name: 'motion',
    type: 'object',
    required: false,
    desc: 'Optional spring physics configuration',
    children: [
      { name: 'stiffness', type: 'number', desc: 'Default 420' },
      { name: 'damping', type: 'number', desc: 'Default 32' },
    ],
  },
];

export default function InteractiveSchemaTree() {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="w-full max-w-md divide-y divide-[var(--border)] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
      {SCHEMA.map((field) => (
        <div key={field.name} className="py-2.5 first:pt-0 last:pb-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-1.5">
              {field.children ? (
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-label={`Toggle ${field.name}`}
                  onClick={() => setExpanded((v) => !v)}
                  className="rounded p-0.5 text-[var(--text-subtle)] outline-none hover:text-[var(--text-primary)] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
                >
                  <ChevronRight className={`h-3.5 w-3.5 transition-transform ${expanded ? 'rotate-90' : ''}`} aria-hidden="true" />
                </button>
              ) : (
                <span className="w-4" aria-hidden="true" />
              )}
              <code className="font-mono text-[13px] font-semibold text-[var(--text-primary)]">
                {field.name}
              </code>
              {field.required && (
                <span className="rounded bg-[var(--component-accent,#007aff)]/10 px-1.5 py-0.5 text-[10px] font-semibold text-[var(--component-accent,#007aff)]">
                  required
                </span>
              )}
            </div>
            <code className="font-mono text-[11px] text-[var(--text-subtle)]">{field.type}</code>
          </div>
          <p className="mt-1 pl-6 text-[12px] text-[var(--text-secondary)]">{field.desc}</p>

          {field.children && expanded && (
            <div className="ml-6 mt-2 space-y-2 border-l border-[var(--border)] pl-3">
              {field.children.map((child) => (
                <div key={child.name} className="flex items-center justify-between text-[12px]">
                  <code className="font-mono font-semibold text-[var(--text-primary)]">{child.name}</code>
                  <span className="text-[var(--text-subtle)]">{child.type}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
