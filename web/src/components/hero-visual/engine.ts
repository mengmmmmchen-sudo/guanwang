import {
  createSilkField,
  evalBezier,
  silkFade,
  sampleField,
  type FlowCurve,
} from "./flow-curves";
import {
  STAR_CORE,
  createViewMap,
  viewToScreen,
  type ViewMap,
} from "./star-geometry";

const SILK_COUNT = 320;
const PARTICLE_COUNT = 3200;
const SEGMENTS = 40;

const L_VERT = `#version 300 es
precision highp float;
in vec2 a_pos;
in float a_alpha;
in float a_t;
uniform vec2 u_res;
out float v_a;
out float v_t;
void main(){
  vec2 c=(a_pos/u_res)*2.0-1.0; c.y=-c.y;
  gl_Position=vec4(c,0,1);
  v_a=a_alpha; v_t=a_t;
}`;

const L_FRAG = `#version 300 es
precision highp float;
in float v_a;
in float v_t;
out vec4 outColor;
void main(){
  float a=v_a*(1.0-v_t*0.85);
  vec3 hi=vec3(1.0,0.984,0.902);
  vec3 lo=vec3(0.831,0.663,0.416);
  vec3 col=mix(lo,hi,1.0-v_t);
  outColor=vec4(col*a,a);
}`;

const P_VERT = `#version 300 es
precision highp float;
in vec2 a_pos;
in float a_alpha;
in float a_size;
uniform vec2 u_res;
out float v_a;
void main(){
  vec2 c=(a_pos/u_res)*2.0-1.0; c.y=-c.y;
  gl_Position=vec4(c,0,1);
  gl_PointSize=a_size;
  v_a=a_alpha;
}`;

const P_FRAG = `#version 300 es
precision highp float;
in float v_a;
out vec4 outColor;
void main(){
  float d=length(gl_PointCoord-0.5);
  float core=smoothstep(0.5,0.15,d);
  float air=exp(-d*d*5.0)*0.22;
  float a=(core+air)*v_a;
  vec3 col=mix(vec3(0.831,0.663,0.416),vec3(1.0,0.984,0.902),core);
  outColor=vec4(col*a,a);
}`;

const G_VERT = `#version 300 es
precision highp float;
in vec2 a_pos;
in float a_size;
in float a_alpha;
uniform vec2 u_res;
out float v_a;
void main(){
  vec2 c=(a_pos/u_res)*2.0-1.0; c.y=-c.y;
  gl_Position=vec4(c,0,1);
  gl_PointSize=a_size;
  v_a=a_alpha;
}`;

const G_FRAG = `#version 300 es
precision highp float;
in float v_a;
out vec4 outColor;
void main(){
  float d=length(gl_PointCoord-0.5);
  float a=exp(-d*d*3.0)*v_a;
  vec3 col=vec3(1.0,0.984,0.902);
  outColor=vec4(col*a,a);
}`;

function compile(gl: WebGL2RenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(s) || "shader compile failed");
  }
  return s;
}

function link(gl: WebGL2RenderingContext, vs: string, fs: string) {
  const p = gl.createProgram()!;
  gl.attachShader(p, compile(gl, gl.VERTEX_SHADER, vs));
  gl.attachShader(p, compile(gl, gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(p) || "program link failed");
  }
  return p;
}

export type Motion = { pulse: number };

type Particle = { curve: number; t: number; speed: number; size: number };

export class HeroVisualEngine {
  private gl: WebGL2RenderingContext;
  private curves: FlowCurve[];
  private particles: Particle[];
  private w = 0;
  private h = 0;
  private dpr = 1;
  private map: ViewMap = createViewMap(1, 1);
  private motion: Motion = { pulse: 1 };

  private linePos: Float32Array;
  private lineAlpha: Float32Array;
  private lineT: Float32Array;
  private ptPos = new Float32Array(PARTICLE_COUNT * 2);
  private ptAlpha = new Float32Array(PARTICLE_COUNT);
  private ptSize = new Float32Array(PARTICLE_COUNT);

  private lProg: WebGLProgram;
  private pProg: WebGLProgram;
  private gProg: WebGLProgram;

  private linePosBuf: WebGLBuffer;
  private lineAlphaBuf: WebGLBuffer;
  private lineTBuf: WebGLBuffer;
  private ptPosBuf: WebGLBuffer;
  private ptAlphaBuf: WebGLBuffer;
  private ptSizeBuf: WebGLBuffer;

