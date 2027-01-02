import React from 'react';
import PaperSmokeRing from './PaperSmokeRing';
import PaperShaderFrame from './PaperShaderFrame';

const PRESETS = {
  dark: {
    "colorBack": "#0A0A0A",
    "colors": [
      "#FFFFFF",
      "#4DA3FF"
    ],
    "noiseScale": 3,
    "thickness": 0.65
  },
  light: {
    "colorBack": "#FAFAFA",
    "colors": [
      "#0A0A0A",
      "#007AFF"
    ],
    "noiseScale": 3,
    "thickness": 0.65
  },
};

export default function PaperSmokeRingShowcase() {
  return (
    <PaperShaderFrame animated={true}>
      {({ isPaused, theme }) => (
        <PaperSmokeRing
          {...PRESETS[theme]}
          speed={isPaused ? 0 : 0.5} 
        />
      )}
    </PaperShaderFrame>
  );
}
