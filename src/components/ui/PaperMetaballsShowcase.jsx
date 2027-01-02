import React from 'react';
import PaperMetaballs from './PaperMetaballs';
import PaperShaderFrame from './PaperShaderFrame';

const PRESETS = {
  dark: {
    "colorBack": "#0A0A0A",
    "colors": [
      "#FFFFFF",
      "#A3A3A3",
      "#007AFF",
      "#4DA3FF",
      "#262626"
    ],
    "count": 10,
    "size": 0.83
  },
  light: {
    "colorBack": "#FAFAFA",
    "colors": [
      "#0A0A0A",
      "#525252",
      "#007AFF",
      "#4DA3FF",
      "#D4D4D4"
    ],
    "count": 10,
    "size": 0.83
  },
};

export default function PaperMetaballsShowcase() {
  return (
    <PaperShaderFrame animated={true}>
      {({ isPaused, theme }) => (
        <PaperMetaballs
          {...PRESETS[theme]}
          speed={isPaused ? 0 : 1} 
        />
      )}
    </PaperShaderFrame>
  );
}
