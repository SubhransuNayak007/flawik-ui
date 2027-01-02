import React from 'react';
import PaperImageDithering from './PaperImageDithering';
import PaperShaderFrame from './PaperShaderFrame';

const PRESETS = {
  dark: {
    "image": "/images/cats/moon-cat.jpg",
    "colorFront": "#4DA3FF",
    "colorBack": "#0A0A0A",
    "colorHighlight": "#FFFFFF",
    "type": "8x8",
    "size": 2,
    "colorSteps": 2
  },
  light: {
    "image": "/images/cats/moon-cat.jpg",
    "colorFront": "#007AFF",
    "colorBack": "#FAFAFA",
    "colorHighlight": "#0A0A0A",
    "type": "8x8",
    "size": 2,
    "colorSteps": 2
  },
};

export default function PaperImageDitheringShowcase() {
  return (
    <PaperShaderFrame animated={false}>
      {({ theme }) => (
        <PaperImageDithering
          {...PRESETS[theme]}
          
        />
      )}
    </PaperShaderFrame>
  );
}
