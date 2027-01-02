import React, { useState } from 'react';
import { ToggleGroup, ToggleGroupItem } from './LwToggleGroup';

export default function LwToggleGroupShowcase() {
  const [val, setVal] = useState('list');
  return (
    <div className="flex items-center justify-center p-4">
      <ToggleGroup type="single" value={val} onValueChange={(v) => v && setVal(v)}>
        <ToggleGroupItem value="list">List</ToggleGroupItem>
        <ToggleGroupItem value="grid">Grid</ToggleGroupItem>
        <ToggleGroupItem value="dense">Dense</ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
}
