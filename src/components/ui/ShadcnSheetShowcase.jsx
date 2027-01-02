import * as React from "react";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
  SheetClose,
} from "./ShadcnSheet";

export default function ShadcnSheetShowcase() {
  const [note, setNote] = React.useState("Likes the warm windowsill");

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <Sheet>
        <SheetTrigger>Open cat notes</SheetTrigger>
        <SheetContent side="right">
          <SheetHeader>
            <SheetTitle>Pebble&apos;s notes</SheetTitle>
            <SheetDescription>
              Edit the card summary used in the Flawik showcase.
            </SheetDescription>
          </SheetHeader>
          <div className="grid gap-2 px-4">
            <label
              htmlFor="sheet-cat-note"
              className="text-sm font-semibold text-[var(--text-primary,#0A0A0A)]"
            >
              Summary
            </label>
            <textarea
              id="sheet-cat-note"
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full rounded-md border border-[var(--border-strong,#D4D4D4)] bg-[var(--bg,#FFFFFF)] p-2.5 text-sm text-[var(--text-primary,#0A0A0A)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
            />
          </div>
          <SheetFooter>
            <SheetClose className="border-transparent bg-[var(--component-accent-fill,#0071EB)] text-white hover:opacity-90">
              Save note
            </SheetClose>
            <SheetClose>Cancel</SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  );
}
