import React, { useState } from "react";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "./ShadcnAlertDialog";

export default function ShadcnAlertDialogShowcase() {
  const [status, setStatus] = useState("Still holding the treats jar.");

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex flex-col items-center gap-3 text-center">
        <AlertDialog>
          <AlertDialogTrigger>Clear saved cat notes</AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Remove saved cat notes?</AlertDialogTitle>
              <AlertDialogDescription>
                This removes your local feeding reminders and nap log entries
                from the library sandbox.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={() => setStatus("Kept all cat notes.")}>
                Cancel
              </AlertDialogCancel>
              <AlertDialogAction onClick={() => setStatus("Notes cleared from sandbox.")}>
                Continue
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        <p className="text-xs text-[var(--text-subtle,#737373)]">{status}</p>
      </div>
    </div>
  );
}
