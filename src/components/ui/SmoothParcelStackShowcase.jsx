import React from "react";
"use client";
import ParcelStack from "./smooth/parcel-stack";
import { useState } from "react";
import {
  DemoOptionButton,
  DemoOptionSelect,
  DemoOptionsPanel
} from "./smooth-examples/demo-options";
const fullCanvas = true;
const STUDIO_ROWS = [
  [
    { code: "MAD", front: "label", label: "STUDIO NORTH" },
    { sticker: { text: "FRAGILE" } },
    { front: "plain", sticker: "none" }
  ],
  [{}, { code: "CPH", front: "label" }],
  [{ sticker: { text: "AIR MAIL" } }]
];
const STYLES = [
  { label: "SmoothUI freight", value: "classic" },
  { label: "Studio North", value: "studio" }
];
function ParcelStackDemo() {
  const [style, setStyle] = useState("classic");
  const studio = style === "studio";
  return <ParcelStack
    cartonColor={studio ? "#c6c6c6" : void 0}
    className="h-[var(--demo-stage-height,30rem)] min-h-88"
    controls={({ nudge, reset }) => <DemoOptionsPanel>
          <DemoOptionSelect
      label="Artwork"
      onValueChange={(selectedValue) => setStyle(selectedValue)}
      options={STYLES}
      value={style}
    />
          <DemoOptionButton onClick={nudge}>Nudge a parcel</DemoOptionButton>
          <DemoOptionButton onClick={reset}>Rebuild stack</DemoOptionButton>
        </DemoOptionsPanel>}
    rows={studio ? STUDIO_ROWS : void 0}
  />;
}
export {
  ParcelStackDemo as default,
  fullCanvas
};
