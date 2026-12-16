"use client";

import * as React from "react";

/**
 * Fibre-optic bundle: a few hundred glass strands leave a tight ferrule and
 * fan out, carrying light pulses that flash the tips when they arrive.
 * Raw WebGL2, no dependencies, three small draw calls:
 *   1. background gradient + glow (opaque, so blending is identical on every browser)
 *   2. strands as instanced screen-space ribbons with gaussian depth of field
 *   3. tips as instanced bokeh discs
 *
 * - Colours come from CSS tokens, so the scene follows the theme
 *   (dark: emissive glass on deep navy; light: ink strands on a pale studio ground).
 * - Pointer or touch bends nearby strands (spring-smoothed); scrolling racks focus
 *   and turns the fan. RTL mirrors the scene away from the text.
 * - Pauses offscreen and in background tabs; sheds strands, then resolution, when
 *   frames run slow; draws one still frame under prefers-reduced-motion; survives
 *   context loss. The CSS poster underneath stays visible if WebGL is unavailable.
 */

const HASH = `
uint pcg(uint v) {
  uint s = v * 747796405u + 2891336453u;
  uint w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u;
  return (w >> 22u) ^ w;
}
float rnd(uint i, uint k) { return float(pcg(i * 16u + k)) / 4294967295.0; }
`;

/** Shared strand geometry: world-space path, projection and pointer bend. */
const STRAND = `
uniform vec2 uRes;
uniform float uTime, uScroll, uDpr, uMirror, uFocus;
uniform vec3 uPtr; // pixel xy, strength
${HASH}
struct Fibre { vec3 a, b, c, d; float tEnd, thick, seed, hue, speed; };

Fibre fibre(uint id) {
  Fibre f;
  float asp = uRes.x / uRes.y;
  // the ferrule sits low on the side away from the text
  vec3 X = vec3(mix(0.2, 0.42, smoothstep(0.6, 1.6, asp)) * asp, -0.78, 0.0);
  vec3 head = normalize(vec3(-0.18, 1.0, 0.0));
  float r0 = rnd(id, 0u), r1 = rnd(id, 1u), r2 = rnd(id, 2u), r3 = rnd(id, 3u);
  float ang = 6.2831853 * r0, rad = sqrt(r1);
  vec3 disc = vec3(cos(ang), 0.0, sin(ang)) * rad;
  // spray direction: wide in the screen plane, shallower in depth
  float th = mix(-1.0, 0.95, r2) + 0.06 * sin(uTime * 0.21 + r3 * 40.0);
  float ph = (rnd(id, 4u) - 0.5) * 1.3;
  vec3 dir = normalize(vec3(sin(th) * cos(ph), cos(th) * cos(ph), sin(ph)));
  // hand-held drift: the whole spray breathes a little
  dir.xy += 0.025 * vec2(sin(uTime * 0.37 + r0 * 9.0), cos(uTime * 0.29 + r1 * 7.0));
  float len = mix(1.05, 2.0, pow(rnd(id, 5u), 0.7));
  f.a = X - head * 1.6 + disc * 0.05;
  f.b = X + disc * 0.035;
  f.c = X + head * 0.55 + disc * 0.07 + dir * 0.18;
  f.d = X + dir * len;
  f.tEnd = mix(0.86, 1.0, rnd(id, 6u));
  f.thick = mix(0.7, 1.35, rnd(id, 7u));
  f.seed = rnd(id, 8u);
  f.hue = rnd(id, 9u);
  f.speed = mix(0.16, 0.34, rnd(id, 10u));
  return f;
}

vec3 bez(Fibre f, float t) {
  float s = 1.0 - t;
  return s * s * s * f.a + 3.0 * s * s * t * f.b + 3.0 * s * t * t * f.c + t * t * t * f.d;
}

// scroll turns the fan about its ferrule and lifts it out of frame
vec3 world(Fibre f, float t) {
  vec3 p = bez(f, t);
  float asp = uRes.x / uRes.y;
  vec3 X = vec3(mix(0.2, 0.42, smoothstep(0.6, 1.6, asp)) * asp, -0.78, 0.0);
  float a = uScroll * 0.7;
  vec3 q = p - X;
  q.xz = mat2(cos(a), -sin(a), sin(a), cos(a)) * q.xz;
  return X + q + vec3(0.0, uScroll * 0.35, 0.0);
}

// pinhole camera at z = 4; returns pixel xy and view depth
vec3 project(vec3 p) {
  float d = 4.0 - p.z;
  vec2 ndc = p.xy * (4.0 / d) / vec2(uRes.x / uRes.y, 1.0);
  ndc.x *= uMirror;
  return vec3((ndc * 0.5 + 0.5) * uRes, d);
}

vec2 bend(vec2 px, float w) {
  vec2 dv = px - uPtr.xy;
  float r = 170.0 * uDpr;
  float f = exp(-dot(dv, dv) / (r * r));
  return px + normalize(dv + 1e-4) * f * r * 0.42 * uPtr.z * w;
}

float pulseAt(Fibre f, float t) {
  float p = fract(t * 1.25 - uTime * f.speed + f.seed * 7.0);
  float k = p < 0.22 ? pow(p / 0.22, 6.0) : exp(-(p - 0.22) * 260.0);
  return k * step(0.3, f.seed);
}
`;

