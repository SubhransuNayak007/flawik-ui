import React, { useState } from 'react';
import { Switch } from '../controls/Switch';

export function GlassSwitchDemo() {
  const [on, setOn] = useState(true);
  return <Switch label="Notifications" description="Banners and sounds" checked={on} onChange={setOn} />;
}
