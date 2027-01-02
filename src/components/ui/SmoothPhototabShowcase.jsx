import React from "react";
import { PHOTO_TABS, sceneSrc } from "./smooth-examples/shared/demo-fixtures";
import Phototab from "./smooth/phototab";
import { Mountain, TreePine, Waves } from "lucide-react";
const ICONS = [<Mountain key="m" />, <Waves key="w" />, <TreePine key="t" />];
const tabs = PHOTO_TABS.map((tab, index) => ({
  icon: ICONS[index],
  image: sceneSrc(tab.scene),
  name: tab.name
}));
function PhototabDemo() {
  return <div className="mx-auto max-w-md">
      {
    /* No defaultTab on purpose: the component falls back to the first
       tab's real name. A stale name here selects nothing and Radix then
       mounts no panel at all — the demo renders without any photo. */
  }
      <Phototab height={300} tabs={tabs} />
    </div>;
}
export {
  PhototabDemo as default
};
