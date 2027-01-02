import React from 'react';
import PaperPerlinNoise from './PaperPerlinNoise';
import PaperShaderFrame from './PaperShaderFrame';

const PRESETS = {
  dark: {
    "colorBack": "#0A0A0A",
    "colorFront": "#4DA3FF",
    "proportion": 0.35,
    "softness": 0.1
  },
  light: {
    "colorBack": "#FAFAFA",
    "colorFront": "#007AFF",
    "proportion": 0.35,
    "softness": 0.1
  },
};

export default function PaperPerlinNoiseShowcase() {
  return (
    <PaperShaderFrame animated={true}>
      {({ isPaused, theme }) => (
        <PaperPerlinNoise
          {...PRESETS[theme]}
          speed={isPaused ? 0 : 0.5} 
        />
      )}
    </PaperShaderFrame>
  );
}
