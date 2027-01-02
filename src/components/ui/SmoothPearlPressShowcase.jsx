import React from "react";
"use client";
import PearlPress from "./smooth/pearl-press";
import { useState } from "react";
function PearlPressDemo() {
  const [active, set] = useState(false);
  return <PearlPress aria-pressed={active} onClick={() => set(!active)}>
      {active ? "Following" : "Follow"}
    </PearlPress>;
}
export {
  PearlPressDemo as default
};
