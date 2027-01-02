import React from 'react';
import RbShaderStage from './RbShaderStage';

const FRAG = `
precision mediump float;
uniform float uTime;
uniform vec2 uResolution;
uniform vec3 uAccent;
varying vec2 vUv;

void main() {
  vec2 uv = vUv * 2.0 - 1.0;
  uv.x *= uResolution.x / max(uResolution.y, 1.0);
  float offset = sin(uv.y * 9.0 + uTime * 7.0) * 0.08 + sin(uv.y * 23.0 - uTime * 11.0) * 0.03;
  float bolt = 0.025 / max(abs(uv.x - offset), 0.004);
  vec3 col = vec3(0.04) + uAccent * clamp(bolt * 0.55, 0.0, 1.0) + vec3(clamp(bolt * 0.25, 0.0, 1.0));
  gl_FragColor = vec4(col, 1.0);
}
`;

export default function RbLightning({ className = '' }) {
  return (
    <RbShaderStage
      fragmentShader={FRAG}
      ariaLabel="Lightning arc shader"
      className={`h-[200px] w-full rounded-[24px] border border-[var(--border)] ${className}`}
    />
  );
}
