import React, { useState } from "react";
import HeroUiTextarea from "./HeroUiTextarea";

export default function HeroUiTextareaShowcase() {
  const [note, setNote] = useState(
    "Whiskers claimed the sunny window ledge right beside the typography shelf.",
  );

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-sm space-y-2">
        <label
          htmlFor="heroui-textarea-demo"
          className="block text-xs font-semibold text-[var(--text-primary)]"
        >
          Library cat notes
        </label>
        <HeroUiTextarea
          id="heroui-textarea-demo"
          fullWidth
          rows={3}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Write a quick note about the library cats..."
        />
        <p className="text-right text-xs text-[var(--text-subtle)]">{note.length} chars</p>
      </div>
    </div>
  );
}
