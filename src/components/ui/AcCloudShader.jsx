import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

const VERT = `#version 300 es
in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`;

const FRAG = `#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 outColor;
uniform float u_time;
uniform float u_dark;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p *= 2.03;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = v_uv * 2.4;
  float n = fbm(uv + vec2(u_time * 0.12, u_time * 0.05));
  float n2 = fbm(uv * 1.4 - vec2(u_time * 0.08, 0.0) + n);
  float base = mix(0.95, 0.08, u_dark);
  float cloud = mix(base, mix(0.76, 0.24, u_dark), smoothstep(0.25, 0.85, n2));
  outColor = vec4(cloud, cloud, cloud, 1.0);
}`;

/**
 * AcCloudShader — Raw WebGL2 layered fBm monochrome cloud drift shader
 * with automatic Canvas2D fallback and speed control.
 */
export default function AcCloudShader({
  speed = 1,
  children,
  className = '',
}) {
  const canvasRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    let rafId = 0;
    const start = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    };
    resize();
    window.addEventListener('resize', resize);

    const gl = canvas.getContext('webgl2');
    if (gl) {
      const compile = (type, src) => {
        const sh = gl.createShader(type);
        gl.shaderSource(sh, src);
        gl.compileShader(sh);
        return sh;
      };
      const prog = gl.createProgram();
      gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      gl.useProgram(prog);

      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
        gl.STATIC_DRAW
      );
      const loc = gl.getAttribLocation(prog, 'a_pos');
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

      const uTime = gl.getUniformLocation(prog, 'u_time');
      const uDark = gl.getUniformLocation(prog, 'u_dark');

      const render = (now) => {
        const isDark =
          document.documentElement.getAttribute('data-theme') === 'dark' ||
          document.documentElement.classList.contains('dark');
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform1f(uTime, reduceMotion ? 0 : ((now - start) / 1000) * speed);
        gl.uniform1f(uDark, isDark ? 1 : 0);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        if (!reduceMotion) rafId = requestAnimationFrame(render);
      };
      rafId = requestAnimationFrame(render);

      return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener('resize', resize);
      };
    }

    // Canvas2D fallback
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const draw2d = (now) => {
        const t = reduceMotion ? 0 : ((now - start) / 1000) * speed;
        const w = canvas.width;
        const h = canvas.height;
        ctx.clearRect(0, 0, w, h);
        for (let i = 0; i < 4; i++) {
          const x = w * (0.2 + 0.22 * i) + Math.sin(t * 0.4 + i) * 30;
          const y = h * (0.35 + (i % 2) * 0.25);
          const grad = ctx.createRadialGradient(x, y, 10, x, y, w * 0.35);
          grad.addColorStop(0, 'rgba(128,128,128,0.22)');
          grad.addColorStop(1, 'rgba(128,128,128,0)');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, w, h);
        }
        if (!reduceMotion) rafId = requestAnimationFrame(draw2d);
      };
      rafId = requestAnimationFrame(draw2d);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [speed, reduceMotion]);

  return (
    <div
      className={`relative flex w-full items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 ${className}`}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
      <div className="relative z-10 text-center">{children}</div>
    </div>
  );
}
