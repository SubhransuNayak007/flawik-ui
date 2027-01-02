import React from 'react';
import PaperPulsingBorder from './PaperPulsingBorder';
import PaperShaderFrame from './PaperShaderFrame';

const PRESETS = {
  dark: {
    "colorBack": "#0A0A0A",
    "colors": [
      "#007AFF",
      "#4DA3FF",
      "#FFFFFF"
    ],
    "roundness": 0.25,
    "thickness": 0.1,
    "bloom": 0.25
  },
  light: {
    "colorBack": "#FAFAFA",
    "colors": [
      "#007AFF",
      "#4DA3FF",
      "#0A0A0A"
    ],
    "roundness": 0.25,
    "thickness": 0.1,
    "bloom": 0.25
  },
};

export default function PaperPulsingBorderShowcase() {
  return (
    <PaperShaderFrame animated={true}>
      {({ isPaused, theme }) => (
        <PaperPulsingBorder
          {...PRESETS[theme]}
          speed={isPaused ? 0 : 1} 
        />
      )}
    </PaperShaderFrame>
  );
}
