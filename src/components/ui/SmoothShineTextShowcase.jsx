import React from "react";
"use client";
import ShineText from "./smooth/shine-text";
import { AudioLines } from "lucide-react";
function ShineTextDemo() {
  return <div className="flex items-center gap-3 rounded-full border border-border bg-card px-4 py-2.5">
      <AudioLines aria-hidden="true" className="size-4 text-brand-ink" />
      <ShineText
    baseColor="var(--color-foreground)"
    className="font-medium text-xl tracking-tight sm:text-2xl"
    shineColor="var(--color-brand)"
    duration={1.7}
    repeatDelay={0.75}
  >
        Transcribing audio
      </ShineText>
    </div>;
}
export {
  ShineTextDemo as default
};
