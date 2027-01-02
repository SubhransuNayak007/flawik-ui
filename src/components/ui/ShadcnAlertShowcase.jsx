import React from "react";
import { AlertCircle, Info } from "lucide-react";
import { Alert, AlertTitle, AlertDescription } from "./ShadcnAlert";

export default function ShadcnAlertShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex w-full max-w-md flex-col gap-3">
        <Alert>
          <Info aria-hidden="true" />
          <AlertTitle>Library update</AlertTitle>
          <AlertDescription>
            Every primitive now ships with pure grey tokens and instant keyboard focus.
          </AlertDescription>
        </Alert>
        <Alert variant="destructive">
          <AlertCircle aria-hidden="true" />
          <AlertTitle>Treat jar empty</AlertTitle>
          <AlertDescription>
            Refill the top shelf before Miso notices the bottom of the lid.
          </AlertDescription>
        </Alert>
      </div>
    </div>
  );
}
