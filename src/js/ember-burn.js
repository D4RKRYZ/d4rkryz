/**
 * D4RKRYZ — Real-Time WebGL Procedural Fiery Ember-Burn Shader & Rising Sparks
 * Renders a living, organic torn-paper crimson burn aperture on warm paper
 * with charred ash edge, incandescent white-orange-vermilion ember ridge,
 * swirling crimson-black abyss interior, and rising live glowing sparks.
 */

const VERT_SRC = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

varying vec2 vUv;
uniform float uTime;
uniform vec2 uRes;
uniform float uOpen; // 0.32 .. 0.88 scroll-driven aperture height

float hash(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.53);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.52;
  mat2 rot = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = rot * p * 2.04 + vec2(3.1, 7.4);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = vUv;
  float t = uTime * 0.28;

  // Organic torn-paper edge height using layered fBM along X
  float topNoise = fbm(vec2(uv.x * 5.2 + t * 0.12, 1.4 + t * 0.08));
  float botNoise = fbm(vec2(uv.x * 5.2 - t * 0.1, 8.7 - t * 0.07));
  float detail = fbm(vec2(uv.x * 18.0 + t * 0.25, uv.y * 8.0)) * 0.032;

  float halfH = uOpen * 0.44;
  float topEdge = 0.5 + halfH + (topNoise - 0.5) * 0.14 + detail;
  float botEdge = 0.5 - halfH + (botNoise - 0.5) * 0.14 - detail;

  // Signed distance into the burn aperture (> 0 inside fiery void, < 0 outside on paper)
  float dist = min(topEdge - uv.y, uv.y - botEdge);

  // Subtle textured paper color outside
  float paperGrain = (hash(fract(uv * 280.0) * 120.0) - 0.5) * 0.025;
  vec3 paperCol = vec3(0.955, 0.946, 0.932) + paperGrain;

  // Swirling fiery crimson-obsidian abyss inside the tear
  vec2 p = vec2((uv.x - 0.5) * (uRes.x / max(uRes.y, 1.0)), uv.y - 0.5);
  float flameF = fbm(p * 2.1 + vec2(t * 0.35, -t * 0.45));
  float flameG = fbm(p * 3.4 - vec2(t * 0.22, t * 0.3) + flameF * 1.4);
  float crimsonSweep = smoothstep(0.05, 0.92, uv.x * 0.85 + (flameG - 0.45) * 0.45);

  vec3 voidDark = vec3(0.04, 0.015, 0.016);
  vec3 deepRed = vec3(0.48, 0.03, 0.04);
  vec3 brightCrimson = vec3(0.86, 0.08, 0.10);
  vec3 insideCol = mix(voidDark, deepRed, smoothstep(0.18, 0.72, flameF));
  insideCol = mix(insideCol, brightCrimson, crimsonSweep * smoothstep(0.25, 0.85, flameG + 0.18));

  // Fine interior grain
  insideCol += (hash(fract(uv * 300.0) * 110.0 + fract(uTime) * 23.0) - 0.5) * 0.045;

  // Outer smoke char halo on the paper right outside the tear
  float charMask = smoothstep(-0.095, -0.002, dist) * (1.0 - smoothstep(-0.002, 0.01, dist));
  float smokeNoise = fbm(vec2(uv.x * 9.0, uv.y * 9.0 - t * 0.5));
  vec3 col = mix(paperCol, vec3(0.08, 0.06, 0.055), charMask * (0.65 + 0.35 * smokeNoise));

  // Transition into interior abyss
  float insideMask = smoothstep(-0.006, 0.012, dist);
  col = mix(col, insideCol, insideMask);

  // Incandescent pulsing ember ridge right along the torn boundary (dist ~ 0)
  float flicker = 0.78 + 0.22 * sin(uTime * 5.2 + uv.x * 19.0 + topNoise * 12.0);
  float emberOuter = exp(-abs(dist) * 58.0) * flicker;
  float emberCore = exp(-abs(dist - 0.002) * 190.0) * flicker;

  col += vec3(1.0, 0.22, 0.08) * emberOuter * 1.15;
  col += vec3(1.0, 0.78, 0.42) * emberCore * 1.1;

  // Rising drifting glowing sparks inside and above the aperture
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    vec2 spUv = uv * vec2(26.0 + fi * 14.0, 18.0 + fi * 10.0);
    spUv.y -= uTime * (0.9 + fi * 0.45);
    spUv.x += sin(uTime * 0.9 + uv.y * 5.0 + fi) * 0.55;
    vec2 cell = floor(spUv);
    vec2 f = fract(spUv) - 0.5;
    float rnd = hash(cell + fi * 19.3);
    if (rnd > 0.965) {
      float d = length(f);
      float spark = smoothstep(0.16, 0.0, d);
      float zone = smoothstep(-0.18, 0.12, dist);
      col += vec3(1.0, 0.55, 0.24) * spark * zone * 0.95;
    }
  }

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export function initEmberBurn(canvas, sectionEl) {
  if (!canvas || !sectionEl) return () => {};

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reducedMotion = reducedMotionQuery.matches;
  let visible = false;
  let rafId = 0;
  let targetOpen = 0.72;
  let smoothOpen = 0.72;

  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return () => {};

  function compile(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
  const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
  if (!vs || !fs) return () => {};

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return () => {};

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW
  );

  const aPos = gl.getAttribLocation(prog, 'aPos');
  const uTime = gl.getUniformLocation(prog, 'uTime');
  const uRes = gl.getUniformLocation(prog, 'uRes');
  const uOpen = gl.getUniformLocation(prog, 'uOpen');

  gl.useProgram(prog);
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.2);
    const w = Math.max(1, Math.floor(rect.width * dpr));
    const h = Math.max(1, Math.floor(rect.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
  }

  function computeScrollOpen() {
    if (reducedMotion) {
      targetOpen = 0.78;
      return;
    }
    const rect = sectionEl.getBoundingClientRect();
    const vh = window.innerHeight;
    const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height * 0.4)));
    // Peaks smoothly at center of section
    targetOpen = 0.56 + Math.sin(progress * Math.PI) * 0.28;
  }

  let startTime = performance.now();
  let lastTime = startTime;

  function render(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;
    smoothOpen += (targetOpen - smoothOpen) * (1 - Math.exp(-dt * 6.0));

    gl.uniform1f(uTime, reducedMotion ? 8.2 : (now - startTime) * 0.001);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uOpen, smoothOpen);
    gl.drawArrays(gl.TRIANGLES, 0, 6);

    if (!reducedMotion && visible && !document.hidden) {
      rafId = requestAnimationFrame(render);
    } else {
      rafId = 0;
    }
  }

  function start() {
    if (!rafId && visible && !document.hidden) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(render);
    }
  }

  const ac = new AbortController();
  window.addEventListener('scroll', computeScrollOpen, { passive: true, signal: ac.signal });
  window.addEventListener(
    'resize',
    () => {
      resize();
      computeScrollOpen();
      if (reducedMotion) render(performance.now());
    },
    { passive: true, signal: ac.signal }
  );

  reducedMotionQuery.addEventListener(
    'change',
    (e) => {
      reducedMotion = e.matches;
      computeScrollOpen();
      if (reducedMotion && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
        render(performance.now());
      } else if (!reducedMotion && visible) {
        start();
      }
    },
    { signal: ac.signal }
  );

  const io = new IntersectionObserver(
    (entries) => {
      visible = entries[0]?.isIntersecting ?? false;
      if (visible) {
        computeScrollOpen();
        start();
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    },
    { threshold: 0.01 }
  );
  io.observe(canvas);

  resize();
  computeScrollOpen();
  render(performance.now());

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    io.disconnect();
    ac.abort();
  };
}
