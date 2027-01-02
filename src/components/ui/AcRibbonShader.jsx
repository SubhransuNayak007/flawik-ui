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
uniform vec3 u_accent;

void main() {
  vec2 uv = v_uv;
  float w1 = sin(uv.x * 7.0 + u_time * 0.9 + sin(uv.y * 4.0) * 0.8);
  float w2 = cos(uv.x * 5.0 - u_time * 0.7 + uv.y * 6.0);
  float ribbon = smoothstep(0.08, 0.0, abs(uv.y - 0.5 + w1 * 0.14 + w2 * 0.07));
  float ghost = smoothstep(0.18, 0.0, abs(uv.y - 0.5 - w2 * 0.12));

  float bg = mix(0.97, 0.06, u_dark);
  float grey = mix(bg, mix(0.75, 0.25, u_dark), ghost * 0.55);

  vec3 baseCol = vec3(grey, grey, grey);
  vec3 col = mix(baseCol, u_accent, ribbon * 0.72);
  outColor = vec4(col, 1.0);
}`;

/**
 * AcRibbonShader — Raw WebGL2 flowing silk-ribbon interference field in pure
 * greyscale + single blue accent, with Canvas2D fallback.
 */
export default function AcRibbonShader({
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
      const uAccent = gl.getUniformLocation(prog, 'u_accent');

      const parseHexRgb = (hex) => {
        const clean = hex.replace('#', '').trim();
        if (clean.length === 6) {
          return [
            parseInt(clean.slice(0, 2), 16) / 255,
            parseInt(clean.slice(2, 4), 16) / 255,
            parseInt(clean.slice(4, 6), 16) / 255,
          ];
        }
        return [0, 122 / 255, 1];
      };

      const render = (now) => {
        const isDark =
          document.documentElement.getAttribute('data-theme') === 'dark' ||
          document.documentElement.classList.contains('dark');
        const accentHex =
          getComputedStyle(canvas).getPropertyValue('--component-accent').trim() || '#007aff';
        const [ar, ag, ab] = parseHexRgb(accentHex);
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform1f(uTime, reduceMotion ? 0 : ((now - start) / 1000) * speed);
        gl.uniform1f(uDark, isDark ? 1 : 0);
        gl.uniform3f(uAccent, ar, ag, ab);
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
      const accent =
        getComputedStyle(canvas).getPropertyValue('--component-accent').trim() || '#007aff';
      const draw2d = (now) => {
        const t = reduceMotion ? 0 : ((now - start) / 1000) * speed;
        const w = canvas.width;
        const h = canvas.height;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = accent;
        ctx.lineWidth = 4;
        ctx.beginPath();
        for (let x = 0; x <= w; x += 8) {
          const y = h * 0.5 + Math.sin(x * 0.015 + t) * 28;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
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
