import React from 'react';
import PaperDotGrid from './PaperDotGrid';
import PaperShaderFrame from './PaperShaderFrame';

const PRESETS = {
  dark: {
    "colorBack": "#0A0A0A",
    "colorFill": "#FFFFFF",
    "colorStroke": "#007AFF",
    "size": 2,
    "gapX": 32,
    "gapY": 32,
    "shape": "circle"
  },
  light: {
    "colorBack": "#FAFAFA",
    "colorFill": "#0A0A0A",
    "colorStroke": "#007AFF",
    "size": 2,
    "gapX": 32,
    "gapY": 32,
    "shape": "circle"
  },
};

export default function PaperDotGridShowcase() {
  return (
    <PaperShaderFrame animated={false}>
      {({ theme }) => (
        <PaperDotGrid
          {...PRESETS[theme]}
          
        />
      )}
    </PaperShaderFrame>
  );
}
