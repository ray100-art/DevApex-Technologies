"use client";

import { useEffect, useRef } from "react";

/*
 * A 3D field of glowing points that rolls like a calm sea and ripples where the mouse is.
 * Plain WebGL (no library), one draw call. It starts only after the page is idle, pauses
 * when off-screen or in a background tab, and draws a single still frame for reduced motion.
 * It stays hidden where WebGL would run in software, and freezes on its current frame if
 * the device cannot keep up, so it never slows the page down.
 */

const VERT = `
attribute vec2 a_grid;          // x: -1..1 across, y: 0 (near) .. 1 (far)
uniform float u_time;
uniform vec2 u_mouse;           // -1..1 over the hero section
uniform float u_aspect;
uniform float u_size;
varying float v_alpha;
varying float v_h;

void main() {
  float x = a_grid.x * mix(3.0, 12.0, a_grid.y); // wider with distance so the horizon spans the screen
  float z = mix(0.7, 9.0, a_grid.y);
  float t = u_time;

  float h = sin(x * 0.9 + t * 0.55) * 0.16
          + sin(z * 0.75 - t * 0.42 + x * 0.35) * 0.22
          + sin((x + z) * 1.6 + t * 0.8) * 0.05;

  // Ripple around the point of the field under the mouse
  vec2 m = vec2(u_mouse.x * 2.6, mix(1.4, 4.6, 0.5 - u_mouse.y * 0.5));
  float d = distance(vec2(x, z), m);
  h += 0.22 * exp(-d * d * 0.7) * sin(d * 4.5 - t * 2.6);

  float y = h - 0.95;
  float f = 1.7;
  // Perspective projection; the 0.32 * z term raises the horizon above the middle of the canvas
  gl_Position = vec4(x * f / u_aspect, y * f + 0.32 * z, 0.0, z);
  gl_PointSize = clamp(u_size / z, 1.0, 6.0);

  float edge = smoothstep(1.0, 0.7, abs(a_grid.x));
  float far = smoothstep(1.0, 0.45, a_grid.y);
  float near = smoothstep(0.0, 0.12, a_grid.y);
  v_alpha = edge * far * near;
  v_h = h;
}
`;

const FRAG = `
precision mediump float;
uniform vec3 u_c1;
uniform vec3 u_c2;
varying float v_alpha;
varying float v_h;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r = dot(c, c);
  if (r > 0.25) discard;
  float soft = smoothstep(0.25, 0.02, r);
  vec3 col = mix(u_c1, u_c2, clamp(v_h * 1.9 + 0.5, 0.0, 1.0));
  float a = v_alpha * soft * clamp(0.6 + v_h * 1.3, 0.2, 1.0);
  gl_FragColor = vec4(col * a, a); // premultiplied alpha
}
`;

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
}

