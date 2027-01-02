import React from 'react';
import RbShaderStage from './RbShaderStage';

const FRAG = `
precision mediump float;
uniform float uTime;
uniform float uDark;
uniform vec3 uAccent;
varying vec2 vUv;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

void main() {
  float g = 0.5 + 0.5 * sin(vUv.x * 3.0 + uTime * 0.5) * cos(vUv.y * 2.5 - uTime * 0.4);
  float grain = (hash(vUv * 400.0 + fract(uTime)) - 0.5) * 0.08;
  float bg = uDark > 0.5 ? 0.06 : 0.96;
  vec3 col = mix(vec3(bg), uAccent, g * 0.45) + vec3(grain);
  gl_FragColor = vec4(col, 1.0);
}
`;

export default function RbGrainient({ className = '' }) {
  return (
    <RbShaderStage
      fragmentShader={FRAG}
      ariaLabel="Grainy gradient shader"
      className={`h-[200px] w-full rounded-[24px] border border-[var(--border)] ${className}`}
    />
  );
}
