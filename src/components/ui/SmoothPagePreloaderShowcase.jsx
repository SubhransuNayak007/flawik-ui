import React from "react";
"use client";
import PagePreloader, {
  PAGE_PRELOADER_VARIANTS
} from "./smooth/page-preloader";
import { useState } from "react";
import {
  DemoOptionButton,
  DemoOptionSelect,
  DemoOptionsPanel
} from "./smooth-examples/demo-options";
import { GALLERY_ART } from "./smooth-examples/shared/gallery-art";
const VARIANT_LABELS = {
  curtain: "Curtain",
  pixel: "Pixel",
  stairs: "Stairs",
  words: "Words"
};
const OPTIONS = PAGE_PRELOADER_VARIANTS.map((value) => ({
  label: VARIANT_LABELS[value],
  value
}));
const WORDS = ["Fieldwork", "Journal"];
const fullCanvas = true;
function PagePreloaderDemo() {
  const [variant, setVariant] = useState("words");
  const [run, setRun] = useState(0);
  const [playing, setPlaying] = useState(true);
  const replay = () => {
    setPlaying(true);
    setRun((id) => id + 1);
  };
  return <div className="relative w-full">
      <div className="relative isolate mx-auto h-[var(--demo-stage-height,100dvh)] in-[#poster-root]:h-80 w-full in-[#poster-root]:max-w-xl overflow-hidden bg-muted">
        <img
    {...GALLERY_ART.mirroredPeak}
    className="object-cover absolute inset-0 h-full w-full"
    loading="eager"
  />
        <PagePreloader
    background="bg-card"
    container
    duration={680}
    key={run}
    onComplete={() => setPlaying(false)}
    variant={variant}
    words={WORDS}
  />
      </div>
      <DemoOptionsPanel>
        <DemoOptionSelect
    label="Style"
    onValueChange={(selectedValue) => {
      const next = PAGE_PRELOADER_VARIANTS.find(
        (item) => item === selectedValue
      );
      if (next) {
        setVariant(next);
        replay();
      }
    }}
    options={OPTIONS}
    value={variant}
  />
        <DemoOptionButton disabled={playing} onClick={replay}>
          Replay
        </DemoOptionButton>
      </DemoOptionsPanel>
    </div>;
}
export {
  PagePreloaderDemo as default,
  fullCanvas
};
