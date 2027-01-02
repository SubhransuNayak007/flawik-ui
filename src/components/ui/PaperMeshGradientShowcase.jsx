import React from 'react';
import PaperMeshGradient from './PaperMeshGradient';
import PaperShaderFrame from './PaperShaderFrame';

const PRESETS = {
  dark: {
    "colors": [
      "#0A0A0A",
      "#262626",
      "#007AFF",
      "#4DA3FF"
    ],
    "distortion": 0.8,
    "swirl": 0.1
  },
  light: {
    "colors": [
      "#FFFFFF",
      "#E5E5E5",
      "#4DA3FF",
      "#007AFF"
    ],
    "distortion": 0.8,
    "swirl": 0.1
  },
};

export default function PaperMeshGradientShowcase() {
  return (
    <PaperShaderFrame animated={true}>
      {({ isPaused, theme }) => (
        <PaperMeshGradient
          {...PRESETS[theme]}
          speed={isPaused ? 0 : 1} 
        />
      )}
    </PaperShaderFrame>
  );
}
