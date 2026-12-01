/**
 * 首屏 3D：「夜海潮汐」
 *  - 星空：真实全天星图与银河（Solar System Scope，CC BY 4.0，页脚已署名），再叠一层会闪烁的亮星；没有月亮
 *  - 海面：Gerstner 波浪（真实海浪的经典模型：浪峰尖、浪谷缓）铺满画面下大半，
 *          反射星空，地平线上一束青色天光在浪上碎成光路，浪尖有“蓝眼泪”般的荧光
 *  - 品牌元素：随涌浪起伏、向岸边推进的“数据光点”，一部分排成一行行流动的虚线
 *  - 交互：鼠标划过海面会激起一圈涟漪；镜头随鼠标轻微视差
 *  - 后期：泛光、电影感调色、暗角与颗粒
 *
 * 参考：GPU Gems 第 1 章 Gerstner 波公式；three.js 官方水面示例。代码为本项目自写。
 * 按需加载；手机和低配设备用更少的网格和光点、更小的星图；
 * 离开屏幕 / 隐藏标签页 / 关闭动效时暂停；“减少动态效果”时只渲染一帧。
 */
import {
  ACESFilmicToneMapping,
  AdditiveBlending,
  BackSide,
  BufferAttribute,
  BufferGeometry,
  Matrix3,
  Mesh,
  PerspectiveCamera,
  Plane,
  Points,
  Raycaster,
  RepeatWrapping,
  SRGBColorSpace,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  Texture,
  TextureLoader,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

/* ------------------------------------------------------------------ */
/* shared GLSL                                                         */
/* ------------------------------------------------------------------ */
const NOISE = /* glsl */ `
vec3 mod289(vec3 x){ return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x){ return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x){ return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r){ return 1.79284291400159 - 0.85373472095314 * r; }
// Simplex 3D noise — Ian McEwan, Ashima Arts (MIT License)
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
}`;

/* the night sky, shared by the dome and the sea's reflection (linear colour; the output pass converts to sRGB) */
const SKY = /* glsl */ `
uniform sampler2D uStars;
uniform mat3 uGal;
uniform vec3 uGlow;
uniform float uExposure;
const vec3 ZENITH  = vec3(0.0035, 0.0070, 0.0140);
const vec3 HORIZON = vec3(0.0100, 0.0300, 0.0430);
const vec3 TEAL    = vec3(0.180, 0.700, 0.760);
vec3 skyColor(vec3 d, float stars) {
  float y = max(d.y, 0.0);
  vec3 col = mix(HORIZON, ZENITH, pow(y, 0.45));
  // a low band of sea-coloured light on the horizon, strongest toward the glow
  float s = max(dot(normalize(vec3(d.x, y, d.z)), uGlow), 0.0);
  col += TEAL * (exp(-y * 9.0) * 0.022 + pow(s, 6.0) * 0.04 + pow(s, 48.0) * 0.06);
  if (stars > 0.0) {
    vec3 g = uGal * d;
    float lon = atan(g.y, g.x);
    float lat = asin(clamp(g.z, -1.0, 1.0));
    vec2 uv = vec2(0.5 - lon / 6.28318, 0.5 + lat / 3.14159);
    vec3 t = texture2D(uStars, uv).rgb;
    col += pow(t, vec3(1.08)) * uExposure * smoothstep(0.0, 0.16, d.y) * stars;
  }
  return col;
}`;

/* Gerstner waves (GPU Gems ch. 1): x,y direction in xz; z steepness; w wavelength */
const WAVES = /* glsl */ `
uniform float uAmp;
uniform vec3 uRipple;
uniform float uRippleAmp;
const float G = 9.81;
vec4 W[6];
void initWaves() {
  W[0] = vec4( 0.16, 1.00, 0.150, 64.0);
  W[1] = vec4(-0.52, 0.85, 0.130, 38.0);
  W[2] = vec4( 0.74, 0.67, 0.110, 24.0);
  W[3] = vec4(-0.22, 1.00, 0.095, 15.0);
  W[4] = vec4( 0.94, 0.33, 0.080, 9.6);
  W[5] = vec4(-0.80, 0.60, 0.065, 6.2);
}
vec3 gerstner(vec2 p, float t, inout vec3 tangent, inout vec3 binormal) {
  vec3 o = vec3(p.x, 0.0, p.y);
  for (int i = 0; i < 6; i++) {
    vec2 d = normalize(W[i].xy);
    float s = W[i].z * uAmp;
    float k = 6.28318 / W[i].w;
    float c = sqrt(G / k);
    float f = k * (dot(d, p) - c * t);
    float a = s / k;
    float sf = sin(f), cf = cos(f);
    o.x += d.x * a * cf;
    o.y += a * sf;
    o.z += d.y * a * cf;
    tangent  += vec3(-d.x * d.x * s * sf, d.x * s * cf, -d.x * d.y * s * sf);
    binormal += vec3(-d.x * d.y * s * sf, d.y * s * cf, -d.y * d.y * s * sf);
  }
  return o;
}
// the pointer's ripple: a ring spreading from where the pointer touches the water
float rippleH(vec2 p, float t) {
  float d = length(p - uRipple.xz) + 0.001;
  return uRippleAmp * 0.55 * exp(-d * 0.05) * sin(d * 0.75 - t * 3.6);
}
vec2 rippleGrad(vec2 p, float t) {
  vec2 v = p - uRipple.xz;
  float d = length(v) + 0.001;
  float e = exp(-d * 0.05);
  float dh = uRippleAmp * 0.55 * e * (0.75 * cos(d * 0.75 - t * 3.6) - 0.05 * sin(d * 0.75 - t * 3.6));
  return dh * v / d;
}`;

const SKY_VERT = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = normalize((modelMatrix * vec4(position, 1.0)).xyz - cameraPosition);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position.z = gl_Position.w;
}`;

const SKY_FRAG = /* glsl */ `
${SKY}
uniform float uFade;
varying vec3 vDir;
void main() {
  gl_FragColor = vec4(skyColor(normalize(vDir), uFade), 1.0);
}`;

const STAR_VERT = /* glsl */ `
uniform float uTime;
uniform float uPixel;
attribute vec3 aStar; // x: size, y: phase, z: luminance
varying float vLum;
void main() {
  float tw = 0.55 + 0.45 * sin(uTime * (0.8 + aStar.y * 2.2) + aStar.y * 50.0);
  vLum = aStar.z * tw;
  gl_PointSize = aStar.x * uPixel;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_Position.z = gl_Position.w * 0.9999;
}`;

const STAR_FRAG = /* glsl */ `
uniform float uFade;
varying float vLum;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  float core = smoothstep(0.5, 0.0, d);
  // a faint four-point diffraction cross on the brightest stars
  float ray = max(smoothstep(0.06, 0.0, abs(c.x)), smoothstep(0.06, 0.0, abs(c.y))) * smoothstep(0.5, 0.1, d);
  float a = (core * core + ray * 0.35) * vLum * uFade;
  gl_FragColor = vec4(vec3(0.82, 0.94, 1.0) * a, a);
}`;

const SEA_VERT = /* glsl */ `
uniform float uTime;
${WAVES}
varying vec3 vWorld;
varying vec2 vGrid;
varying float vHeight;
void main() {
  initWaves();
  vec2 p = position.xz;
  vec3 t = vec3(1.0, 0.0, 0.0), b = vec3(0.0, 0.0, 1.0);
  vec3 o = gerstner(p, uTime, t, b);
  o.y += rippleH(p, uTime);
  vGrid = p;
  vHeight = o.y;
  vec4 w = modelMatrix * vec4(o, 1.0);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`;

const SEA_FRAG = /* glsl */ `
${NOISE}
${SKY}
uniform float uTime;
${WAVES}
uniform float uFade;
uniform float uTears;
varying vec3 vWorld;
varying vec2 vGrid;
varying float vHeight;

const vec3 DEEP    = vec3(0.0020, 0.0120, 0.0190);
const vec3 SCATTER = vec3(0.0080, 0.0900, 0.1100);
const vec3 GLINT   = vec3(0.700, 0.950, 1.000);
const vec3 TEARS   = vec3(0.250, 0.950, 1.000);

void main() {
  initWaves();
  vec3 t = vec3(1.0, 0.0, 0.0), b = vec3(0.0, 0.0, 1.0);
  gerstner(vGrid, uTime, t, b);
  vec3 n = normalize(cross(b, t));
  vec2 rg = rippleGrad(vGrid, uTime);
  n = normalize(n - vec3(rg.x, 0.0, rg.y));

  vec3 toEye = cameraPosition - vWorld;
  float dist = length(toEye);
  vec3 v = toEye / dist;

  // fine ripples on top of the swell, fading with distance so the far sea never shimmers
  float detail = 1.0 - smoothstep(30.0, 420.0, dist);
  vec2 q = vGrid;
  float tt = uTime;
  vec2 g = vec2(0.0);
  g += vec2(0.50, 0.86) * cos(dot(q, vec2(0.50, 0.86)) * 1.45 - tt * 3.6) * 0.055;
  g += vec2(-0.78, 0.62) * cos(dot(q, vec2(-0.78, 0.62)) * 2.30 - tt * 4.4) * 0.045;
  g += vec2(0.95, -0.30) * cos(dot(q, vec2(0.95, -0.30)) * 3.70 - tt * 5.6) * 0.034;
  g += vec2(0.12, 0.99) * cos(dot(q, vec2(0.12, 0.99)) * 5.90 - tt * 7.1) * 0.024;
  float nn = snoise(vec3(q * 0.09, tt * 0.18));
  g += vec2(nn, -nn) * 0.04;
  n = normalize(n + vec3(-g.x, 0.0, -g.y) * detail);

  float ndv = max(dot(n, v), 0.0);
  float fres = 0.02 + 0.98 * pow(1.0 - ndv, 5.0);
  vec3 r = reflect(-v, n);
  r.y = abs(r.y);
  vec3 sky = skyColor(r, 0.85) * 1.35;

  float crest = clamp(vHeight / (uAmp * 2.4) * 0.5 + 0.5, 0.0, 1.0);
  vec3 col = mix(mix(DEEP, SCATTER, crest * crest), sky, fres);

  // the horizon light breaking into a glittering path on the waves
  float sp = max(dot(r, uGlow), 0.0);
  col += GLINT * (pow(sp, 700.0) * 1.3 + pow(sp, 80.0) * 0.1 + pow(sp, 10.0) * 0.015);

  // bioluminescent "blue tears" sparking on the crests
  float spark = snoise(vec3(vGrid * 0.55, uTime * 0.6));
  float tear = smoothstep(0.72, 0.95, spark) * smoothstep(0.45, 0.85, crest) * detail;
  col += TEARS * tear * 0.55 * uTears;

  // dissolve into the dark at the horizon
  vec3 haze = skyColor(normalize(vec3(-v.x, 0.0, -v.z)), 0.0);
  float fog = 1.0 - exp(-pow(dist * 0.0012, 1.3));
  fog = max(fog, smoothstep(1150.0, 1750.0, dist));
  col = mix(col, haze, fog);

  gl_FragColor = vec4(col * uFade, 1.0);
}`;

/* data points riding the swell toward the shore */
const DATA_VERT = /* glsl */ `
uniform float uTime;
uniform float uPixel;
uniform float uDepth;
${WAVES}
attribute vec4 aSeed; // x: lane offset, y: phase, z: size, w: row flag
varying float vAlpha;
varying float vRow;
void main() {
  initWaves();
  vec2 p = position.xz;
  p.y = -uDepth + mod(p.y + uDepth + uTime * (4.0 + aSeed.y * 3.0), uDepth + 14.0);
  vec3 t = vec3(1.0, 0.0, 0.0), b = vec3(0.0, 0.0, 1.0);
  vec3 o = gerstner(p, uTime, t, b);
  o.y += rippleH(p, uTime) + 0.3;
  vec4 mv = viewMatrix * vec4(o, 1.0);
  float dist = -mv.z;
  float crest = clamp(o.y / (uAmp * 2.4) * 0.5 + 0.5, 0.0, 1.0);
  float tw = 0.55 + 0.45 * sin(uTime * (1.5 + aSeed.y * 2.0) + aSeed.y * 40.0);
  vAlpha = (0.35 + crest * 1.2) * tw
         * smoothstep(3.0, 16.0, dist)
         * (1.0 - smoothstep(uDepth * 0.7, uDepth, dist));
  vRow = aSeed.w;
  gl_PointSize = aSeed.z * uPixel * (130.0 / max(dist, 1.0)) * (1.0 + aSeed.w * 0.3);
  gl_PointSize = clamp(gl_PointSize, 1.5, 12.0 * uPixel);
  gl_Position = projectionMatrix * mv;
}`;

const DATA_FRAG = /* glsl */ `
uniform float uFade;
varying float vAlpha;
varying float vRow;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  float core = smoothstep(0.5, 0.0, d);
  float a = core * core * vAlpha * uFade;
  vec3 col = mix(vec3(0.3, 0.92, 1.0), vec3(0.85, 1.0, 1.0), core * 0.6 + vRow * 0.2);
  gl_FragColor = vec4(col * a * 2.0, a);
}`;

/* ------------------------------------------------------------------ */
/* film look: grade, vignette, grain (after tone mapping)               */
/* ------------------------------------------------------------------ */
const FilmShader = {
  uniforms: { tDiffuse: { value: null as Texture | null }, uTime: { value: 0 }, uRes: { value: new Vector2(1, 1) } },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform vec2 uRes;
    varying vec2 vUv;
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      float l = dot(c.rgb, vec3(0.2126, 0.7152, 0.0722));
      c.rgb = mix(c.rgb * vec3(0.92, 1.0, 1.05), c.rgb * vec3(1.03, 1.0, 0.97), smoothstep(0.35, 0.9, l));
      vec2 p = vUv - 0.5;
      float vig = smoothstep(0.9, 0.3, length(p * vec2(1.0, 1.2)));
      c.rgb *= mix(0.68, 1.0, vig);
      float n = fract(sin(dot(floor(vUv * uRes) + fract(uTime * 7.0) * 113.0, vec2(12.9898, 78.233))) * 43758.5453);
      c.rgb += (n - 0.5) * 0.026;
      gl_FragColor = c;
    }`,
};

