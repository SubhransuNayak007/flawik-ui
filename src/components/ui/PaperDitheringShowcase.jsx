import React from 'react';
import PaperDithering from './PaperDithering';
import PaperShaderFrame from './PaperShaderFrame';

const PRESETS = {
  dark: {
    "colorBack": "#0A0A0A",
    "colorFront": "#007AFF",
    "shape": "sphere",
    "type": "4x4",
    "size": 2
  },
  light: {
    "colorBack": "#FAFAFA",
    "colorFront": "#007AFF",
    "shape": "sphere",
    "type": "4x4",
    "size": 2
  },
};

export default function PaperDitheringShowcase() {
  return (
    <PaperShaderFrame animated={true}>
      {({ isPaused, theme }) => (
        <PaperDithering
          {...PRESETS[theme]}
          speed={isPaused ? 0 : 1} 
        />
      )}
    </PaperShaderFrame>
  );
}
