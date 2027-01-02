import React from "react";
import { Badge } from "./ShadcnBadge";

export default function ShadcnBadgeShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Badge>Default</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="accent">Active</Badge>
        <Badge variant="outline">Outline</Badge>
        <Badge variant="destructive">Needs refill</Badge>
        <Badge variant="ghost">Ghost</Badge>
      </div>
    </div>
  );
}
