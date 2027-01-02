import React, { useState } from "react";
import {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
} from "./ShadcnContextMenu";

export default function ShadcnContextMenuShowcase() {
  const [action, setAction] = useState("Right-click inside the box");

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex flex-col items-center gap-2.5">
        <ContextMenu>
          <ContextMenuTrigger className="flex h-36 w-72 items-center justify-center rounded-xl border border-dashed border-[var(--border-strong,#D4D4D4)] bg-[var(--surface,#FFFFFF)] text-sm text-[var(--text-secondary,#525252)]">
            Right-click here
          </ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuItem onSelect={() => setAction("Copied cat note")}>
              Copy note
              <ContextMenuShortcut>⌘C</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem onSelect={() => setAction("Pinned to shelf")}>
              Pin to shelf
              <ContextMenuShortcut>⌘P</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuSeparator />
            <ContextMenuItem onSelect={() => setAction("Archived card")}>
              Archive
            </ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
        <p className="text-xs text-[var(--text-subtle,#737373)]">{action}</p>
      </div>
    </div>
  );
}
