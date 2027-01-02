import React, { useState } from "react";
import HeroUiAvatar from "./HeroUiAvatar";

const SIZES = ["sm", "md", "lg"];

export default function HeroUiAvatarShowcase() {
  const [size, setSize] = useState("md");

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex flex-col items-center gap-5">
        <div className="flex items-center gap-3">
          <HeroUiAvatar size={size} color="default">
            <HeroUiAvatar.Fallback>MT</HeroUiAvatar.Fallback>
          </HeroUiAvatar>
          <HeroUiAvatar size={size} color="accent">
            <HeroUiAvatar.Fallback>WK</HeroUiAvatar.Fallback>
          </HeroUiAvatar>
          <HeroUiAvatar size={size} color="danger" variant="square">
            <HeroUiAvatar.Fallback>BC</HeroUiAvatar.Fallback>
          </HeroUiAvatar>
        </div>

        <div className="flex gap-1.5">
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
        </div>
      </div>
    </div>
  );
}
