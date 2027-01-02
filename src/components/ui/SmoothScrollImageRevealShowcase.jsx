import React from "react";
"use client";
import ScrollImageReveal from "./smooth/scroll-image-reveal";
import { useRef, useState } from "react";
import { DemoOptionSelect, DemoOptionsPanel } from "./smooth-examples/demo-options";
import { GALLERY_ART } from "./smooth-examples/shared/gallery-art";
const fullCanvas = true;
const MASKS = [
  { label: "Wipe", value: "wipe" },
  { label: "Curtain", value: "curtain" },
  { label: "Circle", value: "circle" },
  { label: "Blinds", value: "blinds" },
  { label: "Scale", value: "scale" }
];
function ScrollImageRevealDemo() {
  const scroll = useRef(null);
  const [mask, setMask] = useState("circle");
  return <div className="w-full">
      <section
    aria-label="Photo reveal"
    className="focus-ring relative h-[var(--demo-stage-height,100dvh)] in-[#poster-root]:h-96 min-h-72 w-full overflow-y-auto overscroll-contain outline-none focus-visible:ring-inset"
    ref={scroll}
    tabIndex={0}
  >
        <div aria-hidden="true" className="h-[44%]" />
        <ScrollImageReveal
    {...GALLERY_ART.coastalCurve}
    className="mx-auto aspect-[1.5] w-[calc(100%-3rem)] max-w-lg"
    container={scroll}
    mask={mask}
    offset={["start 0.53", "start -0.23"]}
    parallax={12}
  />
        <div aria-hidden="true" className="h-[54%]" />
      </section>
      <DemoOptionsPanel>
        <DemoOptionSelect
    label="Mask"
    onValueChange={(selectedValue) => {
      const selected = MASKS.find(({ value }) => value === selectedValue);
      if (selected) {
        setMask(selected.value);
        scroll.current?.scrollTo({ top: 0 });
      }
    }}
    options={MASKS}
    value={mask}
  />
      </DemoOptionsPanel>
    </div>;
}
export {
  ScrollImageRevealDemo as default,
  fullCanvas
};
