import React from 'react';
import PaperGodRays from './PaperGodRays';
import PaperShaderFrame from './PaperShaderFrame';

const PRESETS = {
  dark: {
    "colorBack": "#0A0A0A",
    "colorBloom": "#007AFF",
    "colors": [
      "#007AFF",
      "#4DA3FF",
      "#FFFFFF",
      "#737373"
    ],
    "density": 0.3,
    "intensity": 0.8,
    "bloom": 0.4
  },
  light: {
    "colorBack": "#FAFAFA",
    "colorBloom": "#4DA3FF",
    "colors": [
      "#007AFF",
      "#4DA3FF",
      "#0A0A0A",
      "#737373"
    ],
    "density": 0.3,
    "intensity": 0.8,
    "bloom": 0.4
  },
};

export default function PaperGodRaysShowcase() {
  return (
    <PaperShaderFrame animated={true}>
      {({ isPaused, theme }) => (
        <PaperGodRays
          {...PRESETS[theme]}
          speed={isPaused ? 0 : 0.75} 
        />
      )}
    </PaperShaderFrame>
  );
}
