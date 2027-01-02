import React from "react";
import { Plus } from "lucide-react";
import { Button } from "./ShadcnButton";

export default function ShadcnButtonShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <Button>Default</Button>
        <Button variant="primary">Ink</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Reset</Button>
        <Button variant="link">Link</Button>
        <Button size="icon" variant="outline" aria-label="Add cat">
          <Plus aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
