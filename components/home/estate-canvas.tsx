"use client";

import * as React from "react";

/**
 * Live terraced hillside at blue hour (dark) or morning mist (light).
 * Raw WebGL2, one full-screen triangle, no dependencies.
 *
 * - Colours come from CSS tokens, so the scene follows the theme.
 * - Pointer lifts nearby terraces and parts the mist (spring-smoothed).
 * - Scrolling the hero walks the camera up the hill.
 * - Pauses offscreen and in background tabs; drops resolution when slow;
 *   draws one still frame under prefers-reduced-motion; survives context loss.
 * The CSS poster underneath stays visible if WebGL is unavailable.
 */

const VERT = `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FRAG = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPtr;
uniform float uPtrOn;
uniform float uScroll;
uniform float uDark;
uniform vec3 uSkyTop, uSkyLow, uFar, uNear, uLine, uLamp, uMist;
out vec4 outColor;

// Integer hashes: exact on lattice points, so neighbouring noise cells always
// agree at their shared edge (sin/fract hashes drift under compiler FMA and tear).
uint pcg(uint v) {
  uint s = v * 747796405u + 2891336453u;
  uint w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u;
  return (w >> 22u) ^ w;
}
float h1(float n) { return float(pcg(uint(int(n) + 65536))) / 4294967295.0; }
float n1(float x) {
  float i = floor(x), f = fract(x);
  float u = f * f * (3.0 - 2.0 * f);
  return mix(h1(i), h1(i + 1.0), u);
}
float fbm1(float x) {
  float a = 0.5, s = 0.0;
  for (int i = 0; i < 5; i++) { s += a * n1(x); x = x * 2.03 + 0.37; a *= 0.5; }
  return s;
}
float h2(vec2 p) {
  uvec2 q = uvec2(ivec2(p) + 65536);
  return float(pcg(q.x + pcg(q.y))) / 4294967295.0;
}
float n2(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(h2(i), h2(i + vec2(1, 0)), u.x),
             mix(h2(i + vec2(0, 1)), h2(i + 1.0), u.x), u.y);
}
float fbm2(vec2 p) {
  float a = 0.5, s = 0.0;
  for (int i = 0; i < 4; i++) { s += a * n2(p); p = p * 2.02 + vec2(1.7, 9.2); a *= 0.5; }
  return s;
}

const int N = 6;

float ridgeAt(float x, float fi, float t, float asp) {
  float base = mix(0.74, 0.16, t) - uScroll * mix(0.06, 0.55, t);
  float amp = mix(0.05, 0.2, t);
  float freq = mix(1.35, 0.6, t);
  float r = base + amp * (fbm1(x * freq + fi * 3.71) - 0.5) * 2.0;
  r += mix(0.05, 0.2, t) * (x / asp - 0.45); // the hill rises to the right
  float d = x - uPtr.x * asp;
  r += uPtrOn * mix(0.004, 0.045, t) * exp(-d * d * 5.0);
  return r;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float asp = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * asp, uv.y);
  vec2 ptr = vec2(uPtr.x * asp, uPtr.y);

  vec3 col = mix(uSkyLow, uSkyTop, smoothstep(0.2, 1.0, uv.y));
  // horizon glow behind the far ridge
  col += uLine * 0.05 * uDark * exp(-pow((uv.y - 0.62) * 4.0, 2.0));

  for (int i = 0; i < N; i++) {
    float fi = float(i);
    float t = fi / float(N - 1); // 0 far .. 1 near
    float ridge = ridgeAt(p.x, fi, t, asp);

    // valley mist sits in front of farther layers, behind this one
    float mz = fbm2(vec2(p.x * 1.3 - uTime * 0.012 * (1.0 + t), p.y * 5.0 + fi * 2.3));
    float band = exp(-pow((p.y - ridge - 0.015) * 14.0, 2.0));
    float part = 1.0 - uPtrOn * 0.75 * exp(-dot(p - ptr, p - ptr) * 16.0);
    col = mix(col, uMist, smoothstep(0.35, 0.85, mz) * band * (0.55 - 0.3 * t) * part);

    float below = ridge - p.y;
    if (below > 0.0) {
      float dens = mix(30.0, 12.0, t);
      float s = (below + 0.004 * sin(p.x * 9.0 + fi * 2.0)) * dens;
      float fr = fract(s);
      vec3 layer = mix(uFar, uNear, t);
      // each terrace is lit at its lip and falls into shade toward the next
      layer *= mix(1.04, 0.92, smoothstep(0.0, 1.0, fr));
      // atmosphere: distance fades to the sky
      layer = mix(layer, uSkyLow, (1.0 - t) * 0.5);
      // deeper into the hill reads darker
      layer *= 1.0 - smoothstep(0.0, 0.6, below) * 0.18 * t;

      float w = fwidth(s);
      float line = 1.0 - smoothstep(0.0, w * 1.4, min(fr, 1.0 - fr));
      float lineA = mix(0.12, 0.42, t) * mix(0.75, 1.0, uDark);
      layer = mix(layer, uLine, line * lineA * smoothstep(0.0, 0.02, below));

      // lit contour along the ridge itself
      float rim = 1.0 - smoothstep(0.0, max(fwidth(below) * 2.0, 0.002), below);
      layer = mix(layer, uLine, rim * mix(0.25, 0.7, t));

      col = layer;

      // lamps: a few amber points along the near terraces
      if (t > 0.5) {
        float cells = 11.0;
        float c = floor(p.x * cells);
        float hc = h1(c + fi * 17.0);
        if (hc > 0.72) {
          float lx = (c + 0.25 + 0.5 * h1(c * 3.1 + fi)) / cells;
          float k = floor(hc * 9.0) + 1.0;
          float ly = ridgeAt(lx, fi, t, asp) - k / dens;
          vec2 dv = p - vec2(lx, ly);
          float d2 = dot(dv, dv);
          float tw = 0.75 + 0.25 * sin(uTime * (0.6 + hc) + hc * 40.0);
          float glow = exp(-d2 * 24000.0) + 0.35 * exp(-d2 * 900.0);
          col += uLamp * glow * tw * mix(0.55, 1.0, uDark);
        }
      }
    }
  }

  // gentle vignette and dither against banding
  col *= 1.0 - 0.12 * uDark * length(uv - vec2(0.55, 0.6));
  col += (h2(gl_FragCoord.xy + fract(uTime)) - 0.5) / 255.0 * 2.0;
  outColor = vec4(col, 1.0);
}`;

