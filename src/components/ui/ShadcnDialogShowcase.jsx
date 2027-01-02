import * as React from "react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "./ShadcnDialog";

export default function ShadcnDialogShowcase() {
  const [name, setName] = React.useState("Miso");
  const [saved, setSaved] = React.useState("Miso");

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex flex-col items-center gap-3 text-center">
        <p className="text-sm text-[var(--text-secondary,#525252)]">
          Featured cat: <span className="font-semibold text-[var(--text-primary,#0A0A0A)]">{saved}</span>
        </p>
        <Dialog>
          <DialogTrigger>Rename cat</DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit cat profile</DialogTitle>
              <DialogDescription>
                Update the name shown on the Flawik sample cards.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-2 py-2">
              <label
                htmlFor="cat-name-input"
                className="text-sm font-semibold text-[var(--text-primary,#0A0A0A)]"
              >
                Name
              </label>
              <input
                id="cat-name-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-9 w-full rounded-md border border-[var(--border-strong,#D4D4D4)] bg-[var(--bg,#FFFFFF)] px-3 text-sm text-[var(--text-primary,#0A0A0A)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
              />
            </div>
            <DialogFooter>
              <DialogClose>Cancel</DialogClose>
              <DialogClose
                onClick={() => setSaved(name.trim() || "Miso")}
                className="border-transparent bg-[var(--component-accent-fill,#0071EB)] text-white hover:opacity-90"
              >
                Save changes
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
