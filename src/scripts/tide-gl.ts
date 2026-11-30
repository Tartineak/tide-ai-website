/**
 * “等深线潮汐” —— a full-screen contour-line shader.
 * Contours of a slowly drifting noise field read like a sea chart at night;
 * every fifth line is an index contour, and the cursor lifts the water locally.
 *
 * One WebGL2 context, one triangle, paused when off-screen, hidden tab, or motion is off.
 * Falls back to the static SVG in TideBackdrop.astro when WebGL2 is unavailable.
 */

const VERT = /* glsl */ `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FRAG = /* glsl */ `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uHover;
out vec4 outColor;

// Simplex 3D noise — Ian McEwan, Ashima Arts (MIT License)
vec3 mod289(vec3 x){ return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x){ return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x){ return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r){ return 1.79284291400159 - 0.85373472095314 * r; }
float snoise(vec3 v){
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
            i.z + vec4(0.0, i1.z, i2.z, 1.0))
          + i.y + vec4(0.0, i1.y, i2.y, 1.0))
          + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float asp = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * asp, uv.y);
  vec2 m = vec2(uMouse.x * asp, uMouse.y);
  vec2 d = p - m;
  float bump = exp(-dot(d, d) * 11.0) * uHover;

  float t = uTime * 0.035;
  float n = snoise(vec3(p * vec2(0.85, 1.6), t)) * 0.36
          + snoise(vec3(p * vec2(2.2, 3.0) + 4.7, t * 1.7)) * 0.09;
  n += uv.y * 1.3;          // bands run roughly along the horizon, like tide lines
  n += bump * 0.22;         // the cursor lifts the water

  float k = 18.0;
  float v = n * k;
  float aa = fwidth(v);
  float f = fract(v);
  float dist = min(f, 1.0 - f);
  float idx = floor(v + 0.5);
  float major = 1.0 - step(0.5, mod(idx, 5.0));
  float w = aa * (0.55 + major * 0.75);
  float line = 1.0 - smoothstep(w, w + aa * 1.2, dist);

  // patches of “blue tears” drifting through the water
  float bloom = smoothstep(0.42, 0.95, snoise(vec3(p * 0.75 + 11.0, t * 2.4)));
  float glow = clamp(bloom * 0.8 + bump * 1.3, 0.0, 1.0);

  vec3 top = vec3(0.027, 0.047, 0.066);
  vec3 bottom = vec3(0.010, 0.020, 0.030);
  vec3 col = mix(bottom, top, uv.y);

  vec3 minorCol = vec3(0.47, 0.62, 0.66);
  vec3 tearCol = vec3(0.36, 0.88, 0.90);
  vec3 lc = mix(minorCol, tearCol, glow);
  float a = line * (0.12 + major * 0.16 + glow * 0.5);
  a *= 0.6 + 0.4 * smoothstep(1.0, 0.55, uv.y);
  col += lc * a;

  outColor = vec4(col, 1.0);
}`;

function compile(gl: WebGL2RenderingContext, type: number, src: string) {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    console.warn('[tide-gl]', gl.getShaderInfoLog(s));
    gl.deleteShader(s);
    return null;
  }
  return s;
}

export function mountTide(canvas: HTMLCanvasElement) {
  const host = canvas.parentElement as HTMLElement;
  const fail = () => host.classList.add('no-gl');

  const gl = canvas.getContext('webgl2', {
    antialias: false,
    alpha: false,
    depth: false,
    stencil: false,
    powerPreference: 'low-power',
  });
  if (!gl) return fail();

  const vs = compile(gl, gl.VERTEX_SHADER, VERT);
  const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
  const prog = gl.createProgram();
  if (!vs || !fs || !prog) return fail();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return fail();
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(prog, 'aPos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(prog, 'uRes');
  const uTime = gl.getUniformLocation(prog, 'uTime');
  const uMouse = gl.getUniformLocation(prog, 'uMouse');
  const uHover = gl.getUniformLocation(prog, 'uHover');

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let paused = document.documentElement.classList.contains('motion-off');
  let onScreen = true;
  let raf = 0;
  let last = 0;
  let time = 24; // start mid-drift so the first frame already has shape
  const mouse = { x: 0.72, y: 0.42, tx: 0.72, ty: 0.42, h: 0, th: 0 };

  const draw = () => {
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, time);
    gl.uniform2f(uMouse, mouse.x, mouse.y);
    gl.uniform1f(uHover, mouse.h);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const resize = () => {
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const budget = 2_400_000; // pixels — keeps weak GPUs cool on big screens
    if (r.width * r.height * dpr * dpr > budget) dpr = Math.sqrt(budget / (r.width * r.height));
    const w = Math.max(1, Math.round(r.width * dpr));
    const h = Math.max(1, Math.round(r.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
    draw();
  };

  const running = () => !reduce && !paused && onScreen && !document.hidden;

  const frame = (now: number) => {
    raf = 0;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    time += dt;
    const k = 1 - Math.pow(0.0025, dt);
    mouse.x += (mouse.tx - mouse.x) * k;
    mouse.y += (mouse.ty - mouse.y) * k;
    mouse.h += (mouse.th - mouse.h) * k * 0.6;
    draw();
    if (running()) raf = requestAnimationFrame(frame);
  };

  const start = () => {
    if (raf || !running()) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };

  const stop = () => {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  };

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = canvas.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = 1 - (e.clientY - r.top) / r.height;
      const inside = x >= 0 && x <= 1 && y >= 0 && y <= 1;
      mouse.tx = x;
      mouse.ty = y;
      mouse.th = inside ? 1 : 0;
    },
    { passive: true },
  );

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver((entries) => {
    onScreen = entries[0]?.isIntersecting ?? true;
    onScreen ? start() : stop();
  }).observe(canvas);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  document.addEventListener('tide:motion', (e) => {
    paused = !(e as CustomEvent<{ on: boolean }>).detail.on;
    paused ? stop() : start();
  });
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    stop();
    host.classList.remove('gl-ready');
    fail();
  });

  resize();
  host.classList.add('gl-ready');
  start();
}
