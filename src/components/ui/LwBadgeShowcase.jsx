import React from 'react';
import { Badge } from './LwBadge';
export default function LwBadgeShowcase() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 p-4">
      <Badge>Default</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="secondary">Secondary</Badge>
    </div>
  );
}
