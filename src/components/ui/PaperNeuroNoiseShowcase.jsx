import React from 'react';
import PaperNeuroNoise from './PaperNeuroNoise';
import PaperShaderFrame from './PaperShaderFrame';

const PRESETS = {
  dark: {
    "colorFront": "#FFFFFF",
    "colorMid": "#007AFF",
    "colorBack": "#0A0A0A",
    "brightness": 0.05,
    "contrast": 0.3
  },
  light: {
    "colorFront": "#0A0A0A",
    "colorMid": "#4DA3FF",
    "colorBack": "#FAFAFA",
    "brightness": 0.05,
    "contrast": 0.3
  },
};

export default function PaperNeuroNoiseShowcase() {
  return (
    <PaperShaderFrame animated={true}>
      {({ isPaused, theme }) => (
        <PaperNeuroNoise
          {...PRESETS[theme]}
          speed={isPaused ? 0 : 1} 
        />
      )}
    </PaperShaderFrame>
  );
}
