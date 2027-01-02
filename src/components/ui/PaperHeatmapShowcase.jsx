import React from 'react';
import PaperHeatmap from './PaperHeatmap';
import PaperShaderFrame from './PaperShaderFrame';

const PRESETS = {
  dark: {
    "image": "/images/cats/moon-cat.jpg",
    "colorBack": "#0A0A0A",
    "colors": [
      "#0A0A0A",
      "#262626",
      "#525252",
      "#007AFF",
      "#4DA3FF",
      "#E5E5E5",
      "#FFFFFF"
    ],
    "contour": 0.5,
    "innerGlow": 0.5,
    "outerGlow": 0.5
  },
  light: {
    "image": "/images/cats/moon-cat.jpg",
    "colorBack": "#FAFAFA",
    "colors": [
      "#FAFAFA",
      "#D4D4D4",
      "#737373",
      "#4DA3FF",
      "#007AFF",
      "#262626",
      "#0A0A0A"
    ],
    "contour": 0.5,
    "innerGlow": 0.5,
    "outerGlow": 0.5
  },
};

export default function PaperHeatmapShowcase() {
  return (
    <PaperShaderFrame animated={true}>
      {({ isPaused, theme }) => (
        <PaperHeatmap
          {...PRESETS[theme]}
          speed={isPaused ? 0 : 1} 
        />
      )}
    </PaperShaderFrame>
  );
}
