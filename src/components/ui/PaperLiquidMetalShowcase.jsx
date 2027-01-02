import React from 'react';
import PaperLiquidMetal from './PaperLiquidMetal';
import PaperShaderFrame from './PaperShaderFrame';

const PRESETS = {
  dark: {
    "colorBack": "#0A0A0A",
    "colorTint": "#FFFFFF",
    "distortion": 0.07,
    "repetition": 2,
    "shape": "diamond"
  },
  light: {
    "colorBack": "#E5E5E5",
    "colorTint": "#FFFFFF",
    "distortion": 0.07,
    "repetition": 2,
    "shape": "diamond"
  },
};

export default function PaperLiquidMetalShowcase() {
  return (
    <PaperShaderFrame animated={true}>
      {({ isPaused, theme }) => (
        <PaperLiquidMetal
          {...PRESETS[theme]}
          speed={isPaused ? 0 : 1} 
        />
      )}
    </PaperShaderFrame>
  );
}