type RGB = [number, number, number];

const hex = (h: string): RGB => {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};
const mix = (a: RGB, b: RGB, t: number): RGB => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];
const scale = (a: RGB, k: number): RGB => [a[0] * k, a[1] * k, a[2] * k];

/** Resolve a CSS custom property to linear-ish sRGB 0..1 via a probe element. */
function readColor(probe: HTMLElement, token: string, fallback: string): RGB {
  probe.style.color = `var(${token}, ${fallback})`;
  const m = getComputedStyle(probe).color.match(/[\d.]+/g);
  if (!m || m.length < 3) return hex(fallback);
  const isFloat = getComputedStyle(probe).color.startsWith("color(");
  const v = m.slice(0, 3).map(Number);
  return (isFloat ? v : v.map((x) => x / 255)) as RGB;
}

function palette(probe: HTMLElement) {
  const dark = document.documentElement.classList.contains("dark");
  const ground = readColor(probe, "--ground", dark ? "#0b1030" : "#eef1ec");
  const field = readColor(probe, "--field", dark ? "#141b44" : "#e3e8e1");
  const contour = readColor(probe, "--contour", dark ? "#6fd6f4" : "#0b6f8c");
  const lamp = readColor(probe, "--lamp", dark ? "#f3b25e" : "#97500f");
  const ink: RGB = dark ? hex("#e9edf3") : hex("#0a1665");
  if (dark) {
    return {
      dark: 1,
      skyTop: scale(ground, 0.85),
      skyLow: mix(field, contour, 0.14),
      far: mix(field, contour, 0.08),
      near: scale(ground, 0.72),
      line: contour,
      lamp: hex("#f3b25e"),
      mist: mix(field, ink, 0.2),
    };
  }
  return {
    dark: 0,
    skyTop: mix(ground, hex("#ffffff"), 0.6),
    skyLow: mix(ground, contour, 0.05),
    far: mix(ground, ink, 0.05),
    near: mix(field, ink, 0.1),
    line: contour,
    lamp: mix(lamp, hex("#f3b25e"), 0.5),
    mist: mix(ground, hex("#ffffff"), 0.7),
  };
}

