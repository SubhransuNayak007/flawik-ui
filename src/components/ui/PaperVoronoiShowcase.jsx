import React from 'react';
import PaperVoronoi from './PaperVoronoi';
import PaperShaderFrame from './PaperShaderFrame';

const PRESETS = {
  dark: {
    "colors": [
      "#007AFF",
      "#FFFFFF"
    ],
    "colorGlow": "#FFFFFF",
    "colorGap": "#0A0A0A",
    "distortion": 0.4,
    "gap": 0.04
  },
  light: {
    "colors": [
      "#007AFF",
      "#0A0A0A"
    ],
    "colorGlow": "#4DA3FF",
    "colorGap": "#FAFAFA",
    "distortion": 0.4,
    "gap": 0.04
  },
};

export default function PaperVoronoiShowcase() {
  return (
    <PaperShaderFrame animated={true}>
      {({ isPaused, theme }) => (
        <PaperVoronoi
          {...PRESETS[theme]}
          speed={isPaused ? 0 : 0.5} 
        />
      )}
    </PaperShaderFrame>
  );
}
