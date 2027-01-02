import React, { useState } from "react";
import { InterfaceSoundProvider, SOUND_CUES, useInterfaceSound } from "./smooth/interface-sounds";
import { Volume2, VolumeX } from "lucide-react";

function SoundBoard() {
  const play = useInterfaceSound();
  const [last, setLast] = useState("Tap any cue");
  const cues = Array.isArray(SOUND_CUES) ? SOUND_CUES.slice(0, 8) : ["click", "toggle", "success", "error"];
  return (
    <div className="flex w-full max-w-[460px] flex-col gap-3 rounded-2xl border border-[var(--border,#e5e5e5)] bg-[var(--surface,#fff)] p-5">
      <div className="flex items-center justify-between">
        <span className="text-[13px] font-semibold text-[var(--text-primary,#171717)]">Interface Sounds</span>
        <span className="text-[11px] font-mono text-[var(--text-secondary,#525252)]">{last}</span>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {cues.map((cue) => (
          <button
            key={cue}
            type="button"
            onClick={() => {
              play(cue);
              setLast(cue);
            }}
            className="cursor-pointer rounded-xl border border-[var(--border,#e5e5e5)] bg-[var(--sunken,#f5f5f5)] px-3 py-2.5 text-[12px] font-medium capitalize text-[var(--text-primary,#171717)] transition-colors hover:border-[var(--component-accent,#007aff)] hover:text-[var(--component-accent,#007aff)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
          >
            {cue}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function SmoothInterfaceSoundsShowcase() {
  const [enabled, setEnabled] = useState(true);
  return (
    <InterfaceSoundProvider enabled={enabled} volume={0.4}>
      <div className="flex w-full flex-col items-center justify-center gap-3 p-4">
        <SoundBoard />
        <button
          type="button"
          onClick={() => setEnabled((v) => !v)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border,#e5e5e5)] bg-[var(--surface,#fff)] px-3 py-1.5 text-[12px] font-medium text-[var(--text-primary,#171717)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          {enabled ? <Volume2 className="h-3.5 w-3.5 text-[var(--component-accent,#007aff)]" /> : <VolumeX className="h-3.5 w-3.5 text-[var(--text-secondary,#525252)]" />}
          <span>{enabled ? "Audio on" : "Muted"}</span>
        </button>
      </div>
    </InterfaceSoundProvider>
  );
}
