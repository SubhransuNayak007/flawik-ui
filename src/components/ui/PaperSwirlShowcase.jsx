import React from 'react';
import PaperSwirl from './PaperSwirl';
import PaperShaderFrame from './PaperShaderFrame';

const PRESETS = {
  dark: {
    "colorBack": "#0A0A0A",
    "colors": [
      "#FFFFFF",
      "#4DA3FF",
      "#262626"
    ],
    "bandCount": 4,
    "twist": 0.1
  },
  light: {
    "colorBack": "#FAFAFA",
    "colors": [
      "#0A0A0A",
      "#007AFF",
      "#D4D4D4"
    ],
    "bandCount": 4,
    "twist": 0.1
  },
};

export default function PaperSwirlShowcase() {
  return (
    <PaperShaderFrame animated={true}>
      {({ isPaused, theme }) => (
        <PaperSwirl
          {...PRESETS[theme]}
          speed={isPaused ? 0 : 0.32} 
        />
      )}
    </PaperShaderFrame>
  );
}
