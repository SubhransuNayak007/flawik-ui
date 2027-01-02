import React, { useState } from 'react';

const ENDPOINTS = [
  { id: 'cats', path: '/api/cats/index', latency: '14ms', status: '200 OK' },
  { id: 'books', path: '/api/library/shelves', latency: '19ms', status: '200 OK' },
  { id: 'tokens', path: '/api/tokens/neutral', latency: '9ms', status: '200 OK' },
];

/**
 * CultGatewayEndpointIllustration — interactive gateway endpoint fan-out diagram in monochrome + blue.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultGatewayEndpointIllustration({ className = '' }) {
  const [active, setActive] = useState('cats');

  return (
    <div
      className={`w-full max-w-[420px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}
    >
      <div className="flex items-center justify-between pb-3 border-b border-[var(--border)]">
        <span className="text-[12.5px] font-semibold text-[var(--text-primary)]">Gateway Endpoints</span>
        <span className="font-mono text-[11px] text-[var(--component-accent,#007AFF)]">Edge Router</span>
      </div>
      <div className="mt-3 space-y-2">
        {ENDPOINTS.map((ep) => {
          const isSelected = ep.id === active;
          return (
            <button
              key={ep.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setActive(ep.id)}
              className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
                isSelected
                  ? 'border-[var(--component-accent,#007AFF)] bg-[var(--elevated)]'
                  : 'border-[var(--border)] bg-[var(--sunken)]/50 hover:bg-[var(--elevated)]'
              }`}
            >
              <span className="font-mono text-[12px] font-semibold text-[var(--text-primary)]">
                {ep.path}
              </span>
              <span className="flex items-center gap-2 font-mono text-[11px] text-[var(--text-secondary)]">
                <span>{ep.latency}</span>
                <span className={isSelected ? 'text-[var(--component-accent,#007AFF)]' : ''}>
                  {ep.status}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
