import React from 'react';
import PaperSpiral from './PaperSpiral';
import PaperShaderFrame from './PaperShaderFrame';

const PRESETS = {
  dark: {
    "colorBack": "#0A0A0A",
    "colorFront": "#4DA3FF",
    "density": 1,
    "strokeWidth": 0.5
  },
  light: {
    "colorBack": "#FAFAFA",
    "colorFront": "#007AFF",
    "density": 1,
    "strokeWidth": 0.5
  },
};

export default function PaperSpiralShowcase() {
  return (
    <PaperShaderFrame animated={true}>
      {({ isPaused, theme }) => (
        <PaperSpiral
          {...PRESETS[theme]}
          speed={isPaused ? 0 : 1} 
        />
      )}
    </PaperShaderFrame>
  );
}
