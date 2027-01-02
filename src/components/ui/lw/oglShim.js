/* Minimal standalone WebGL2/WebGL1 shim matching the subset of `ogl` used by
 * shader background components (Renderer, Program, Mesh, Triangle, Color).
 * Zero external dependencies.
 */

export class Color {
  constructor(input = '#007aff') {
    this.r = 0;
    this.g = 0.48;
    this.b = 1;
    this.set(input);
  }

  set(input) {
    if (Array.isArray(input)) {
      [this.r, this.g, this.b] = input;
      return this;
    }
    if (typeof input === 'string') {
      let hex = input.trim().replace(/^#/, '');
      if (hex.length === 3) hex = hex.split('').map((c) => c + c).join('');
      if (hex.length >= 6) {
        this.r = parseInt(hex.slice(0, 2), 16) / 255;
        this.g = parseInt(hex.slice(2, 4), 16) / 255;
        this.b = parseInt(hex.slice(4, 6), 16) / 255;
      }
    }
    return this;
  }

  get [0]() { return this.r; }
  get [1]() { return this.g; }
  get [2]() { return this.b; }
}

export class Renderer {
  constructor({ alpha = true, premultipliedAlpha = false, antialias = true, dpr = 1, webgl = 2 } = {}) {
    const canvas = document.createElement('canvas');
    const opts = { alpha, premultipliedAlpha, antialias, preserveDrawingBuffer: false };
    let gl = null;
    if (webgl !== 1) gl = canvas.getContext('webgl2', opts);
    if (!gl) gl = canvas.getContext('webgl', opts) || canvas.getContext('experimental-webgl', opts);
    this.gl = gl;
    this.dpr = Math.min(dpr || (typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1), 2);
    this.width = 0;
    this.height = 0;
  }

  setSize(w, h) {
    if (!this.gl) return;
    this.width = Math.max(1, Math.floor(w));
    this.height = Math.max(1, Math.floor(h));
    const c = this.gl.canvas;
    c.width = Math.floor(this.width * this.dpr);
    c.height = Math.floor(this.height * this.dpr);
    c.style.width = `${this.width}px`;
    c.style.height = `${this.height}px`;
    this.gl.viewport(0, 0, c.width, c.height);
  }

  render({ scene }) {
    if (!this.gl || !scene) return;
    scene.draw(this.gl);
  }
}

export class Triangle {
  constructor(gl) {
    this.gl = gl;
    this.attributes = { position: {}, uv: {} };
    this.posBuffer = gl ? gl.createBuffer() : null;
    this.uvBuffer = gl ? gl.createBuffer() : null;
    if (gl && this.posBuffer && this.uvBuffer) {
      gl.bindBuffer(gl.ARRAY_BUFFER, this.posBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.uvBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 2, 0, 0, 2]), gl.STATIC_DRAW);
    }
  }
}

function compile(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  return s;
}

export class Program {
  constructor(gl, { vertex, fragment, uniforms = {}, transparent = false } = {}) {
    this.gl = gl;
    this.uniforms = uniforms;
    this.transparent = transparent;
    this.program = null;
    if (!gl) return;
    const vs = compile(gl, gl.VERTEX_SHADER, vertex);
    const fs = compile(gl, gl.FRAGMENT_SHADER, fragment);
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.warn('Shader link error:', gl.getProgramInfoLog(prog));
    }
    this.program = prog;
    this.locations = new Map();
  }

  applyUniforms(gl) {
    for (const [name, entry] of Object.entries(this.uniforms)) {
      if (!this.locations.has(name)) {
        this.locations.set(name, gl.getUniformLocation(this.program, name));
      }
      const loc = this.locations.get(name);
      if (loc === null || loc === undefined) continue;
      const v = entry?.value;
      if (typeof v === 'number') {
        gl.uniform1f(loc, v);
      } else if (typeof v === 'boolean') {
        gl.uniform1i(loc, v ? 1 : 0);
      } else if (v instanceof Color) {
        gl.uniform3f(loc, v.r, v.g, v.b);
      } else if (Array.isArray(v) || ArrayBuffer.isView(v)) {
        if (v.length === 2) gl.uniform2f(loc, v[0], v[1]);
        else if (v.length === 3) gl.uniform3f(loc, v[0], v[1], v[2]);
        else if (v.length === 4) gl.uniform4f(loc, v[0], v[1], v[2], v[3]);
        else if (v.length > 4) gl.uniform1fv(loc, v);
      }
    }
  }
}

export class Mesh {
  constructor(gl, { geometry, program }) {
    this.gl = gl;
    this.geometry = geometry;
    this.program = program;
  }

  draw(gl = this.gl) {
    if (!gl || !this.program?.program || !this.geometry?.posBuffer) return;
    if (this.program.transparent) {
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    } else {
      gl.disable(gl.BLEND);
    }
    gl.useProgram(this.program.program);
    const posLoc = gl.getAttribLocation(this.program.program, 'position');
    if (posLoc >= 0) {
      gl.bindBuffer(gl.ARRAY_BUFFER, this.geometry.posBuffer);
      gl.enableVertexAttribArray(posLoc);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
    }
    const uvLoc = gl.getAttribLocation(this.program.program, 'uv');
    if (uvLoc >= 0 && this.geometry.uvBuffer) {
      gl.bindBuffer(gl.ARRAY_BUFFER, this.geometry.uvBuffer);
      gl.enableVertexAttribArray(uvLoc);
      gl.vertexAttribPointer(uvLoc, 2, gl.FLOAT, false, 0, 0);
    }
    this.program.applyUniforms(gl);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
}
