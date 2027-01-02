import React from "react";
"use client";
import LatchKey from "./smooth/latch-key";
function LatchKeyDemo() {
  return <LatchKey aria-label="Studio mute" defaultPressed>
      M
    </LatchKey>;
}
export {
  LatchKeyDemo as default
};
