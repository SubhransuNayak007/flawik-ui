import React, { useState } from 'react';

const ROUTES = ['Shelf A', 'Index Cache', 'Moon Cat'];

/**
 * CultGatewayRouteIllustration — animated hop-by-hop request routing diagram.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultGatewayRouteIllustration({ className = '' }) {
  const [step, setStep] = useState(1);

  return (
    <div
      className={`w-full max-w-[420px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}
    >
      <div className="flex items-center justify-between pb-3">
        <span className="text-[12.5px] font-semibold text-[var(--text-primary)]">Route Path</span>
        <button
          type="button"
          onClick={() => setStep((s) => (s + 1) % ROUTES.length)}
          className="rounded-lg border border-[var(--border)] bg-[var(--elevated)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
        >
          Advance hop
        </button>
      </div>
      <div className="flex items-center justify-between gap-2">
        {ROUTES.map((node, i) => {
          const active = i === step;
          return (
            <React.Fragment key={node}>
              <div
                className={`flex-1 rounded-xl border px-2.5 py-2 text-center text-[11.5px] font-semibold transition-colors ${
                  active
                    ? 'border-[var(--component-accent,#007AFF)] bg-[var(--component-accent-fill,#0071EB)] text-white'
                    : 'border-[var(--border)] bg-[var(--sunken)] text-[var(--text-secondary)]'
                }`}
              >
                {node}
              </div>
              {i < ROUTES.length - 1 && (
                <span aria-hidden="true" className="font-mono text-[12px] text-[var(--text-subtle)]">
                  →
                </span>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
