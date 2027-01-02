import React from 'react';
import PaperSimplexNoise from './PaperSimplexNoise';
import PaperShaderFrame from './PaperShaderFrame';

const PRESETS = {
  dark: {
    "colors": [
      "#0A0A0A",
      "#262626",
      "#737373",
      "#007AFF",
      "#FFFFFF"
    ],
    "stepsPerColor": 2,
    "softness": 0
  },
  light: {
    "colors": [
      "#FFFFFF",
      "#E5E5E5",
      "#A3A3A3",
      "#4DA3FF",
      "#0A0A0A"
    ],
    "stepsPerColor": 2,
    "softness": 0
  },
};

export default function PaperSimplexNoiseShowcase() {
  return (
    <PaperShaderFrame animated={true}>
      {({ isPaused, theme }) => (
        <PaperSimplexNoise
          {...PRESETS[theme]}
          speed={isPaused ? 0 : 0.5} 
        />
      )}
    </PaperShaderFrame>
  );
}
