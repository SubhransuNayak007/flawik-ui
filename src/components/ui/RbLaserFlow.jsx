import React from 'react';
import RbShaderStage from './RbShaderStage';

const FRAG = `
precision mediump float;
uniform float uTime;
uniform vec3 uAccent;
varying vec2 vUv;

void main() {
  float beam = exp(-abs(vUv.y - 0.5) * 14.0);
  float flow = 0.5 + 0.5 * sin(vUv.x * 16.0 - uTime * 5.0);
  float mist = exp(-abs(vUv.y - 0.5) * 4.5) * (0.4 + 0.4 * flow);
  vec3 col = vec3(0.05) + uAccent * mist + vec3(beam * 0.9);
  gl_FragColor = vec4(col, 1.0);
}
`;

export default function RbLaserFlow({ className = '' }) {
  return (
    <RbShaderStage
      fragmentShader={FRAG}
      ariaLabel="Laser flow shader"
      className={`h-[200px] w-full rounded-[24px] border border-[var(--border)] ${className}`}
    />
  );
}
