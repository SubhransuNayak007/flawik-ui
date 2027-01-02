import React from "react";
"use client";
import Orb from "./smooth/orb";
const PRESETS = {
  bloom: {
    aberration: 0.8,
    blobScale: 3,
    colors: ["#838383", "#f1f1f1"],
    inner: 0.38,
    rim: 1.3
  },
  drop: {
    aberration: 0.2,
    blobScale: 2.4,
    colors: ["#4e4e4e", "#b8b8b8"],
    glow: 0.55,
    grain: 0.2,
    rim: 1.1,
    turbulence: 0.55,
    wobble: 0.8
  },
  ember: {
    blobScale: 4.2,
    colors: ["#575757", "#d1d1d1"],
    flow: 0.85,
    inner: 0.7,
    rim: 0.6,
    shading: 0,
    specular: 0.1,
    turbulence: 0.6
  },
  glass: {
    blobScale: 1.7,
    colors: ["#1b1b1b", "#5f5f5f", "#b8b8b8", "#f7f7f7"],
    contrast: 1.2,
    inner: 0.22,
    iridescence: 0.5,
    rim: 2,
    specular: 0.7
  }
};
const PresetScene = ({ preset }) => <div
  aria-label={`Orb, ${preset} preset`}
  className="flex items-center justify-center"
  role="img"
>
    <Orb {...PRESETS[preset]} size="min(280px, 86vw)" />
  </div>;
const BloomDemo = () => <PresetScene preset="bloom" />;
const GlassDemo = () => <PresetScene preset="glass" />;
const EmberDemo = () => <PresetScene preset="ember" />;
const DropDemo = () => <PresetScene preset="drop" />;
const demoScenes = {
  Bloom: BloomDemo,
  Drop: DropDemo,
  Ember: EmberDemo,
  Features: BloomDemo,
  Glass: GlassDemo
};
function OrbDemo() {
  return <BloomDemo />;
}
export {
  OrbDemo as default,
  demoScenes
};
