import React, { useState } from "react";
import HeroUiSeparator from "./HeroUiSeparator";

const VARIANTS = ["default", "secondary", "tertiary"];

export default function HeroUiSeparatorShowcase() {
  const [variant, setVariant] = useState("default");

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-sm space-y-5">
        <div className="flex gap-1.5">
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

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <p className="text-sm font-semibold text-[var(--text-primary)]">Flawik shelf</p>
          <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
            Catalog notes and cat nap logs.
          </p>
          <HeroUiSeparator variant={variant} className="my-3" />
          <div className="flex h-5 items-center gap-3 text-xs font-semibold text-[var(--text-secondary)]">
            <span>Catalog</span>
            <HeroUiSeparator orientation="vertical" variant={variant} />
            <span>Mittens</span>
            <HeroUiSeparator orientation="vertical" variant={variant} />
            <span>Recipes</span>
          </div>
        </div>
      </div>
    </div>
  );
}