export function EstateCanvas({ className }: { className?: string }) {
  const ref = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const probe = document.createElement("span");
    probe.style.display = "none";
    host.appendChild(probe);

    let gl: WebGL2RenderingContext | null = null;
    let prog: WebGLProgram | null = null;
    let u: Record<string, WebGLUniformLocation | null> = {};
    let colors = palette(probe);
    let raf = 0;
    let visible = true;
    let resScale = 1;
    let slowFrames = 0;
    let last = performance.now();
    let time = 0;
    const start = performance.now();

    // spring-smoothed pointer
    const ptr = { x: 0.7, y: 0.4, tx: 0.7, ty: 0.4, vx: 0, vy: 0, on: 0, ton: 0 };

    const compile = (type: number, src: string) => {
      const s = gl!.createShader(type)!;
      gl!.shaderSource(s, src);
      gl!.compileShader(s);
      if (!gl!.getShaderParameter(s, gl!.COMPILE_STATUS)) {
        console.warn("[estate]", gl!.getShaderInfoLog(s));
        return null;
      }
      return s;
    };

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
      const vs = compile(gl.VERTEX_SHADER, VERT);
      const fs = compile(gl.FRAGMENT_SHADER, FRAG);
      if (!vs || !fs) return false;
      prog = gl.createProgram()!;
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
      gl.useProgram(prog);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, "aPos");
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      u = {};
      for (const name of [
        "uRes", "uTime", "uPtr", "uPtrOn", "uScroll", "uDark",
        "uSkyTop", "uSkyLow", "uFar", "uNear", "uLine", "uLamp", "uMist",
      ]) u[name] = gl.getUniformLocation(prog, name);
      return true;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5) * resScale;
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };

    const draw = () => {
      if (!gl || !prog) return;
      resize();
      gl.viewport(0, 0, canvas.width, canvas.height);
      const rect = host.getBoundingClientRect();
      const scroll = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height)));
      gl.uniform2f(u.uRes, canvas.width, canvas.height);
      gl.uniform1f(u.uTime, time);
      gl.uniform2f(u.uPtr, ptr.x, ptr.y);
      gl.uniform1f(u.uPtrOn, ptr.on);
      gl.uniform1f(u.uScroll, scroll);
      gl.uniform1f(u.uDark, colors.dark);
      gl.uniform3fv(u.uSkyTop, colors.skyTop);
      gl.uniform3fv(u.uSkyLow, colors.skyLow);
      gl.uniform3fv(u.uFar, colors.far);
      gl.uniform3fv(u.uNear, colors.near);
      gl.uniform3fv(u.uLine, colors.line);
      gl.uniform3fv(u.uLamp, colors.lamp);
      gl.uniform3fv(u.uMist, colors.mist);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas.dataset.ready = "";
    };

    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      time = (now - start) / 1000;

      // critically-damped-ish spring toward the pointer
      const k = 60, c = 14;
      ptr.vx += ((ptr.tx - ptr.x) * k - ptr.vx * c) * dt;
      ptr.vy += ((ptr.ty - ptr.y) * k - ptr.vy * c) * dt;
      ptr.x += ptr.vx * dt;
      ptr.y += ptr.vy * dt;
      ptr.on += (ptr.ton - ptr.on) * Math.min(1, dt * 4);

      draw();

      // adaptive resolution: sustained slow frames drop the render scale
      if (dt > 0.024) slowFrames++;
      else slowFrames = Math.max(0, slowFrames - 1);
      if (slowFrames > 30 && resScale > 0.5) {
        resScale = Math.max(0.5, resScale - 0.15);
        slowFrames = 0;
      }
      schedule();
    };

    const schedule = () => {
      if (!raf && visible && !document.hidden && !reduce.matches) {
        raf = requestAnimationFrame(frame);
      }
    };

    const stillFrame = () => {
      if (reduce.matches || !visible) draw();
    };

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType === "touch") return; // touch scrolls; don't fight it
      const r = host.getBoundingClientRect();
      ptr.tx = (e.clientX - r.left) / r.width;
      ptr.ty = 1 - (e.clientY - r.top) / r.height;
      ptr.ton = 1;
    };
    const onLeave = () => {
      ptr.ton = 0;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        last = performance.now();
        schedule();
      }
    });

    const themeObserver = new MutationObserver(() => {
      colors = palette(probe);
      stillFrame();
    });

    const onVisibility = () => {
      last = performance.now();
      schedule();
    };
    const onResize = () => stillFrame();
    const onMotionPref = () => (reduce.matches ? draw() : schedule());

    const onLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(raf);
      raf = 0;
      gl = null;
      prog = null;
    };
    const onRestored = () => {
      if (init()) {
        draw();
        schedule();
      }
    };

    if (!init()) {
      probe.remove();
      return; // poster stays
    }

    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", onRestored);
    host.addEventListener("pointermove", onPointer, { passive: true });
    host.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("resize", onResize, { passive: true });
    reduce.addEventListener("change", onMotionPref);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    io.observe(canvas);

    draw();
    schedule();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      themeObserver.disconnect();
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
      host.removeEventListener("pointermove", onPointer);
      host.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", onResize);
      reduce.removeEventListener("change", onMotionPref);
      probe.remove();
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
