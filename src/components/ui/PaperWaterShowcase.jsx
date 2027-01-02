import React from 'react';
import PaperWater from './PaperWater';
import PaperShaderFrame from './PaperShaderFrame';

const PRESETS = {
  dark: {
    "image": "/images/arch/vase.jpg",
    "colorBack": "#0A0A0A",
    "colorHighlight": "#FFFFFF",
    "highlights": 0.07,
    "waves": 0.3,
    "caustic": 0.1
  },
  light: {
    "image": "/images/arch/vase.jpg",
    "colorBack": "#E5E5E5",
    "colorHighlight": "#FFFFFF",
    "highlights": 0.07,
    "waves": 0.3,
    "caustic": 0.1
  },
};

export default function PaperWaterShowcase() {
  return (
    <PaperShaderFrame animated={true}>
      {({ isPaused, theme }) => (
        <PaperWater
          {...PRESETS[theme]}
          speed={isPaused ? 0 : 1} 
        />
      )}
    </PaperShaderFrame>
  );
}