/* ------------------------------------------------------------------ */
/* helpers                                                             */
/* ------------------------------------------------------------------ */
function rand(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** world direction → galactic frame, so the Milky Way crosses the sky at a pleasing angle */
function galacticFrame() {
  const x = new Vector3(-0.55, 0.42, -1).normalize();
  const hint = new Vector3(0.5, 0.55, 0.65);
  const z = hint.sub(x.clone().multiplyScalar(hint.dot(x))).normalize();
  const y = new Vector3().crossVectors(z, x);
  return new Matrix3().set(x.x, x.y, x.z, y.x, y.y, y.z, z.x, z.y, z.z);
}

/**
 * a sea grid shaped like the camera's view: rows packed tightly near the camera and
 * spread out toward the horizon, each row wide enough to cover the field of view
 */
function seaGeometry(rows: number, cols: number) {
  const NEAR = 90;
  const FAR = 1800;
  const pos = new Float32Array(rows * cols * 3);
  for (let r = 0; r < rows; r++) {
    const t = r / (rows - 1);
    const z = NEAR - Math.pow(t, 2.3) * (FAR + NEAR);
    const half = 70 + Math.abs(z - NEAR) * 1.9;
    for (let c = 0; c < cols; c++) {
      const i = (r * cols + c) * 3;
      pos[i] = (c / (cols - 1) - 0.5) * 2 * half;
      pos[i + 1] = 0;
      pos[i + 2] = z;
    }
  }
  const idx = new Uint32Array((rows - 1) * (cols - 1) * 6);
  let k = 0;
  for (let r = 0; r < rows - 1; r++) {
    for (let c = 0; c < cols - 1; c++) {
      const a = r * cols + c;
      const b = a + 1;
      const d = a + cols;
      const e = d + 1;
      // counter-clockwise seen from above, so the faces point up
      idx[k++] = a;
      idx[k++] = b;
      idx[k++] = d;
      idx[k++] = b;
      idx[k++] = e;
      idx[k++] = d;
    }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(pos, 3));
  g.setIndex(new BufferAttribute(idx, 1));
  return g;
}

/** loose points plus a few dotted "rows of data" that ride the swell */
function dataGeometry(count: number, depth: number) {
  const r = rand(27);
  const pos = new Float32Array(count * 3);
  const seed = new Float32Array(count * 4);
  const rows = 9;
  const perRow = Math.max(1, Math.floor((count * 0.36) / rows));
  for (let i = 0; i < count; i++) {
    let x: number;
    let z: number;
    let row = 0;
    if (i < perRow * rows) {
      const ri = Math.floor(i / perRow);
      const j = i % perRow;
      z = -depth * ((ri + 0.5) / rows) + (r() - 0.5) * 3;
      const span = 24 + Math.abs(z) * 0.95;
      x = (j / perRow - 0.5) * 2 * span + (r() - 0.5) * 0.6 + ri * 5;
      row = 1;
    } else {
      z = -r() * depth;
      const span = 20 + Math.abs(z) * 1.0;
      x = (r() - 0.5) * 2 * span;
    }
    pos[i * 3] = x;
    pos[i * 3 + 2] = z;
    seed[i * 4] = r();
    seed[i * 4 + 1] = row ? 0.35 : r();
    seed[i * 4 + 2] = row ? 1.7 : 0.8 + r() * 2.2;
    seed[i * 4 + 3] = row;
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(pos, 3));
  g.setAttribute('aSeed', new BufferAttribute(seed, 4));
  return g;
}

/** twinkling bright stars on the dome, in the upper sky only */
function starGeometry(count: number) {
  const r = rand(11);
  const pos = new Float32Array(count * 3);
  const attr = new Float32Array(count * 3);
  const R = 2800;
  for (let i = 0; i < count; i++) {
    const th = r() * Math.PI * 2;
    const y = 0.06 + Math.pow(r(), 0.8) * 0.94;
    const s = Math.sqrt(1 - y * y);
    pos[i * 3] = Math.cos(th) * s * R;
    pos[i * 3 + 1] = y * R;
    pos[i * 3 + 2] = Math.sin(th) * s * R;
    const big = r() > 0.93;
    attr[i * 3] = big ? 3.4 + r() * 2.2 : 1.1 + r() * 1.2;
    attr[i * 3 + 1] = r();
    attr[i * 3 + 2] = (big ? 1.1 : 0.55) + r() * 0.7;
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(pos, 3));
  g.setAttribute('aStar', new BufferAttribute(attr, 3));
  return g;
}

/* ------------------------------------------------------------------ */
/* scene                                                               */
/* ------------------------------------------------------------------ */
export async function mountTide(canvas: HTMLCanvasElement) {
  const host = canvas.parentElement as HTMLElement;
  const fail = () => host.classList.add('no-gl');
  const soft = host.classList.contains('tide--soft');

  const low =
    Math.min(window.innerWidth, window.innerHeight) < 700 ||
    (navigator.hardwareConcurrency || 8) <= 4 ||
    window.matchMedia('(pointer: coarse)').matches;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance' });
  } catch {
    return fail();
  }
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.setClearColor(0x020507, 1);

  let starTex: Texture;
  try {
    starTex = await new TextureLoader().loadAsync(low ? '/textures/sky-4k.jpg' : '/textures/sky-8k.jpg');
  } catch {
    renderer.dispose();
    return fail();
  }
  starTex.colorSpace = SRGBColorSpace;
  starTex.wrapS = RepeatWrapping;
  starTex.anisotropy = renderer.capabilities.getMaxAnisotropy();

  const scene = new Scene();
  const camera = new PerspectiveCamera(48, 1, 0.1, 6000);

  // the horizon light: low, ahead and to the right, so its glitter path runs clear of the headline
  const glowDir = new Vector3(0.4, 0.05, -0.92).normalize();
  const timeU = { value: 0 };
  const ampU = { value: soft ? 0.55 : 0.82 };
  const rippleU = { value: new Vector3(0, 0, -40) };
  const rippleAmpU = { value: 0 };
  const skyUniforms = {
    uStars: { value: starTex },
    uGal: { value: galacticFrame() },
    uGlow: { value: glowDir },
    uExposure: { value: 5.6 },
  };

  /* sky dome follows the camera */
  const skyMat = new ShaderMaterial({
    vertexShader: SKY_VERT,
    fragmentShader: SKY_FRAG,
    uniforms: { ...skyUniforms, uFade: { value: 0 } },
    side: BackSide,
    depthWrite: false,
  });
  const sky = new Mesh(new SphereGeometry(3000, 64, 32), skyMat);
  sky.renderOrder = -2;
  scene.add(sky);

  const starMat = new ShaderMaterial({
    vertexShader: STAR_VERT,
    fragmentShader: STAR_FRAG,
    uniforms: { uTime: timeU, uPixel: { value: 1 }, uFade: { value: 0 } },
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  const stars = new Points(starGeometry(low ? 110 : 240), starMat);
  stars.renderOrder = -1;
  stars.frustumCulled = false;
  scene.add(stars);

  /* the sea */
  const seaMat = new ShaderMaterial({
    vertexShader: SEA_VERT,
    fragmentShader: SEA_FRAG,
    uniforms: {
      ...skyUniforms,
      uTime: timeU,
      uAmp: ampU,
      uRipple: rippleU,
      uRippleAmp: rippleAmpU,
      uFade: { value: 0 },
      uTears: { value: soft ? 0.5 : 1 },
    },
  });
  const sea = new Mesh(seaGeometry(low ? 150 : 270, low ? 120 : 220), seaMat);
  sea.frustumCulled = false;
  scene.add(sea);

  /* data points */
  const DEPTH = 260;
  const dataMat = new ShaderMaterial({
    vertexShader: DATA_VERT,
    fragmentShader: DATA_FRAG,
    uniforms: {
      uTime: timeU,
      uAmp: ampU,
      uRipple: rippleU,
      uRippleAmp: rippleAmpU,
      uPixel: { value: 1 },
      uDepth: { value: DEPTH },
      uFade: { value: 0 },
    },
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  const data = new Points(dataGeometry(soft ? 700 : low ? 1300 : 2600, DEPTH), dataMat);
  data.frustumCulled = false;
  scene.add(data);

  /* post */
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new Vector2(256, 256), low ? 0.5 : 0.6, 0.5, 0.8);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  const film = new ShaderPass(FilmShader);
  composer.addPass(film);

  /* camera rig: the horizon high in the frame, so the moving sea fills most of the screen */
  const rest = { pos: new Vector3(0, 7, 26), look: new Vector3(6, -15, -120) };
  const intro = { pos: new Vector3(-3, 3, 46), look: new Vector3(3, -8, -120) };
  const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
  const ripple = { amp: 0, target: 0, pos: new Vector3(0, 0, -40) };
  const raycaster = new Raycaster();
  const seaPlane = new Plane(new Vector3(0, 1, 0), 0);
  const ndc = new Vector2();
  const hit = new Vector3();
  const lookAt = new Vector3();
  let scroll = 0;

  let paused = document.documentElement.classList.contains('motion-off');
  let onScreen = true;
  let raf = 0;
  let last = 0;
  // start mid-swell so the very first frame already has shape
  let time = 40;
  let introT = reduce || paused ? 1 : 0;
  let ready = false;

  const resize = () => {
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    let dpr = Math.min(window.devicePixelRatio || 1, low ? 1.25 : 1.6);
    const budget = low ? 1_400_000 : 3_000_000;
    if (r.width * r.height * dpr * dpr > budget) dpr = Math.sqrt(budget / (r.width * r.height));
    renderer.setPixelRatio(dpr);
    renderer.setSize(r.width, r.height, false);
    composer.setPixelRatio(dpr);
    composer.setSize(r.width, r.height);
    film.uniforms.uRes.value.set(r.width * dpr, r.height * dpr);
    camera.aspect = r.width / r.height;
    camera.fov = camera.aspect < 0.9 ? 64 : camera.aspect < 1.3 ? 55 : 48;
    camera.updateProjectionMatrix();
    dataMat.uniforms.uPixel.value = dpr;
    starMat.uniforms.uPixel.value = dpr;
    if (ready) render(0);
  };

  const ease = (t: number) => 1 - Math.pow(1 - t, 3);

  const render = (dt: number) => {
    time += dt;
    if (introT < 1) introT = Math.min(1, introT + dt / 3.4);
    const k = ease(introT);
    const fade = Math.min(1, introT * 1.6);

    const e = 1 - Math.pow(0.002, dt || 0.016);
    ptr.x += (ptr.tx - ptr.x) * e;
    ptr.y += (ptr.ty - ptr.y) * e;
    ripple.amp += (ripple.target - ripple.amp) * e * 0.6;

    camera.position.lerpVectors(intro.pos, rest.pos, k);
    camera.position.x += ptr.x * 2.0;
    camera.position.y += -ptr.y * 0.6 + scroll * 3;
    lookAt.lerpVectors(intro.look, rest.look, k);
    // portrait: lift the horizon high, so the waves fill the space above the headline too
    if (camera.aspect < 0.9) lookAt.y -= 22;
    lookAt.x += ptr.x * 4;
    lookAt.y += -ptr.y * 1.6 + scroll * 14;
    camera.lookAt(lookAt);
    sky.position.copy(camera.position);
    stars.position.copy(camera.position);

    timeU.value = time;
    rippleU.value.copy(ripple.pos);
    rippleAmpU.value = ripple.amp;
    skyMat.uniforms.uFade.value = fade;
    seaMat.uniforms.uFade.value = 0.35 + 0.65 * fade;
    starMat.uniforms.uFade.value = Math.max(0, introT * 1.3 - 0.15);
    dataMat.uniforms.uFade.value = Math.max(0, introT * 1.5 - 0.35);
    film.uniforms.uTime.value = time;

    composer.render(dt);
  };

  const running = () => !reduce && !paused && onScreen && !document.hidden;

  const frame = (now: number) => {
    raf = 0;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const r = canvas.getBoundingClientRect();
    scroll = r.height ? Math.min(1, Math.max(0, -r.top / r.height)) : 0;
    render(dt);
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
    (ev) => {
      if (ev.pointerType !== 'mouse') return;
      const r = canvas.getBoundingClientRect();
      const nx = (ev.clientX - r.left) / r.width;
      const ny = (ev.clientY - r.top) / r.height;
      ptr.tx = Math.max(-1, Math.min(1, nx * 2 - 1));
      ptr.ty = Math.max(-1, Math.min(1, ny * 2 - 1));
      ripple.target = 0;
      if (nx >= 0 && nx <= 1 && ny >= 0 && ny <= 1) {
        ndc.set(nx * 2 - 1, -(ny * 2 - 1));
        raycaster.setFromCamera(ndc, camera);
        if (raycaster.ray.intersectPlane(seaPlane, hit) && hit.distanceTo(camera.position) < 240) {
          ripple.pos.lerp(hit, ripple.amp > 0.05 ? 0.25 : 1);
          ripple.target = 1;
        }
      }
    },
    { passive: true },
  );

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver((entries) => {
    onScreen = entries[0]?.isIntersecting ?? true;
    onScreen ? start() : stop();
  }).observe(canvas);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  document.addEventListener('tide:motion', (ev) => {
    paused = !(ev as CustomEvent<{ on: boolean }>).detail.on;
    if (paused) {
      stop();
      introT = 1;
      render(0);
    } else {
      start();
    }
  });
  canvas.addEventListener('webglcontextlost', (ev) => {
    ev.preventDefault();
    stop();
    host.classList.remove('gl-ready');
    fail();
  });

  ready = true;
  resize();
  render(0.016);
  host.classList.add('gl-ready');
  start();
}
