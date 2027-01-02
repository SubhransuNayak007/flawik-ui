import React from "react";
import HeroUiScrollShadow from "./HeroUiScrollShadow";

const NOTES = [
  "Mochi prefers the third shelf beside the typography monographs.",
  "Nori checks every open notebook for warm patches of sunlight.",
  "Biscuit curls up neatly behind the monochrome token binder.",
  "Sesame watches raindrops trace slow lines across the window.",
  "Pepper sleeps through design reviews and wakes for dinner.",
  "Clover guards the stack of freshly printed component cards.",
  "Willow leaps silently onto the windowsill each afternoon.",
  "Miso purrs loudly whenever someone fixes a contrast bug.",
];

export default function HeroUiScrollShadowShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-sm rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
        <HeroUiScrollShadow className="h-44 space-y-2.5 pr-1">
          {NOTES.map((note, i) => (
            <div
              key={i}
              className="rounded-xl border border-[var(--border)] bg-[var(--sunken)] px-3 py-2 text-xs leading-relaxed text-[var(--text-secondary)]"
            >
              {note}
            </div>
          ))}
        </HeroUiScrollShadow>
      </div>
    </div>
  );
}
