import * as React from "react";
import { BookmarkIcon } from "lucide-react";
import { Toggle } from "./ShadcnToggle";

export default function ShadcnToggleShowcase() {
  const [saved, setSaved] = React.useState(false);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <Toggle
        variant="outline"
        pressed={saved}
        onPressedChange={setSaved}
        aria-label="Bookmark cat note"
      >
        <BookmarkIcon className={saved ? "fill-current" : undefined} />
        <span>{saved ? "Saved" : "Save note"}</span>
      </Toggle>
    </div>
  );
}
