import React from "react";
"use client";
import WaveShift from "./smooth/wave-shift";
import { useState } from "react";
import { preload } from "react-dom";
import { DemoOptionSelect, DemoOptionsPanel } from "./smooth-examples/demo-options";
import { GALLERY_ART } from "./smooth-examples/shared/gallery-art";
const directions = [
  { label: "Up", value: "up" },
  { label: "Right", value: "right" },
  { label: "Center", value: "center" }
];
const fullCanvas = true;
function WaveShiftDemo() {
  const [direction, setDirection] = useState("up");
  const [on, setOn] = useState(false);
  const scene = on ? GALLERY_ART.shoreFoam : GALLERY_ART.glacierFace;
  preload(GALLERY_ART.shoreFoam.src, { as: "image" });
  preload(GALLERY_ART.glacierFace.src, { as: "image" });
  return <div className="grid min-h-[var(--demo-stage-height,20rem)] w-full min-w-0 grid-cols-[minmax(0,1fr)] place-items-center px-6 py-7">
      <button
    aria-label="Switch coastline"
    aria-pressed={on}
    className="focus-ring block w-full max-w-lg cursor-pointer rounded-2xl outline-none"
    onClick={() => setOn((value) => !value)}
    type="button"
  >
        <WaveShift
    className="aspect-video rounded-2xl"
    direction={direction}
    scene={Number(on)}
  >
          <img
    alt={scene.alt}
    className="size-full object-cover"
    draggable={false}
    height={560}
    loading="eager"
    src={scene.src}
    width={900}
  />
        </WaveShift>
      </button>
      <DemoOptionsPanel>
        <DemoOptionSelect
    label="Direction"
    onValueChange={(selectedValue) => {
      const next = directions.find(
        ({ value }) => value === selectedValue
      );
      if (next) {
        setDirection(next.value);
      }
    }}
    options={directions}
    value={direction ?? "up"}
  />
      </DemoOptionsPanel>
    </div>;
}
export {
  WaveShiftDemo as default,
  fullCanvas
};
