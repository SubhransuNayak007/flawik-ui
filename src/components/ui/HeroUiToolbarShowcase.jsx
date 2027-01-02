import React, { useState } from "react";
import { Bold, Italic, Link2, Underline } from "lucide-react";
import HeroUiToolbar from "./HeroUiToolbar";
import HeroUiToggleButton from "./HeroUiToggleButton";
import HeroUiSeparator from "./HeroUiSeparator";

export default function HeroUiToolbarShowcase() {
  const [formats, setFormats] = useState({ bold: true, italic: false, underline: false });

  const toggle = (key) => () => setFormats((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <HeroUiToolbar isAttached aria-label="Formatting tools">
        <HeroUiToggleButton
          size="sm"
          isIconOnly
          variant="ghost"
          isSelected={formats.bold}
          onChange={toggle("bold")}
          aria-label="Bold"
        >
          <Bold className="h-4 w-4" aria-hidden="true" />
        </HeroUiToggleButton>
        <HeroUiToggleButton
          size="sm"
          isIconOnly
          variant="ghost"
          isSelected={formats.italic}
          onChange={toggle("italic")}
          aria-label="Italic"
        >
          <Italic className="h-4 w-4" aria-hidden="true" />
        </HeroUiToggleButton>
        <HeroUiToggleButton
          size="sm"
          isIconOnly
          variant="ghost"
          isSelected={formats.underline}
          onChange={toggle("underline")}
          aria-label="Underline"
        >
          <Underline className="h-4 w-4" aria-hidden="true" />
        </HeroUiToggleButton>
        <HeroUiSeparator orientation="vertical" className="mx-1 h-5" />
        <button
          type="button"
          aria-label="Insert recipe link"
          className="inline-flex h-8 w-8 items-center justify-center rounded-xl text-[var(--text-secondary)] transition-colors hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
        >
          <Link2 className="h-4 w-4" aria-hidden="true" />
        </button>
      </HeroUiToolbar>
    </div>
  );
}
