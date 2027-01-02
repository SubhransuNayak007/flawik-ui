import React, { useState } from "react";
import HeroUiSurface from "./HeroUiSurface";

const VARIANTS = ["default", "secondary", "tertiary", "transparent"];

export default function HeroUiSurfaceShowcase() {
  const [variant, setVariant] = useState("default");

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-sm space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {VARIANTS.map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setVariant(v)}
              className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
                variant === v
                  ? "border-[var(--component-accent-fill,#0071EB)] bg-[var(--component-accent-fill,#0071EB)] text-[var(--text-inverse)]"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {v}
            </button>
          ))}
        </div>

        <HeroUiSurface variant={variant} className="space-y-1.5">
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            {variant} surface
          </p>
          <p className="text-xs leading-5 text-[var(--text-secondary)]">
            Used across Flawik shelves to frame cards, cat logs, and compact form groups without extra visual weight.
          </p>
        </HeroUiSurface>
      </div>
    </div>
  );
}
