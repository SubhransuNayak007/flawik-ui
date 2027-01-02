import React, { useState } from "react";
import { Cat } from "lucide-react";
import { AspectRatio } from "./ShadcnAspectRatio";

const ratios = [
  { label: "16:9", value: 16 / 9 },
  { label: "4:3", value: 4 / 3 },
  { label: "1:1", value: 1 },
];

export default function ShadcnAspectRatioShowcase() {
  const [selected, setSelected] = useState(ratios[0]);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex w-full max-w-sm flex-col gap-3">
        <div className="flex gap-1.5">
          {ratios.map((r) => (
            <button
              key={r.label}
              type="button"
              onClick={() => setSelected(r)}
              className={`rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
                selected.label === r.label
                  ? "border-[var(--component-accent-fill,#0071EB)] bg-[var(--component-accent-fill,#0071EB)] text-white"
                  : "border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] text-[var(--text-secondary,#525252)] hover:bg-[var(--sunken,#F5F5F5)]"
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
        <AspectRatio
          ratio={selected.value}
          className="flex flex-col items-center justify-center gap-2 rounded-xl border border-[var(--border,#E5E5E5)] bg-[var(--sunken,#F5F5F5)] text-[var(--text-secondary,#525252)]"
        >
          <Cat className="size-8 text-[var(--text-primary,#0A0A0A)]" aria-hidden="true" />
          <span className="text-xs font-semibold">{selected.label} frame</span>
        </AspectRatio>
      </div>
    </div>
  );
}
