import React, { useState } from 'react';
import { Checkbox } from './LwCheckbox';
export default function LwCheckboxShowcase() {
  const [c, setC] = useState(true);
  return <label className="flex items-center gap-2 p-4 text-[13px] text-[var(--text-primary)]"><Checkbox checked={c} onCheckedChange={setC} />Include tokens</label>;
}
