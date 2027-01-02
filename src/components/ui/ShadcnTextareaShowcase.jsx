import * as React from "react";
import { Textarea } from "./ShadcnTextarea";

export default function ShadcnTextareaShowcase() {
  const [text, setText] = React.useState("");

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="grid w-full max-w-sm gap-2">
        <label
          htmlFor="cat-note-textarea"
          className="text-sm font-semibold text-[var(--text-primary,#0A0A0A)]"
        >
          Cat observation
        </label>
        <Textarea
          id="cat-note-textarea"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write a note about Miso's afternoon nap..."
        />
        <p className="text-xs text-[var(--text-subtle,#737373)]">
          {text.length} characters
        </p>
      </div>
    </div>
  );
}
