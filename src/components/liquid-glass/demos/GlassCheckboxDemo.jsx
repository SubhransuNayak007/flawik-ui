import React, { useState } from 'react';
import { Checkbox } from '../controls/Checkbox';

export function GlassCheckboxDemo() {
  const [remember, setRemember] = useState(true);
  const [circle, setCircle] = useState(false);
  return (
    <div className="flex flex-col gap-4">
      <Checkbox label="Remember this device" checked={remember} onChange={setRemember} />
      <Checkbox label="Circle" shape="circle" checked={circle} onChange={setCircle} />
    </div>
  );
}