const BG_VERT = `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;

const BG_FRAG = `#version 300 es
precision highp float;
uniform vec2 uRes, uGlow;
uniform float uDark, uTime;
uniform vec3 uTop, uLow, uTint;
out vec4 o;
${HASH}
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec3 col = mix(uLow, uTop, smoothstep(0.0, 1.0, uv.y));
  vec2 d = (gl_FragCoord.xy - uGlow) / uRes.y;
  col += uTint * (0.16 * exp(-dot(d, d) * 3.2) + 0.07 * exp(-dot(d, d) * 0.6)) * mix(0.55, 1.0, uDark);
  col *= 1.0 - 0.22 * uDark * smoothstep(0.45, 1.2, length(uv - 0.5) * 1.4);
  uvec2 q = uvec2(gl_FragCoord.xy);
  col += (float(pcg(q.x + pcg(q.y + uint(uTime * 60.0)))) / 4294967295.0 - 0.5) / 255.0 * 1.5;
  o = vec4(col, 1.0);
}`;

const FIBRE_VERT = `#version 300 es
precision highp float;
uniform float uSegs;
${STRAND}
out float vAcross, vSigma, vCore, vT, vSpec, vFade;
flat out float vTEnd, vSeed, vHue, vSpeed;

void main() {
  uint id = uint(gl_InstanceID);
  Fibre f = fibre(id);
  int seg = gl_VertexID / 2;
  float side = (gl_VertexID % 2 == 0) ? -1.0 : 1.0;
  float t = float(seg) / uSegs * f.tEnd;
  float e = 0.006;
  vec3 P = world(f, t), Q = world(f, t + e);
  vec3 a = project(P), b = project(Q);
  float wa = smoothstep(0.3, 1.0, t), wb = smoothstep(0.3, 1.0, t + e);
  a.xy = bend(a.xy, wa);
  b.xy = bend(b.xy, wb);
  vec2 dir = normalize(b.xy - a.xy + 1e-5);
  vec2 nrm = vec2(-dir.y, dir.x);

  float core = 0.5 * uDpr * (4.0 / a.z) * f.thick;
  float blur = abs(P.z - uFocus) * 9.0 * uDpr;
  float sigma = core + blur;
  float hw = sigma * 2.6 + 7.0 * uDpr;
  gl_Position = vec4((a.xy + nrm * side * hw) / uRes * 2.0 - 1.0, 0.0, 1.0);

  // Kajiya-Kay strand highlight: glass glints where the curve turns to the light
  vec3 T = normalize(Q - P);
  vec3 H = normalize(normalize(vec3(-0.45, 0.75, 0.55)) + vec3(0.0, 0.0, 1.0));
  float th = dot(T, H);
  vSpec = pow(sqrt(max(0.0, 1.0 - th * th)), 40.0);

  vAcross = side * hw;
  vSigma = sigma;
  vCore = core;
  vT = t;
  vFade = smoothstep(0.02, 0.22, t) * smoothstep(0.0, 0.015 + 0.05 * blur / sigma, f.tEnd - t + 0.002);
  vTEnd = f.tEnd;
  vSeed = f.seed;
  vHue = f.hue;
  vSpeed = f.speed;
}`;

const FIBRE_FRAG = `#version 300 es
precision highp float;
uniform float uTime, uDark, uDpr;
uniform vec3 uBody, uGlow, uLamp;
in float vAcross, vSigma, vCore, vT, vSpec, vFade;
flat in float vTEnd, vSeed, vHue, vSpeed;
out vec4 o;

