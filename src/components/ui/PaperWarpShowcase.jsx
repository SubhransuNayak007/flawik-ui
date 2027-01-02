import React from 'react';
import PaperWarp from './PaperWarp';
import PaperShaderFrame from './PaperShaderFrame';

const PRESETS = {
  dark: {
    "colors": [
      "#0A0A0A",
      "#007AFF",
      "#171717",
      "#4DA3FF"
    ],
    "proportion": 0.45,
    "softness": 1,
    "distortion": 0.25,
    "swirl": 0.8,
    "shape": "checks"
  },
  light: {
    "colors": [
      "#FFFFFF",
      "#007AFF",
      "#E5E5E5",
      "#4DA3FF"
    ],
    "proportion": 0.45,
    "softness": 1,
    "distortion": 0.25,
    "swirl": 0.8,
    "shape": "checks"
  },
};

export default function PaperWarpShowcase() {
  return (
    <PaperShaderFrame animated={true}>
      {({ isPaused, theme }) => (
        <PaperWarp
          {...PRESETS[theme]}
          speed={isPaused ? 0 : 1} 
        />
      )}
    </PaperShaderFrame>
  );
}
