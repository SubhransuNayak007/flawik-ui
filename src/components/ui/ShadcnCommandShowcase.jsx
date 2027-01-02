import React, { useState } from "react";
import { BookOpen, Cat, Moon, Sparkles } from "lucide-react";
import {
  Command,
  CommandInput,
  CommandList,
  CommandGroup,
  CommandItem,
  CommandSeparator,
  CommandShortcut,
} from "./ShadcnCommand";

export default function ShadcnCommandShowcase() {
  const [last, setLast] = useState("Pick an action below");

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex w-full max-w-sm flex-col gap-2">
        <Command>
          <CommandInput placeholder="Search library actions..." />
          <CommandList>
            <CommandGroup heading="Suggestions">
              <CommandItem value="Log cat nap" onSelect={() => setLast("Logged afternoon nap")}>
                <Moon aria-hidden="true" />
                <span>Log cat nap</span>
                <CommandShortcut>⌘N</CommandShortcut>
              </CommandItem>
              <CommandItem value="Browse primitives" onSelect={() => setLast("Opened primitives index")}>
                <BookOpen aria-hidden="true" />
                <span>Browse primitives</span>
                <CommandShortcut>⌘K</CommandShortcut>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Cats">
              <CommandItem value="Check Miso" onSelect={() => setLast("Miso is on the bookshelf")}>
                <Cat aria-hidden="true" />
                <span>Check Miso</span>
              </CommandItem>
              <CommandItem value="Refill treats" onSelect={() => setLast("Treat jar topped up")}>
                <Sparkles aria-hidden="true" />
                <span>Refill treats</span>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
        <p className="text-center text-xs text-[var(--text-subtle,#737373)]">{last}</p>
      </div>
    </div>
  );
}
