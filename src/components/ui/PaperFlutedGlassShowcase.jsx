import React from 'react';
import PaperFlutedGlass from './PaperFlutedGlass';
import PaperShaderFrame from './PaperShaderFrame';

const PRESETS = {
  dark: {
    "image": "/images/arch/vase.jpg",
    "colorBack": "#0A0A0A",
    "colorShadow": "#000000",
    "colorHighlight": "#FFFFFF",
    "size": 0.5,
    "distortion": 0.5,
    "distortionShape": "prism",
    "shape": "lines"
  },
  light: {
    "image": "/images/arch/vase.jpg",
    "colorBack": "#FAFAFA",
    "colorShadow": "#262626",
    "colorHighlight": "#FFFFFF",
    "size": 0.5,
    "distortion": 0.5,
    "distortionShape": "prism",
    "shape": "lines"
  },
};

export default function PaperFlutedGlassShowcase() {
  return (
    <PaperShaderFrame animated={false}>
      {({ theme }) => (
        <PaperFlutedGlass
          {...PRESETS[theme]}
          
        />
      )}
    </PaperShaderFrame>
  );
}
