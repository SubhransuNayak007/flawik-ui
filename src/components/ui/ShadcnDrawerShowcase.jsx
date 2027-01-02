import * as React from "react";
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerFooter,
  DrawerClose,
} from "./ShadcnDrawer";

export default function ShadcnDrawerShowcase() {
  const [naps, setNaps] = React.useState(3);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <Drawer>
        <DrawerTrigger>Open nap tracker</DrawerTrigger>
        <DrawerContent>
          <div className="mx-auto w-full max-w-sm">
            <DrawerHeader>
              <DrawerTitle>Daily cat naps</DrawerTitle>
              <DrawerDescription>
                Adjust how many sunny naps were logged for the library mascot today.
              </DrawerDescription>
            </DrawerHeader>
            <div className="flex items-center justify-center gap-6 px-4 py-6">
              <button
                type="button"
                aria-label="Decrease naps"
                onClick={() => setNaps((n) => Math.max(0, n - 1))}
                className="flex size-9 items-center justify-center rounded-full border border-[var(--border-strong,#D4D4D4)] text-base font-semibold text-[var(--text-primary,#0A0A0A)] hover:bg-[var(--sunken,#F5F5F5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
              >
                -
              </button>
              <div className="text-center">
                <div className="text-5xl font-semibold tracking-tight text-[var(--text-primary,#0A0A0A)]">
                  {naps}
                </div>
                <div className="mt-1 text-xs text-[var(--text-subtle,#737373)]">
                  naps today
                </div>
              </div>
              <button
                type="button"
                aria-label="Increase naps"
                onClick={() => setNaps((n) => Math.min(12, n + 1))}
                className="flex size-9 items-center justify-center rounded-full border border-[var(--border-strong,#D4D4D4)] text-base font-semibold text-[var(--text-primary,#0A0A0A)] hover:bg-[var(--sunken,#F5F5F5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
              >
                +
              </button>
            </div>
            <DrawerFooter>
              <DrawerClose className="border-transparent bg-[var(--component-accent-fill,#0071EB)] text-white hover:opacity-90">
                Save log
              </DrawerClose>
              <DrawerClose>Cancel</DrawerClose>
            </DrawerFooter>
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  );
}
