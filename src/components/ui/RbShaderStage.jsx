import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

const DEFAULT_VERT = `
attribute vec2 aPosition;
varying vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

/**
 * Shared WebGL fragment shader stage with DPR scaling, IntersectionObserver pause,
 * reduced-motion freeze, pointer tracking, and theme-aware monochrome + accent uniforms.
 */
export default function RbShaderStage({
  fragmentShader,
  uniforms = {},
  className = '',
  style,
  ariaLabel = 'Interactive shader stage',
  children,
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5, down: 0 });
  const uniformsRef = useRef(uniforms);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    uniformsRef.current = uniforms;
  }, [uniforms]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const gl = canvas.getContext('webgl', { antialias: true, alpha: true });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, DEFAULT_VERT);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, fragmentShader);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'aPosition');
    const timeLoc = gl.getUniformLocation(program, 'uTime');
    const resLoc = gl.getUniformLocation(program, 'uResolution');
    const ptrLoc = gl.getUniformLocation(program, 'uPointer');
    const darkLoc = gl.getUniformLocation(program, 'uDark');
    const accentLoc = gl.getUniformLocation(program, 'uAccent');

    let width = 1;
    let height = 1;
    let visible = true;
    let rafId = 0;
    const startTime = performance.now();

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width * dpr));
      height = Math.max(1, Math.floor(rect.height * dpr));
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries.some((e) => e.isIntersecting);
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const render = (now) => {
      if (visible) {
        const isDark =
          document.documentElement.dataset.theme === 'dark' ||
          document.documentElement.classList.contains('dark');
        gl.useProgram(program);
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.enableVertexAttribArray(posLoc);
        gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

        if (timeLoc) gl.uniform1f(timeLoc, reducedMotion ? 0 : (now - startTime) / 1000);
        if (resLoc) gl.uniform2f(resLoc, width, height);
        if (ptrLoc) gl.uniform3f(ptrLoc, pointerRef.current.x, pointerRef.current.y, pointerRef.current.down);
        if (darkLoc) gl.uniform1f(darkLoc, isDark ? 1.0 : 0.0);
        if (accentLoc) {
          gl.uniform3f(
            accentLoc,
            isDark ? 0.302 : 0.0,
            isDark ? 0.639 : 0.478,
            1.0
          );
        }

        const extra = uniformsRef.current;
        for (const [key, val] of Object.entries(extra)) {
          const loc = gl.getUniformLocation(program, key);
          if (!loc) continue;
          if (typeof val === 'number') gl.uniform1f(loc, val);
          else if (Array.isArray(val) && val.length === 2) gl.uniform2f(loc, val[0], val[1]);
          else if (Array.isArray(val) && val.length === 3) gl.uniform3f(loc, val[0], val[1], val[2]);
        }

        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }
      if (!reducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    if (reducedMotion) {
      render(performance.now());
    } else {
      rafId = requestAnimationFrame(render);
    }

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buffer);
    };
  }, [fragmentShader, reducedMotion]);

  const handlePointerMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    pointerRef.current.x = rect.width > 0 ? (e.clientX - rect.left) / rect.width : 0.5;
    pointerRef.current.y = rect.height > 0 ? 1 - (e.clientY - rect.top) / rect.height : 0.5;
  };

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label={ariaLabel}
      onPointerMove={handlePointerMove}
      onPointerDown={() => {
        pointerRef.current.down = 1;
      }}
      onPointerUp={() => {
        pointerRef.current.down = 0;
      }}
      onPointerLeave={() => {
        pointerRef.current.down = 0;
      }}
      className={`relative overflow-hidden ${className}`}
      style={style}
    >
      <canvas
        ref={canvasRef}
        className="pointer-events-none block h-full w-full"
        aria-hidden="true"
      />
      {children}
    </div>
  );
}
