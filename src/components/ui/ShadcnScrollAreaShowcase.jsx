import * as React from "react";
import { ScrollArea } from "./ShadcnScrollArea";

const CAT_NOTES = [
  "Miso — sleeps near the router",
  "Pebble — chases paper receipts",
  "Clover — chirps at pigeons",
  "Biscuit — kneads wool blankets",
  "Domino — opens closet doors",
  "Sesame — naps in empty baskets",
  "Oat — inspects every parcel",
  "Pip — rides the laundry cart",
  "Marmalade — guards the windowsill",
  "Nori — collects bottle caps",
  "Fig — prefers high bookshelves",
  "Waffle — purrs during builds",
];

export default function ShadcnScrollAreaShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <ScrollArea className="h-56 w-full max-w-xs rounded-lg border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)]">
        <div className="p-4">
          <h4 className="mb-3 text-sm font-semibold text-[var(--text-primary,#0A0A0A)]">
            Library cat log
          </h4>
          {CAT_NOTES.map((note, idx) => (
            <div key={note}>
              <div className="py-1.5 text-sm text-[var(--text-secondary,#525252)]">
                {note}
              </div>
              {idx < CAT_NOTES.length - 1 && (
                <div className="h-px bg-[var(--border,#E5E5E5)]" />
              )}
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