void main() {
  float x = vAcross;
  float s2 = vSigma * vSigma;
  float body = exp(-0.5 * x * x / s2) * (vCore / vSigma);
  float sh = vSigma + 5.0 * uDpr;
  float halo = exp(-0.5 * x * x / (sh * sh)) * (vCore / sh);

  float p = fract(vT * 1.25 - uTime * vSpeed + vSeed * 7.0);
  float focus = vCore / vSigma;
  float pulse = (p < 0.22 ? pow(p / 0.22, 6.0) : exp(-(p - 0.22) * mix(30.0, 260.0, focus))) * step(0.3, vSeed) * focus;
  float tip = exp(-(vTEnd - vT) * 26.0);
  vec3 glowCol = vHue > 0.9 ? uLamp : uGlow;

  float glass = 0.05 + 0.95 * vSpec;
  float emit = pulse * 1.7 + tip * 0.9;
  if (uDark > 0.5) {
    vec3 c = uBody * glass * body * 0.9 + glowCol * emit * (body + 0.45 * halo);
    o = vec4(c * vFade, 0.0); // premultiplied, zero alpha: additive light
  } else {
    float ink = body * (0.42 + 0.5 * vSpec);
    float lit = emit * (body + 0.3 * halo);
    float a = clamp(ink + lit, 0.0, 1.0) * vFade;
    vec3 c = (uBody * ink + glowCol * lit) / max(ink + lit, 1e-4);
    o = vec4(c * a, a);
  }
}`;

const TIP_VERT = `#version 300 es
precision highp float;
${STRAND}
out vec2 vUv;
out float vEnergy, vSoft;
flat out float vHue;

void main() {
  Fibre f = fibre(uint(gl_InstanceID));
  vec3 P = world(f, f.tEnd);
  vec3 a = project(P);
  a.xy = bend(a.xy, 1.0);
  float core = 1.6 * uDpr * (4.0 / a.z) * f.thick;
  float blur = abs(P.z - uFocus) * 11.0 * uDpr;
  float r = core + blur + 3.0 * uDpr;
  vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.0 - 1.0;
  gl_Position = vec4((a.xy + corner * r * 2.4) / uRes * 2.0 - 1.0, 0.0, 1.0);
  vUv = corner * 2.4;
  // energy conserving: defocused tips spread the same light over a larger disc
  float flash = 0.55 + 1.6 * pulseAt(f, f.tEnd - 0.01);
  vEnergy = flash * (core * core) / (r * r) * 1.4;
  vSoft = clamp(blur / r, 0.0, 1.0);
  vHue = f.hue;
}`;

const TIP_FRAG = `#version 300 es
precision highp float;
uniform float uDark;
uniform vec3 uGlow, uLamp;
in vec2 vUv;
in float vEnergy, vSoft;
flat in float vHue;
out vec4 o;

