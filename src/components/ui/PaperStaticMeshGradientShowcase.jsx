import React from 'react';
import PaperStaticMeshGradient from './PaperStaticMeshGradient';
import PaperShaderFrame from './PaperShaderFrame';

const PRESETS = {
  dark: {
    "colors": [
      "#0A0A0A",
      "#262626",
      "#007AFF",
      "#FFFFFF"
    ],
    "positions": 2,
    "mixing": 0.69
  },
  light: {
    "colors": [
      "#FFFFFF",
      "#E5E5E5",
      "#4DA3FF",
      "#0A0A0A"
    ],
    "positions": 2,
    "mixing": 0.69
  },
};

export default function PaperStaticMeshGradientShowcase() {
  return (
    <PaperShaderFrame animated={false}>
      {({ theme }) => (
        <PaperStaticMeshGradient
          {...PRESETS[theme]}
          
        />
      )}
    </PaperShaderFrame>
  );
}
