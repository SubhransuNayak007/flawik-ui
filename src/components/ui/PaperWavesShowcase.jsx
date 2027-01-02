import React from 'react';
import PaperWaves from './PaperWaves';
import PaperShaderFrame from './PaperShaderFrame';

const PRESETS = {
  dark: {
    "colorFront": "#007AFF",
    "colorBack": "#0A0A0A",
    "frequency": 0.5,
    "amplitude": 0.5,
    "spacing": 1.2
  },
  light: {
    "colorFront": "#007AFF",
    "colorBack": "#FAFAFA",
    "frequency": 0.5,
    "amplitude": 0.5,
    "spacing": 1.2
  },
};

export default function PaperWavesShowcase() {
  return (
    <PaperShaderFrame animated={false}>
      {({ theme }) => (
        <PaperWaves
          {...PRESETS[theme]}
          
        />
      )}
    </PaperShaderFrame>
  );
}
