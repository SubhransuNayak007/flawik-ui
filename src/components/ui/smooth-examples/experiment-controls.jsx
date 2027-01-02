import React from "react";
import { RotateCcw, Volume2, VolumeX } from "lucide-react";

export function ExperimentControls({ onReset, onSoundChange, sound = false }) {
  return (
    <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border,#e5e5e5)] bg-[var(--surface,#fff)] p-1 shadow-sm">
      {typeof onSoundChange === "function" && (
        <button
          type="button"
          onClick={() => onSoundChange(!sound)}
          aria-label={sound ? "Mute sound" : "Enable sound"}
          className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-3 text-[12px] font-medium text-[var(--text-primary,#171717)] hover:bg-[var(--sunken,#f5f5f5)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          {sound ? <Volume2 className="h-3.5 w-3.5 text-[var(--component-accent,#007aff)]" /> : <VolumeX className="h-3.5 w-3.5 text-[var(--text-secondary,#525252)]" />}
          <span>{sound ? "Sound on" : "Sound off"}</span>
        </button>
      )}
      {typeof onReset === "function" && (
        <button
          type="button"
          onClick={onReset}
          aria-label="Reset demo"
          className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-3 text-[12px] font-medium text-[var(--text-primary,#171717)] hover:bg-[var(--sunken,#f5f5f5)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset</span>
        </button>
      )}
    </div>
  );
}
export default ExperimentControls;
