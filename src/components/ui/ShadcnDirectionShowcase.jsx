import * as React from "react";
import { DirectionProvider, useDirection } from "./ShadcnDirection";

function DirectionPreview() {
  const dir = useDirection();
  return (
    <div className="w-full max-w-sm rounded-md border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] p-4 text-start">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-semibold text-[var(--text-primary,#0A0A0A)]">
          Library reading order
        </span>
        <span className="rounded-sm bg-[var(--sunken,#F5F5F5)] px-2 py-0.5 text-xs font-semibold text-[var(--text-secondary,#525252)]">
          {dir.toUpperCase()}
        </span>
      </div>
      <p className="mt-2 text-sm text-[var(--text-secondary,#525252)]">
        Cats nap along the start edge while component labels align naturally with the active direction.
      </p>
    </div>
  );
}

export default function ShadcnDirectionShowcase() {
  const [dir, setDir] = React.useState("ltr");

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex w-full max-w-sm flex-col items-center gap-4">
        <div className="inline-flex rounded-md border border-[var(--border,#E5E5E5)] bg-[var(--sunken,#F5F5F5)] p-1">
          {["ltr", "rtl"].map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setDir(option)}
              className={`rounded-sm px-3 py-1 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
                dir === option
                  ? "bg-[var(--component-accent-fill,#0071EB)] text-white"
                  : "text-[var(--text-secondary,#525252)] hover:text-[var(--text-primary,#0A0A0A)]"
              }`}
            >
              {option.toUpperCase()}
            </button>
          ))}
        </div>
        <DirectionProvider dir={dir}>
          <DirectionPreview />
        </DirectionProvider>
      </div>
    </div>
  );
}