void main() {
  float r = length(vUv);
  // in focus: a hot point with a falloff; out of focus: a flat bokeh disc with a faint rim
  float point = exp(-r * r * 3.0);
  float disc = smoothstep(1.0, 0.86, r) * (0.82 + 0.18 * smoothstep(0.55, 0.95, r));
  float shape = mix(point, disc, vSoft) + 0.06 * exp(-r * r * 0.5);
  vec3 col = vHue > 0.9 ? uLamp : mix(uGlow, vec3(1.0), 0.35 * (1.0 - vSoft));
  float e = vEnergy * shape;
  if (uDark > 0.5) {
    o = vec4(col * e, 0.0);
  } else {
    float a = clamp(e * 0.85, 0.0, 1.0);
    o = vec4(col * a, a);
  }
}`;

type RGB = [number, number, number];
const hex = (h: string): RGB => {
  const n = parseInt(h.slice(1), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};
const mix = (a: RGB, b: RGB, t: number): RGB => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

/** Resolve a CSS custom property to sRGB 0..1 via a probe element. */
function readColor(probe: HTMLElement, token: string, fallback: string): RGB {
  probe.style.color = `var(${token}, ${fallback})`;
  const c = getComputedStyle(probe).color;
  const m = c.match(/[\d.]+/g);
  if (!m || m.length < 3) return hex(fallback);
  const v = m.slice(0, 3).map(Number);
  return (c.startsWith("color(") ? v : v.map((x) => x / 255)) as RGB;
}

function palette(probe: HTMLElement) {
  const dark = document.documentElement.classList.contains("dark");
  const ground = readColor(probe, "--ground", dark ? "#0b1030" : "#eef1ec");
  const contour = readColor(probe, "--contour", dark ? "#6fd6f4" : "#0b6f8c");
  const lamp = readColor(probe, "--lamp", dark ? "#f3b25e" : "#97500f");
  if (dark) {
    return {
      dark: 1,
      top: mix(ground, hex("#000000"), 0.25),
      low: mix(ground, contour, 0.06),
      tint: contour,
      body: hex("#cfe6f2"),
      glow: contour,
      lamp,
    };
  }
  return {
    dark: 0,
    top: mix(ground, hex("#ffffff"), 0.55),
    low: mix(ground, contour, 0.05),
    tint: contour,
    body: hex("#0a1665"),
    glow: contour,
    lamp: mix(lamp, hex("#f3b25e"), 0.35),
  };
}

const SEGS = 96;

export function FibreCanvas({ className }: { className?: string }) {
  const ref = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const probe = document.createElement("span");
    probe.style.display = "none";
    host.appendChild(probe);

    type Prog = {
      p: WebGLProgram;
      u: Record<string, WebGLUniformLocation | null>;
    };
    let gl: WebGL2RenderingContext | null = null;
    let bg: Prog | null = null;
    let fib: Prog | null = null;
    let tips: Prog | null = null;
    let vao: WebGLVertexArrayObject | null = null;
    let empty: WebGLVertexArrayObject | null = null;
    let colors = palette(probe);
    let raf = 0;
    let visible = true;
    let resScale = 1;
    let slowFrames = 0;
    let last = performance.now();
    let time = 0;
    const start = performance.now();
    const baseCount = () => (window.innerWidth < 768 ? 110 : 220);
    let count = baseCount();
    const ptr = { x: 0, y: 0, tx: 0, ty: 0, vx: 0, vy: 0, on: 0, ton: 0 };
    const mirror = () => (host.closest("[dir=rtl]") ? -1 : 1);

    const build = (
      vsSrc: string,
      fsSrc: string,
      names: string[],
    ): Prog | null => {
      const g = gl!;
      const make = (type: number, src: string) => {
        const s = g.createShader(type)!;
        g.shaderSource(s, src);
        g.compileShader(s);
        if (!g.getShaderParameter(s, g.COMPILE_STATUS)) {
          console.warn("[fibre]", g.getShaderInfoLog(s));
          return null;
        }
        return s;
      };
      const vs = make(g.VERTEX_SHADER, vsSrc);
      const fs = make(g.FRAGMENT_SHADER, fsSrc);
      if (!vs || !fs) return null;
      const p = g.createProgram()!;
      g.attachShader(p, vs);
      g.attachShader(p, fs);
      g.bindAttribLocation(p, 0, "aPos");
      g.linkProgram(p);
      if (!g.getProgramParameter(p, g.LINK_STATUS)) {
        console.warn("[fibre]", g.getProgramInfoLog(p));
        return null;
      }
      const u: Prog["u"] = {};
      for (const n of names) u[n] = g.getUniformLocation(p, n);
      return { p, u };
    };

    const STRAND_U = [
      "uRes",
      "uTime",
      "uScroll",
      "uDpr",
      "uMirror",
      "uFocus",
      "uPtr",
    ];

    const init = () => {
      gl = canvas.getContext("webgl2", {
        antialias: false,
        alpha: false,
        depth: false,
        stencil: false,
        powerPreference: "low-power",
        preserveDrawingBuffer: false,
      });
      if (!gl) return false;
      bg = build(BG_VERT, BG_FRAG, [
        "uRes",
        "uGlow",
        "uDark",
        "uTime",
        "uTop",
        "uLow",
        "uTint",
      ]);
      fib = build(FIBRE_VERT, FIBRE_FRAG, [
        ...STRAND_U,
        "uSegs",
        "uDark",
        "uBody",
        "uGlow",
        "uLamp",
      ]);
      tips = build(TIP_VERT, TIP_FRAG, [
        ...STRAND_U,
        "uDark",
        "uGlow",
        "uLamp",
      ]);
      if (!bg || !fib || !tips) return false;

      vao = gl.createVertexArray();
      gl.bindVertexArray(vao);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 3, -1, -1, 3]),
        gl.STATIC_DRAW,
      );
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      empty = gl.createVertexArray(); // strands and tips are built from gl_VertexID
      gl.bindVertexArray(null);
      return true;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75) * resScale;
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      return dpr;
    };

    const draw = () => {
      if (!gl || !bg || !fib || !tips) return;
      const dpr = resize();
      const W = canvas.width,
        H = canvas.height;
      gl.viewport(0, 0, W, H);
      const rect = host.getBoundingClientRect();
      const scroll = Math.min(
        1,
        Math.max(0, -rect.top / Math.max(1, rect.height)),
      );
      const m = mirror();
      const focus = 0.12 * Math.sin(time * 0.15) + scroll * 0.9;

      // background, opaque
      gl.disable(gl.BLEND);
      gl.useProgram(bg.p);
      gl.bindVertexArray(vao);
      const asp = W / H;
      const fx =
        Math.min(0.42, Math.max(0.2, 0.2 + ((asp - 0.6) / 1.0) * 0.22)) * asp;
      const gx = ((fx * m) / asp) * 0.5 + 0.5;
      gl.uniform2f(bg.u.uRes, W, H);
      gl.uniform2f(bg.u.uGlow, gx * W, (0.5 + scroll * 0.2) * H);
      gl.uniform1f(bg.u.uDark, colors.dark);
      gl.uniform1f(bg.u.uTime, time);
      gl.uniform3fv(bg.u.uTop, colors.top);
      gl.uniform3fv(bg.u.uLow, colors.low);
      gl.uniform3fv(bg.u.uTint, colors.tint);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      // strands and tips: premultiplied over (alpha 0 = additive light)
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.bindVertexArray(empty);
      for (const prog of [fib, tips]) {
        gl.useProgram(prog.p);
        gl.uniform2f(prog.u.uRes, W, H);
        gl.uniform1f(prog.u.uTime, time);
        gl.uniform1f(prog.u.uScroll, scroll);
        gl.uniform1f(prog.u.uDpr, dpr);
        gl.uniform1f(prog.u.uMirror, m);
        gl.uniform1f(prog.u.uFocus, focus);
        gl.uniform3f(prog.u.uPtr, ptr.x * W, ptr.y * H, ptr.on);
        gl.uniform1f(prog.u.uDark, colors.dark);
        gl.uniform3fv(prog.u.uGlow, colors.glow);
        gl.uniform3fv(prog.u.uLamp, colors.lamp);
      }
      gl.useProgram(fib.p);
      gl.uniform1f(fib.u.uSegs, SEGS);
      gl.uniform3fv(fib.u.uBody, colors.body);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (SEGS + 1) * 2, count);
      gl.useProgram(tips.p);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, count);
      gl.bindVertexArray(null);
      canvas.dataset.ready = "";
    };

    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      time = (now - start) / 1000;

      // spring toward the pointer, so the strands answer with weight
      const k = 60,
        c = 13;
      ptr.vx += ((ptr.tx - ptr.x) * k - ptr.vx * c) * dt;
      ptr.vy += ((ptr.ty - ptr.y) * k - ptr.vy * c) * dt;
      ptr.x += ptr.vx * dt;
      ptr.y += ptr.vy * dt;
      ptr.on += (ptr.ton - ptr.on) * Math.min(1, dt * 5);

      draw();

      // sustained slow frames: shed strands first, then resolution
      if (dt > 0.024) slowFrames++;
      else slowFrames = Math.max(0, slowFrames - 1);
      if (slowFrames > 30) {
        slowFrames = 0;
        if (count > 90) count = Math.round(count * 0.75);
        else if (resScale > 0.55) resScale = Math.max(0.55, resScale - 0.15);
      }
      schedule();
    };

    const schedule = () => {
      if (!raf && visible && !document.hidden && !reduce.matches) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    const stillFrame = () => {
      if (reduce.matches) time = 14;
      draw();
    };

    const setPtr = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      ptr.tx = (e.clientX - r.left) / r.width;
      ptr.ty = 1 - (e.clientY - r.top) / r.height;
      if (!ptr.on) {
        ptr.x = ptr.tx;
        ptr.y = ptr.ty;
      }
      ptr.ton = 1;
    };
    // touch counts only while a finger is down, and never blocks scrolling
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch" && e.buttons === 0) return;
      setPtr(e);
    };
    const onRelease = (e: PointerEvent) => {
      if (e.pointerType === "touch") ptr.ton = 0;
    };
    const onLeave = () => {
      ptr.ton = 0;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
    });

    const themeObserver = new MutationObserver(() => {
      colors = palette(probe);
      stillFrame();
    });

    const onVisibility = () => schedule();
    const onResize = () => {
      count = Math.min(count, baseCount());
      if (reduce.matches || !raf) stillFrame();
    };
    const onScroll = () => {
      if (reduce.matches) stillFrame();
    };
    const onMotionPref = () => (reduce.matches ? stillFrame() : schedule());
    const onLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const onRestored = () => {
      if (init()) {
        stillFrame();
        schedule();
      }
    };

    // Shader compiles block the main thread; start once the page is idle so
    // the first taps and hydration are never held up. The poster shows meanwhile.
    const begin = () => {
      if (!init()) {
        probe.remove();
        return; // poster stays
      }

      canvas.addEventListener("webglcontextlost", onLost);
      canvas.addEventListener("webglcontextrestored", onRestored);
      host.addEventListener("pointermove", onMove, { passive: true });
      host.addEventListener("pointerdown", onMove, { passive: true });
      host.addEventListener("pointerup", onRelease);
      host.addEventListener("pointercancel", onRelease);
      host.addEventListener("pointerleave", onLeave);
      document.addEventListener("visibilitychange", onVisibility);
      window.addEventListener("resize", onResize, { passive: true });
      window.addEventListener("scroll", onScroll, { passive: true });
      reduce.addEventListener("change", onMotionPref);
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"],
      });
      io.observe(canvas);

      stillFrame();
      schedule();
    };
    // Safari has no requestIdleCallback.
    const ric = typeof window.requestIdleCallback === "function";
    const idle = ric
      ? window.requestIdleCallback(begin, { timeout: 1500 })
      : setTimeout(begin, 300);

    return () => {
      if (ric) window.cancelIdleCallback(idle as number);
      else clearTimeout(idle);
      cancelAnimationFrame(raf);
      io.disconnect();
      themeObserver.disconnect();
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerdown", onMove);
      host.removeEventListener("pointerup", onRelease);
      host.removeEventListener("pointercancel", onRelease);
      host.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      reduce.removeEventListener("change", onMotionPref);
      probe.remove();
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
