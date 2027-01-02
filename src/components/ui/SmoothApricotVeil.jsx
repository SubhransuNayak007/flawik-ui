import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef } from 'react';

const vertex = `#version 300 es
void main(){
 vec2 p=vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
 gl_Position=vec4(p*2.-1.,0.,1.);
}`;

const library = `#version 300 es
precision highp float;
uniform vec2 size;
uniform vec2 pointer;
uniform float time;
uniform float amount;
uniform float grain;
out vec4 pixel;
float sat(float v){return clamp(v,0.,1.);}
float hash(vec2 p){
 vec3 h=fract(p.xyx*vec3(.1031,.103,.0973));
 h+=dot(h,h.yzx+33.33);
 return fract((h.x+h.y)*h.z);
}
vec3 paint(vec2 uv);
void main(){
 vec2 uv=gl_FragCoord.xy/size;
 vec3 color=paint(uv);
 float dust=hash(gl_FragCoord.xy)-.5;
 pixel=vec4(clamp(color+dust*grain*.19,0.,1.),1.);
}
`;

// Monochrome + single blue accent (#007AFF) veil shader
const shader = `
vec3 paint(vec2 uv){
vec2 p=(uv-.5)*size/min(size.x,size.y);
float t=time*.52;
p-=pointer*.18;
vec2 q=p;
for(int j=0;j<3;j++){
float a=float(j);
q+=.113*vec2(sin(4.7*q.y+t*.68+a*2.),cos(q.x*5.-t*.79+a*.9));
}
float f=q.x+.145*sin(5.*q.y+1.7+t*.74)+.05*cos(q.y*9.+t);
float r=exp(-pow(abs(f+.14)*8.,1.62));
float s=exp(-pow(abs(f-.48)*7.,1.35));
float v=exp(-pow(abs(q.y+.31+q.x*.42)*6.,1.58));
float fade=1.-smoothstep(-.32,.36,p.y);
vec3 base=vec3(.96,.96,.96);
vec3 blue=vec3(0.,.478,1.);
vec3 slate=vec3(.82,.82,.82);
vec3 col=mix(base,slate,sat((.73*r+.66*v+.14)*fade*amount));
return mix(col,blue,sat(.45*s*fade*amount));
}
`;

const cx = (...args) => args.filter(Boolean).join(' ');

/**
 * SmoothApricotVeil — flowing monochrome-and-blue WebGL curtain backdrop.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothApricotVeil({
  children,
  className,
  warmth = 1,
  grain = 0.23,
  interactive = true,
  paused = false,
  speed = 1,
  ...props
}) {
  const reduced = Boolean(useReducedMotion());
  const canvasRef = useRef(null);
  const amount = Math.min(1.75, Math.max(0.25, warmth));

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement?.parentElement;
    if (!(canvas && host)) return;
    const gl = canvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
      powerPreference: 'low-power',
    });
    if (!gl) return;

    const program = gl.createProgram();
    if (!program) return;
    for (const type of [gl.VERTEX_SHADER, gl.FRAGMENT_SHADER]) {
      const sh = gl.createShader(type);
      if (!sh) {
        gl.deleteProgram(program);
        return;
      }
      gl.shaderSource(sh, type === gl.VERTEX_SHADER ? vertex : library + shader);
      gl.compileShader(sh);
      gl.attachShader(program, sh);
      gl.deleteShader(sh);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    gl.useProgram(program);
    const uSize = gl.getUniformLocation(program, 'size');
    const uPointer = gl.getUniformLocation(program, 'pointer');
    const uTime = gl.getUniformLocation(program, 'time');
    const uAmount = gl.getUniformLocation(program, 'amount');
    const uGrain = gl.getUniformLocation(program, 'grain');

    let disposed = false;
    let visible = true;
    let frame = 0;
    let last = 0;
    let elapsed = 0;
    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;

    const draw = () => {
      if (disposed || gl.isContextLost()) return;
      gl.uniform2f(uSize, canvas.width, canvas.height);
      gl.uniform2f(uPointer, x, y);
      gl.uniform1f(uTime, elapsed);
      gl.uniform1f(uAmount, amount);
      gl.uniform1f(uGrain, Math.max(0, Math.min(1, grain)));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas.style.opacity = '1';
    };

    const tick = (now) => {
      frame = 0;
      const dt = last ? Math.min(0.05, Math.max(0, (now - last) / 1000)) : 0;
      last = now;
      elapsed += dt * Math.max(0, speed);
      const f = 1 - Math.exp(-dt * 6.5);
      x += (tx - x) * f;
      y += (ty - y) * f;
      draw();
      if (!paused && !reduced && visible) {
        frame = requestAnimationFrame(tick);
      }
    };

    const sync = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
      if (disposed || !visible || document.hidden) return;
      draw();
      if (!paused && !reduced) {
        frame = requestAnimationFrame(tick);
      }
    };

    const resize = () => {
      const w = Math.max(1, canvas.clientWidth);
      const h = Math.max(1, canvas.clientHeight);
      const scale = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.max(1, Math.round(w * scale));
      canvas.height = Math.max(1, Math.round(h * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      sync();
    };

    const move = (event) => {
      if (!interactive || paused || reduced || event.pointerType === 'touch') return;
      const box = host.getBoundingClientRect();
      tx = (event.clientX - box.left) / box.width - 0.5;
      ty = 0.5 - (event.clientY - box.top) / box.height;
    };

    const leave = () => {
      tx = 0;
      ty = 0;
    };

    const viewport = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const bounds = new ResizeObserver(resize);
    viewport.observe(canvas);
    bounds.observe(canvas);
    resize();
    document.addEventListener('visibilitychange', sync);
    host.addEventListener('pointermove', move);
    host.addEventListener('pointerleave', leave);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      bounds.disconnect();
      viewport.disconnect();
      document.removeEventListener('visibilitychange', sync);
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerleave', leave);
      gl.deleteProgram(program);
    };
  }, [amount, grain, interactive, paused, reduced, speed]);

  return (
    <div
      {...props}
      className={cx(
        'relative isolate overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--sunken)]',
        className,
      )}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <canvas className="size-full opacity-0" ref={canvasRef} />
      </div>
      {children}
    </div>
  );
}
