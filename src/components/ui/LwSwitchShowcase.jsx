import React, { useState } from 'react';
import { Switch } from './LwSwitch';
export default function LwSwitchShowcase() {
  const [on, setOn] = useState(true);
  return <div className="p-4"><Switch checked={on} onCheckedChange={setOn} /></div>;
}
