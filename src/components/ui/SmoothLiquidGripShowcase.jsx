import React from "react";
import LiquidGrip from "./smooth/liquid-grip";
function LiquidGripDemo() {
  return <div className="min-h-[20rem] w-full max-w-sm pt-4">
      <LiquidGrip
    label="Message"
    hint="Visible to your workspace."
    placeholder="Write a note to the team…"
  />
    </div>;
}
export {
  LiquidGripDemo as default
};