  private lPosLoc: number;
  private lAlphaLoc: number;
  private lTLoc: number;
  private lResLoc: WebGLUniformLocation | null;
  private pPosLoc: number;
  private pAlphaLoc: number;
  private pSizeLoc: number;
  private pResLoc: WebGLUniformLocation | null;
  private gPosLoc: number;
  private gAlphaLoc: number;
  private gSizeLoc: number;
  private gResLoc: WebGLUniformLocation | null;

  constructor(canvas: HTMLCanvasElement) {
    const gl = canvas.getContext("webgl2", {
      alpha: false,
      antialias: true,
      premultipliedAlpha: false,
      powerPreference: "high-performance",
    });
    if (!gl) throw new Error("WebGL2 unavailable");
    this.gl = gl;
    this.curves = createSilkField(SILK_COUNT);

    const lineVerts = SILK_COUNT * SEGMENTS * 2;
    this.linePos = new Float32Array(lineVerts * 2);
    this.lineAlpha = new Float32Array(lineVerts);
    this.lineT = new Float32Array(lineVerts);

    this.lProg = link(gl, L_VERT, L_FRAG);
    this.pProg = link(gl, P_VERT, P_FRAG);
    this.gProg = link(gl, G_VERT, G_FRAG);

    this.lPosLoc = gl.getAttribLocation(this.lProg, "a_pos");
    this.lAlphaLoc = gl.getAttribLocation(this.lProg, "a_alpha");
    this.lTLoc = gl.getAttribLocation(this.lProg, "a_t");
    this.lResLoc = gl.getUniformLocation(this.lProg, "u_res");
    this.pPosLoc = gl.getAttribLocation(this.pProg, "a_pos");
    this.pAlphaLoc = gl.getAttribLocation(this.pProg, "a_alpha");
    this.pSizeLoc = gl.getAttribLocation(this.pProg, "a_size");
    this.pResLoc = gl.getUniformLocation(this.pProg, "u_res");
    this.gPosLoc = gl.getAttribLocation(this.gProg, "a_pos");
    this.gAlphaLoc = gl.getAttribLocation(this.gProg, "a_alpha");
    this.gSizeLoc = gl.getAttribLocation(this.gProg, "a_size");
    this.gResLoc = gl.getUniformLocation(this.gProg, "u_res");

    this.particles = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
      curve: i % SILK_COUNT,
      t: (i * 0.6180339887) % 1,
      speed: 0.00008 + (i % 13) * 0.000005,
      size: 0.8 + (i % 4) * 0.45,
    }));

    this.linePosBuf = gl.createBuffer()!;
    this.lineAlphaBuf = gl.createBuffer()!;
    this.lineTBuf = gl.createBuffer()!;
    this.ptPosBuf = gl.createBuffer()!;
    this.ptAlphaBuf = gl.createBuffer()!;
    this.ptSizeBuf = gl.createBuffer()!;

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  }

  setMotion(m: Motion) {
    this.motion = m;
  }

  static glowPulse(time: number): number {
    return 0.94 + Math.sin(time * 0.7) * 0.04;
  }

  resize(w: number, h: number) {
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = Math.floor(w * this.dpr);
    this.h = Math.floor(h * this.dpr);
    const c = this.gl.canvas as HTMLCanvasElement;
    c.width = this.w;
    c.height = this.h;
    c.style.width = `${w}px`;
    c.style.height = `${h}px`;
    this.map = createViewMap(this.w, this.h);
  }

  private toScreen(x: number, y: number): [number, number] {
    return viewToScreen(this.map, x, y);
  }

  private buildSilk(time: number) {
    let vi = 0;
    let ai = 0;
    let ti = 0;
    const pulse = this.motion.pulse;

    for (const curve of this.curves) {
      for (let s = 0; s < SEGMENTS; s++) {
        const t0 = s / SEGMENTS;
        const t1 = (s + 1) / SEGMENTS;
        const [x0, y0] = evalBezier(curve, t0);
        const [x1, y1] = evalBezier(curve, t1);
        const [sx0, sy0] = this.toScreen(x0, y0);
        const [sx1, sy1] = this.toScreen(x1, y1);
        const tMid = (t0 + t1) * 0.5;
        const a = curve.opacity * silkFade(tMid) * pulse;

        this.linePos[vi++] = sx0;
        this.linePos[vi++] = sy0;
        this.linePos[vi++] = sx1;
        this.linePos[vi++] = sy1;
        this.lineAlpha[ai++] = a;
        this.lineAlpha[ai++] = a;
        this.lineT[ti++] = tMid;
        this.lineT[ti++] = tMid;
      }
    }
  }

  private buildParticles(time: number) {
    const pulse = this.motion.pulse;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const p = this.particles[i]!;
      const curve = this.curves[p.curve]!;
      p.t += p.speed * curve.speed;
      if (p.t > 1) {
        p.t -= 1;
        p.curve = (p.curve + 3 + (i % 5)) % SILK_COUNT;
      }
      const sample = sampleField(curve, p.t, time);
      const [sx, sy] = this.toScreen(sample.x, sample.y);
      this.ptPos[i * 2] = sx;
      this.ptPos[i * 2 + 1] = sy;
      const fade = silkFade(p.t);
      this.ptAlpha[i] = fade * curve.opacity * pulse * 3 * (0.5 + (1 - p.t) * 0.4);
      this.ptSize[i] = p.size * this.dpr * this.map.scale * 0.04 * (1.6 - p.t * 1.2);
    }
  }

  private drawCoreGlow() {
    const { gl, w, h, map } = this;
    const [cx, cy] = STAR_CORE;
    const [sx, sy] = viewToScreen(map, cx, cy);
    const pulse = this.motion.pulse;

    gl.useProgram(this.gProg);
    for (let i = 0; i < 8; i++) gl.disableVertexAttribArray(i);

    const sizes = [map.scale * 0.14 * pulse, map.scale * 0.08 * pulse];
    const alphas = [0.22, 0.12];
    for (let k = 0; k < sizes.length; k++) {
      gl.bindBuffer(gl.ARRAY_BUFFER, this.ptPosBuf);
      const pos = new Float32Array([sx, sy]);
      gl.bufferData(gl.ARRAY_BUFFER, pos, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(this.gPosLoc);
      gl.vertexAttribPointer(this.gPosLoc, 2, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.ptAlphaBuf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([alphas[k]!]), gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(this.gAlphaLoc);
      gl.vertexAttribPointer(this.gAlphaLoc, 1, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.ptSizeBuf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([sizes[k]!]), gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(this.gSizeLoc);
      gl.vertexAttribPointer(this.gSizeLoc, 1, gl.FLOAT, false, 0, 0);
      gl.uniform2f(this.gResLoc, w, h);
      gl.drawArrays(gl.POINTS, 0, 1);
    }
  }

  render(time: number) {
    const { gl, w, h } = this;
    if (!w || !h) return;

    this.buildSilk(time);
    this.buildParticles(time);

    gl.viewport(0, 0, w, h);
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);

    this.drawCoreGlow();

    const lineVerts = SILK_COUNT * SEGMENTS * 2;
    gl.useProgram(this.lProg);
    for (let i = 0; i < 8; i++) gl.disableVertexAttribArray(i);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.linePosBuf);
    gl.bufferData(gl.ARRAY_BUFFER, this.linePos, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(this.lPosLoc);
    gl.vertexAttribPointer(this.lPosLoc, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.lineAlphaBuf);
    gl.bufferData(gl.ARRAY_BUFFER, this.lineAlpha, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(this.lAlphaLoc);
    gl.vertexAttribPointer(this.lAlphaLoc, 1, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.lineTBuf);
    gl.bufferData(gl.ARRAY_BUFFER, this.lineT, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(this.lTLoc);
    gl.vertexAttribPointer(this.lTLoc, 1, gl.FLOAT, false, 0, 0);
    gl.uniform2f(this.lResLoc, w, h);
    gl.drawArrays(gl.LINES, 0, lineVerts);

    gl.useProgram(this.pProg);
    for (let i = 0; i < 8; i++) gl.disableVertexAttribArray(i);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.ptPosBuf);
    gl.bufferData(gl.ARRAY_BUFFER, this.ptPos, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(this.pPosLoc);
    gl.vertexAttribPointer(this.pPosLoc, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.ptAlphaBuf);
    gl.bufferData(gl.ARRAY_BUFFER, this.ptAlpha, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(this.pAlphaLoc);
    gl.vertexAttribPointer(this.pAlphaLoc, 1, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.ptSizeBuf);
    gl.bufferData(gl.ARRAY_BUFFER, this.ptSize, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(this.pSizeLoc);
    gl.vertexAttribPointer(this.pSizeLoc, 1, gl.FLOAT, false, 0, 0);
    gl.uniform2f(this.pResLoc, w, h);
    gl.drawArrays(gl.POINTS, 0, PARTICLE_COUNT);
  }

  dispose() {
    const { gl } = this;
    gl.deleteProgram(this.lProg);
    gl.deleteProgram(this.pProg);
    gl.deleteProgram(this.gProg);
    gl.deleteBuffer(this.linePosBuf);
    gl.deleteBuffer(this.lineAlphaBuf);
    gl.deleteBuffer(this.lineTBuf);
    gl.deleteBuffer(this.ptPosBuf);
    gl.deleteBuffer(this.ptAlphaBuf);
    gl.deleteBuffer(this.ptSizeBuf);
  }
}
