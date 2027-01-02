import React from 'react';
import RbShaderStage from './RbShaderStage';

const FRAG = `
precision mediump float;
uniform float uTime;
uniform vec2 uResolution;
uniform vec3 uAccent;
varying vec2 vUv;

void main() {
  vec2 uv = vUv;
  float x = abs(uv.x - 0.5 + sin(uv.y * 3.0 + uTime * 0.7) * 0.04);
  float core = exp(-x * 18.0);
  float glow = exp(-x * 5.0) * 0.45;
  vec3 col = vec3(0.04, 0.04, 0.04) + uAccent * glow + vec3(core);
  gl_FragColor = vec4(col, 1.0);
}
`;

export default function RbLightPillar({ className = '' }) {
  return (
    <RbShaderStage
      fragmentShader={FRAG}
      ariaLabel="Light pillar shader"
      className={`h-[200px] w-full rounded-[24px] border border-[var(--border)] ${className}`}
    />
  );
}
