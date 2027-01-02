import React from 'react';
import PaperStaticRadialGradient from './PaperStaticRadialGradient';
import PaperShaderFrame from './PaperShaderFrame';

const PRESETS = {
  dark: {
    "colorBack": "#0A0A0A",
    "colors": [
      "#007AFF",
      "#4DA3FF",
      "#FFFFFF"
    ],
    "radius": 0.8,
    "focalDistance": 0.99,
    "falloff": 0.24
  },
  light: {
    "colorBack": "#FAFAFA",
    "colors": [
      "#007AFF",
      "#4DA3FF",
      "#0A0A0A"
    ],
    "radius": 0.8,
    "focalDistance": 0.99,
    "falloff": 0.24
  },
};

export default function PaperStaticRadialGradientShowcase() {
  return (
    <PaperShaderFrame animated={false}>
      {({ theme }) => (
        <PaperStaticRadialGradient
          {...PRESETS[theme]}
          
        />
      )}
    </PaperShaderFrame>
  );
}
