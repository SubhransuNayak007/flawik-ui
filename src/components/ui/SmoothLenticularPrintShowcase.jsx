import React from "react";
"use client";
import LenticularPrint from "./smooth/lenticular-print";
import { useState } from "react";
import { DemoOptionRange, DemoOptionsPanel } from "./smooth-examples/demo-options";
import { GALLERY_ART } from "./smooth-examples/shared/gallery-art";
function LenticularPrintDemo() {
  const [value, setValue] = useState(38);
  return <div className="flex flex-col items-center justify-center gap-4">
      <LenticularPrint
    label="Icebergs to sandstone"
    first={GALLERY_ART.roseIce.src}
    second={GALLERY_ART.sandstoneWindow.src}
    value={value}
    onValueChange={setValue}
  />
      <DemoOptionsPanel>
        <DemoOptionRange
    label="Mix"
    min={0}
    max={100}
    value={value}
    onChange={(event) => setValue(event.currentTarget.valueAsNumber)}
  />
      </DemoOptionsPanel>
    </div>;
}
export {
  LenticularPrintDemo as default
};
