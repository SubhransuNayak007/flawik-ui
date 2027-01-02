import * as React from "react";
import {
  MessageScroller,
  MessageScrollerViewport,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerButton,
} from "./ShadcnMessageScroller";

const NOTES = [
  "Miso curled up on the docs sidebar.",
  "Checked contrast on the light and dark ramps.",
  "Mochi tested every focus ring by walking across Tab.",
  "Kept all sample copy strictly about cats and the library.",
  "Added the new dialog and drawer primitives.",
  "Kept transitions narrow and predictable.",
  "Afternoon sun moved to the reading corner.",
  "Biscuit approved the final monochrome palette.",
];

export default function ShadcnMessageScrollerShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="h-56 w-full max-w-sm rounded-lg border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)]">
        <MessageScroller>
          <MessageScrollerViewport>
            <MessageScrollerContent>
              {NOTES.map((note, idx) => (
                <MessageScrollerItem key={idx}>
                  <div className="rounded-md bg-[var(--sunken,#F5F5F5)] px-3 py-2 text-sm text-[var(--text-primary,#0A0A0A)]">
                    {note}
                  </div>
                </MessageScrollerItem>
              ))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton direction="end" />
        </MessageScroller>
      </div>
    </div>
  );
}
