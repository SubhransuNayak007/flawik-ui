import React from 'react';
import RbShaderStage from './RbShaderStage';

const FRAG = `
precision mediump float;
uniform float uTime;
uniform vec3 uAccent;
varying vec2 vUv;

void main() {
  float n = sin(vUv.x * 6.0 + uTime * 0.4) * cos(vUv.y * 5.0 - uTime * 0.35);
  float veil = 0.08 + 0.10 * (0.5 + 0.5 * n);
  vec3 col = vec3(veil) + uAccent * (0.08 * max(0.0, n));
  gl_FragColor = vec4(col, 1.0);
}
`;

export default function RbDarkVeil({ className = '' }) {
  return (
    <RbShaderStage
      fragmentShader={FRAG}
      ariaLabel="Dark veil shader"
      className={`h-[200px] w-full rounded-[24px] border border-[var(--border)] ${className}`}
    />
  );
}
