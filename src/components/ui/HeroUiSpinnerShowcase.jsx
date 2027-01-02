import React, { useState } from "react";
import HeroUiSpinner from "./HeroUiSpinner";

const SIZES = ["sm", "md", "lg"];
const COLORS = ["accent", "primary", "secondary"];

export default function HeroUiSpinnerShowcase() {
  const [size, setSize] = useState("md");
  const [color, setColor] = useState("accent");

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex flex-col items-center gap-5">
        <div className="flex items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-10 py-8">
          <HeroUiSpinner size={size} color={color} label="Fetching cat recipes" />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {SIZES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSize(s)}
              className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
                size === s
                  ? "border-[var(--component-accent-fill,#0071EB)] bg-[var(--component-accent-fill,#0071EB)] text-[var(--text-inverse)]"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {s}
            </button>
          ))}
          <span className="h-4 w-px bg-[var(--border)]" aria-hidden="true" />
          {COLORS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setColor(c)}
              className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
                color === c
                  ? "border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--text-inverse)]"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
