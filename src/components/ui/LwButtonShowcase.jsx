import React from 'react';
import { Button } from './LwButton';
export default function LwButtonShowcase() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 p-4">
      <Button>Primary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
    </div>
  );
}
