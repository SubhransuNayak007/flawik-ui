import React from 'react';
import AnimataShaderSurface from './AnimataShaderSurface';

const DEMO_FRAGMENT = `
void main() {
  vec2 uv = imageUv(gl_FragCoord.xy);
  vec3 col = texture(uImage, uv).rgb;
  float g = luma(col);
  outColor = vec4(mix(vec3(g), col, 0.25 + 0.75 * uIntro), 1.0);
}
`;

export default function AnimataShaderSurfaceShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <AnimataShaderSurface
        src="/images/cats/moon-cat.jpg"
        alt="Shader surface preview"
        fragment={DEMO_FRAGMENT}
        className="h-64 w-64 rounded-2xl border border-[var(--border)] object-cover"
      />
    </div>
  );
}
