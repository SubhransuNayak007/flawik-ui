import React from 'react';
import PaperGrainGradient from './PaperGrainGradient';
import PaperShaderFrame from './PaperShaderFrame';

const PRESETS = {
  dark: {
    "colorBack": "#0A0A0A",
    "colors": [
      "#007AFF",
      "#4DA3FF",
      "#FFFFFF",
      "#262626"
    ],
    "softness": 0.5,
    "intensity": 0.5,
    "noise": 0.25,
    "shape": "corners"
  },
  light: {
    "colorBack": "#FAFAFA",
    "colors": [
      "#007AFF",
      "#4DA3FF",
      "#0A0A0A",
      "#D4D4D4"
    ],
    "softness": 0.5,
    "intensity": 0.5,
    "noise": 0.25,
    "shape": "corners"
  },
};

export default function PaperGrainGradientShowcase() {
  return (
    <PaperShaderFrame animated={true}>
      {({ isPaused, theme }) => (
        <PaperGrainGradient
          {...PRESETS[theme]}
          speed={isPaused ? 0 : 1} 
        />
      )}
    </PaperShaderFrame>
  );
}