export function HeroField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const section = canvas?.parentElement;
    if (!canvas || !section) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let gl: WebGLRenderingContext | null = null;
    let raf = 0;
    let visible = true;
    let running = false;
    let last = 0;
    let time = 0;
    const target = { x: 0, y: 0 };
    const mouse = { x: 0, y: 0 };
    let uniforms: Record<string, WebGLUniformLocation | null> = {};
    let count = 0;
    let disposed = false;
    let watchFrames = 0;
    let watchStart = 0;
    const cleanups: (() => void)[] = [];

    const resize = () => {
      if (!gl) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
      gl.uniform1f(uniforms.u_aspect, w / h);
      gl.uniform1f(uniforms.u_size, 6.5 * dpr);
    };

    const draw = () => {
      if (!gl) return;
      mouse.x += (target.x - mouse.x) * 0.05;
      mouse.y += (target.y - mouse.y) * 0.05;
      gl.uniform1f(uniforms.u_time, time);
      gl.uniform2f(uniforms.u_mouse, mouse.x, mouse.y);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.POINTS, 0, count);
    };

    const frame = (now: number) => {
      if (!running) return;
      const raw = last ? (now - last) / 1000 : 0;
      const dt = Math.min(raw, 0.05);
      last = now;
      // Watchdog: measure the first 1.5 s of animation; below 30 fps, freeze on the current frame.
      if (watchStart >= 0) {
        if (!watchStart) watchStart = now;
        watchFrames++;
        const elapsed = (now - watchStart) / 1000;
        if (elapsed >= 1.5) {
          if (watchFrames / elapsed < 30) {
            stopped = true;
            pause();
            return;
          }
          watchStart = -1; // passed; stop measuring
        }
      }
      time += dt;
      draw();
      raf = requestAnimationFrame(frame);
    };

    let stopped = false;
    const play = () => {
      if (running || stopped || reduce || !visible || document.hidden || !gl) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame(frame);
    };
    const pause = () => {
      running = false;
      cancelAnimationFrame(raf);
      // A pause during the watchdog window would read as slow frames, so measure again on resume.
      if (watchStart > 0) {
        watchStart = 0;
        watchFrames = 0;
      }
    };

    const start = () => {
      if (disposed) return;
      gl = canvas.getContext("webgl", {
        alpha: true,
        antialias: false,
        premultipliedAlpha: true,
        powerPreference: "low-power",
        failIfMajorPerformanceCaveat: true, // no field on software-only WebGL
      });
      if (!gl) return;

      const vs = compile(gl, gl.VERTEX_SHADER, VERT);
      const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
      const prog = gl.createProgram();
      if (!vs || !fs || !prog) return;
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
      gl.useProgram(prog);

      // Fewer points on small screens
      const small = canvas.clientWidth < 768;
      const cols = small ? 90 : 170;
      const rows = small ? 46 : 74;
      const grid = new Float32Array(cols * rows * 2);
      let i = 0;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          grid[i++] = (c / (cols - 1)) * 2 - 1;
          grid[i++] = r / (rows - 1);
        }
      }
      count = cols * rows;
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, grid, gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, "a_grid");
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

      for (const n of ["u_time", "u_mouse", "u_aspect", "u_size", "u_c1", "u_c2"]) uniforms[n] = gl.getUniformLocation(prog, n);
      gl.uniform3fv(uniforms.u_c1, hex("#3b82f6")); // blue
      gl.uniform3fv(uniforms.u_c2, hex("#2dd4bf")); // teal, close to the accent
      gl.disable(gl.DEPTH_TEST);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.clearColor(0, 0, 0, 0);

      resize();
      time = 4; // start mid-swell rather than flat
      draw();
      canvas.dataset.ready = "true";

      const ro = new ResizeObserver(() => {
        resize();
        if (!running) draw();
      });
      ro.observe(canvas);
      cleanups.push(() => ro.disconnect());

      const io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        if (visible) play();
        else pause();
      });
      io.observe(canvas);
      cleanups.push(() => io.disconnect());

      const onVis = () => (document.hidden ? pause() : play());
      document.addEventListener("visibilitychange", onVis);
      cleanups.push(() => document.removeEventListener("visibilitychange", onVis));

      const onMove = (e: PointerEvent) => {
        const r = section.getBoundingClientRect();
        target.x = ((e.clientX - r.left) / r.width) * 2 - 1;
        target.y = ((e.clientY - r.top) / r.height) * 2 - 1;
      };
      section.addEventListener("pointermove", onMove);
      cleanups.push(() => section.removeEventListener("pointermove", onMove));

      const onLost = (e: Event) => {
        e.preventDefault();
        pause();
        gl = null;
        delete canvas.dataset.ready;
      };
      canvas.addEventListener("webglcontextlost", onLost);
      cleanups.push(() => canvas.removeEventListener("webglcontextlost", onLost));

      play();
    };

    // Wait until the browser is idle so the field never competes with the first paint.
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    const idleId = w.requestIdleCallback ? w.requestIdleCallback(start, { timeout: 2500 }) : window.setTimeout(start, 900);

    return () => {
      disposed = true;
      if (w.cancelIdleCallback) w.cancelIdleCallback(idleId);
      else window.clearTimeout(idleId);
      pause();
      cleanups.forEach((fn) => fn());
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
      uniforms = {};
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="hero-field pointer-events-none absolute inset-x-0 bottom-0 h-[72%] w-full"
    />
  );
}
