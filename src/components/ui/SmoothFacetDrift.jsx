import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

const SHADER = `
vec4 effect(vec2 p){
  vec2 pt=p*size;
  float pitch=clamp(min(size.x,size.y)/14.,15.,32.);
  vec2 id=floor(pt/pitch),mid=(id+.5)*pitch;
  vec2 v=mid-cursor*size;
  float r=length(v);
  float gain=(1.-smoothstep(15.,pitch*6.8,r))*power;
  float n=noiseAt(id);
  vec2 shift=gain*(v*.32+(vec2(n,noiseAt(id.yx+1.))-.5)*pitch*2.);
  vec2 cell=fract(pt/pitch);
  vec2 edge=min(cell,1.-cell)*pitch;
  float lip=1.-smoothstep(.0,1.2,min(edge.x,edge.y));
  vec4 c=readAt(p+shift/size);
  c.rgb*=1.+gain*((n-.5)*.19+lip*.22);
  return c;
}
`;

const VERTEX_SHADER = `#version 300 es
out vec2 uv;
void main(){
  vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  gl_Position=vec4(p*2.-1.,0.,1.);
  uv=vec2(p.x,1.-p.y);
}`;

const FRAGMENT_HEADER = `#version 300 es
precision highp float;
in vec2 uv;
uniform sampler2D page;
uniform vec2 size, cursor;
uniform float time, power;
out vec4 color;
float noiseAt(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
vec4 readAt(vec2 p){return texture(page,clamp(p,vec2(.0001),vec2(.9999)));}
vec4 effect(vec2 p);
void main(){color=effect(uv);}
`;

const cn = (...args) => args.filter(Boolean).join(' ');

function createGpuStage(canvas, shader) {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: true });
  if (!gl) return null;
  const program = gl.createProgram();
  if (!program) return null;
  for (const [kind, code] of [
    [gl.VERTEX_SHADER, VERTEX_SHADER],
    [gl.FRAGMENT_SHADER, FRAGMENT_HEADER + shader],
  ]) {
    const s = gl.createShader(kind);
    if (!s) {
      gl.deleteProgram(program);
      return null;
    }
    gl.shaderSource(s, code);
    gl.compileShader(s);
    gl.attachShader(program, s);
    gl.deleteShader(s);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  const texture = gl.createTexture();
  if (!texture) {
    gl.deleteProgram(program);
    return null;
  }
  gl.useProgram(program);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  const loc = (n) => gl.getUniformLocation(program, n);
  const uSize = loc('size');
  const uCursor = loc('cursor');
  const uTime = loc('time');
  const uPower = loc('power');

  return {
    dispose() {
      gl.deleteTexture(texture);
      gl.deleteProgram(program);
    },
    draw(x, y, t, strength) {
      gl.uniform2f(uSize, canvas.clientWidth, canvas.clientHeight);
      gl.uniform2f(uCursor, x, y);
      gl.uniform1f(uTime, t);
      gl.uniform1f(uPower, strength);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    upload(image) {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.viewport(0, 0, canvas.width, canvas.height);
    },
  };
}

/**
 * SmoothFacetDrift — WebGL2 refractive facet-tile shader stage that shifts
 * and catches highlights around the pointer.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothFacetDrift({
  children,
  className = '',
  intensity = 1,
  paused = false,
  ...props
}) {
  const source = useRef(null);
  const output = useRef(null);
  const reduced = Boolean(useReducedMotion());
  const clampedIntensity = Math.min(1, Math.max(0, intensity));

  useEffect(() => {
    const canvas = output.current;
    const content = source.current;
    const host = content?.parentElement;
    if (!(canvas && content && host) || reduced) return undefined;

    const gpu = createGpuStage(canvas, SHADER);
    if (!gpu) return undefined;

    const input = document.createElement('canvas');
    const ctx = input.getContext('2d');
    if (!ctx) {
      gpu.dispose();
      return undefined;
    }

    let frame = 0;
    let ready = false;
    let visible = true;
    let x = 0.5;
    let y = 0.5;

    const hide = () => {
      canvas.style.opacity = '0';
      content.style.opacity = '';
      cancelAnimationFrame(frame);
    };

    const render = () => {
      if (!(ready && visible)) return;
      gpu.draw(x, y, 0, clampedIntensity);
      content.style.opacity = '0';
      canvas.style.opacity = '1';
    };

    const refresh = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(render);
    };

    const capture = () => {
      ready = false;
      hide();
      const w = output.current?.clientWidth || 0;
      const h = output.current?.clientHeight || 0;
      if (!(w && h)) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.round(w * ratio));
      const height = Math.max(1, Math.round(h * ratio));
      canvas.width = width;
      canvas.height = height;
      input.width = width;
      input.height = height;

      const img = content.querySelector('img');
      if (img && img.complete && img.naturalWidth) {
        const scale = Math.max(width / img.naturalWidth, height / img.naturalHeight);
        const iw = img.naturalWidth * scale;
        const ih = img.naturalHeight * scale;
        ctx.drawImage(img, (width - iw) / 2, (height - ih) / 2, iw, ih);
        try {
          gpu.upload(input);
          ready = true;
          refresh();
        } catch {
          hide();
        }
      }
    };

    const resizeObs = new ResizeObserver(capture);
    resizeObs.observe(canvas);
    content.addEventListener('load', capture, true);
    capture();

    const interact = (e) => {
      if (paused) return;
      const rect = canvas.getBoundingClientRect();
      if (!(rect.width && rect.height)) return;
      x = (e.clientX - rect.left) / rect.width;
      y = (e.clientY - rect.top) / rect.height;
      refresh();
    };
    host.addEventListener('pointermove', interact);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) refresh();
      else cancelAnimationFrame(frame);
    });
    io.observe(canvas);

    return () => {
      hide();
      resizeObs.disconnect();
      io.disconnect();
      content.removeEventListener('load', capture, true);
      host.removeEventListener('pointermove', interact);
      gpu.dispose();
    };
  }, [clampedIntensity, paused, reduced]);

  return (
    <div {...props} className={cn('group/drawable relative isolate overflow-hidden', className)}>
      <div ref={source} className="relative h-full w-full focus-within:opacity-100!">
        {children}
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 group-focus-within/drawable:invisible">
        <canvas ref={output} className="pointer-events-none absolute inset-0 size-full opacity-0" />
      </div>
    </div>
  );
}
