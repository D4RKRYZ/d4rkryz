/**
 * D4RKRYZ — Real-Time WebGL Crimson-Obsidian Silk & Grain Atmosphere Engine
 * Renders velvety domain-warped crimson ink folds, fine 35mm grain, diagonal
 * chiaroscuro slashes, and subtle interactive pointer ripples with Canvas2D fallback.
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
uniform vec2 uMouse;
uniform float uScroll;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float amp = 0.52;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 5; i++) {
    v += amp * noise(p);
    p = rot * p * 2.02 + vec2(1.7, 9.2);
    amp *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = vUv;
  float aspect = uRes.x / max(uRes.y, 1.0);
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

  float t = uTime * 0.14;
  vec2 mouseOff = (uMouse - 0.5) * vec2(aspect, 1.0) * 0.28;

  // Domain-warped organic silk turbulence
  vec2 q = vec2(
    fbm(p * 1.45 + vec2(0.0, t * 0.8) - mouseOff * 0.35),
    fbm(p * 1.45 + vec2(5.2, 1.3 - t * 0.6))
  );
  vec2 r = vec2(
    fbm(p * 1.85 + 2.6 * q + vec2(1.7, 9.2) + t * 0.45),
    fbm(p * 1.85 + 2.6 * q + vec2(8.3, 2.8) - t * 0.35)
  );
  float f = fbm(p * 1.3 + 2.1 * r);

  // Diagonal dramatic editorial crimson light slash (inspired by lacquer & ink)
  float diag = smoothstep(-0.75, 0.65, uv.x * 0.92 + uv.y * 0.45 - 0.32 + (f - 0.5) * 0.42);
  float slash = smoothstep(0.04, -0.02, abs((uv.y - 0.22) - (uv.x - 0.38) * 0.42 + (q.x - 0.5) * 0.14));

  // Mouse-reactive ember aura
  float distMouse = length(p - (uMouse - 0.5) * vec2(aspect, 1.0));
  float mouseGlow = exp(-distMouse * 2.6) * 0.28;

  // Palette blending: obsidian void -> deep lacquer -> radiant crimson -> hot ember ridge
  vec3 voidCol = vec3(0.024, 0.014, 0.016);
  vec3 lacquer = vec3(0.26, 0.018, 0.024);
  vec3 crimson = vec3(0.843, 0.078, 0.102);
  vec3 ember = vec3(0.98, 0.18, 0.12);

  vec3 col = mix(voidCol, lacquer, smoothstep(0.18, 0.68, f));
  col = mix(col, crimson, diag * smoothstep(0.28, 0.86, f + 0.16));
  col += ember * slash * 0.16 * smoothstep(0.3, 0.8, f);
  col += crimson * mouseGlow;

  // Deep shadow vignette on left for high-contrast editorial thesis legibility
  float leftShadow = smoothstep(0.55, -0.15, uv.x) * 0.62;
  float vignette = smoothstep(1.25, 0.28, length(p * vec2(0.85, 1.05)));
  col *= (1.0 - leftShadow) * (0.45 + 0.55 * vignette);

  // Fine drifting specular ash particles
  vec2 starUv = uv * vec2(aspect * 110.0, 110.0) + vec2(uTime * 1.4, -uTime * 2.1);
  float speck = step(0.9965, hash(floor(starUv)));
  float twinkle = 0.45 + 0.55 * sin(uTime * 2.4 + hash(floor(starUv) + 3.1) * 6.28);
  col += vec3(0.95, 0.90, 0.86) * speck * twinkle * 0.34;

  // Tactile 35mm editorial grain (safe across mediump and highp mobile GPUs)
  float grain = (hash(fract(uv * 320.0) * 128.0 + fract(uTime) * 37.0) - 0.5) * 0.065;
  col += grain;

  // Gentle fade-out as hero scrolls away
  col *= (1.0 - uScroll * 0.25);

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export function initHeroShader(canvas) {
  if (!canvas) return () => {};

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reducedMotion = reducedMotionQuery.matches;
  let visible = true;
  let rafId = 0;
  let scrollProgress = 0;

  const targetMouse = { x: 0.62, y: 0.52 };
  const smoothMouse = { x: 0.62, y: 0.52 };

  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' });

  if (!gl) {
    return initHeroFallback2D(canvas);
  }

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
  if (!vs || !fs) {
    return initHeroFallback2D(canvas);
  }

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    return initHeroFallback2D(canvas);
  }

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
  const uMouse = gl.getUniformLocation(prog, 'uMouse');
  const uScroll = gl.getUniformLocation(prog, 'uScroll');

  gl.useProgram(prog);
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = Math.max(1, Math.floor(rect.width * dpr));
    const h = Math.max(1, Math.floor(rect.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
  }

  let startTime = performance.now();
  let lastTime = startTime;

  function render(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;
    const ease = 1 - Math.exp(-dt * 4.5);
    smoothMouse.x += (targetMouse.x - smoothMouse.x) * ease;
    smoothMouse.y += (targetMouse.y - smoothMouse.y) * ease;

    const elapsed = (now - startTime) * 0.001;
    gl.uniform1f(uTime, reducedMotion ? 12.4 : elapsed);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform2f(uMouse, smoothMouse.x, 1.0 - smoothMouse.y);
    gl.uniform1f(uScroll, scrollProgress);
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

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      targetMouse.x = e.clientX / Math.max(1, window.innerWidth);
      targetMouse.y = e.clientY / Math.max(1, window.innerHeight);
    },
    { passive: true, signal: ac.signal }
  );

  window.addEventListener(
    'scroll',
    () => {
      scrollProgress = Math.min(1, Math.max(0, window.scrollY / Math.max(1, window.innerHeight)));
    },
    { passive: true, signal: ac.signal }
  );

  window.addEventListener(
    'resize',
    () => {
      resize();
      if (reducedMotion) render(performance.now());
    },
    { passive: true, signal: ac.signal }
  );

  document.addEventListener(
    'visibilitychange',
    () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!document.hidden && visible && !reducedMotion) {
        start();
      }
    },
    { signal: ac.signal }
  );

  reducedMotionQuery.addEventListener(
    'change',
    (e) => {
      reducedMotion = e.matches;
      if (reducedMotion && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
        render(performance.now());
      } else if (!reducedMotion) {
        start();
      }
    },
    { signal: ac.signal }
  );

  const io = new IntersectionObserver(
    (entries) => {
      visible = entries[0]?.isIntersecting ?? true;
      if (visible) start();
      else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    },
    { threshold: 0.01 }
  );
  io.observe(canvas);

  resize();
  render(performance.now());

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    io.disconnect();
    ac.abort();
  };
}

function initHeroFallback2D(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};
  function draw() {
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.max(1, rect.width);
    canvas.height = Math.max(1, rect.height);
    const g = ctx.createRadialGradient(
      canvas.width * 0.72,
      canvas.height * 0.42,
      20,
      canvas.width * 0.55,
      canvas.height * 0.5,
      canvas.width * 0.82
    );
    g.addColorStop(0, '#d7141a');
    g.addColorStop(0.45, '#59060a');
    g.addColorStop(1, '#080506');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  draw();
  window.addEventListener('resize', draw, { passive: true });
  return () => window.removeEventListener('resize', draw);
}
