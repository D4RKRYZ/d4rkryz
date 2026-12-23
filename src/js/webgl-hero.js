/**
 * D4RKRYZ v7 — Real-Time WebGL Midnight Sumi-Indigo Silk, Katana Slash & Cyan Ripple Shader
 * Traditional Japanese velvety sumi-ink silk folds infused with Electric Katana Cyan & Ion Violet,
 * interactive click Katana Ink-Slash + expanding cyan shockwave ripple, and moonlit eclipse ring.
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
uniform vec2 uClickPos;
uniform float uClickAge;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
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
  float amp = 0.54;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 4; i++) {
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

  float t = uTime * 0.15;
  vec2 mouseP = (uMouse - 0.5) * vec2(aspect, 1.0);

  // Interactive click: expanding cyan ink shockwave + razor diagonal katana slash
  vec2 clickP = (uClickPos - 0.5) * vec2(aspect, 1.0);
  float clickDist = length(p - clickP);
  float waveRadius = uClickAge * 0.92;
  float ripple = exp(-abs(clickDist - waveRadius) * 18.0) * exp(-uClickAge * 2.1) * step(0.001, uClickAge);
  vec2 rippleWarp = normalize(p - clickP + vec2(0.0001)) * ripple * 0.075;

  float katanaSlash = 0.0;
  if (uClickAge > 0.001 && uClickAge < 1.45) {
    vec2 sp = p - clickP;
    vec2 rotS = vec2(sp.x * 0.838 - sp.y * 0.545, sp.x * 0.545 + sp.y * 0.838);
    float lenMask = smoothstep(uClickAge * 2.0 + 0.06, 0.0, abs(rotS.x));
    katanaSlash = exp(-abs(rotS.y) * (62.0 - uClickAge * 22.0)) * lenMask * exp(-uClickAge * 2.5);
  }

  // Domain-warped traditional sumi silk folds
  vec2 q = vec2(
    fbm(p * 1.42 + rippleWarp + vec2(0.0, t * 0.82) - mouseP * 0.22),
    fbm(p * 1.42 + rippleWarp + vec2(5.2, 1.3 - t * 0.58))
  );
  vec2 r = vec2(
    fbm(p * 1.85 + 2.6 * q + vec2(1.7, 9.2) + t * 0.45),
    fbm(p * 1.85 + 2.6 * q + vec2(8.3, 2.8) - t * 0.34)
  );
  float f = fbm(p * 1.3 + 2.1 * r);

  // Diagonal chiaroscuro indigo-cyan silk sweep & caustic ridge
  float diag = smoothstep(-0.72, 0.64, uv.x * 0.94 + uv.y * 0.44 - 0.30 + (f - 0.5) * 0.44);
  float slash = smoothstep(0.055, -0.015, abs((uv.y - 0.24) - (uv.x - 0.36) * 0.42 + (q.x - 0.5) * 0.15));
  float caustic = pow(smoothstep(0.54, 0.88, f), 2.2);

  // Moonlit Enso / Eclipse ring drifting gently near center-right
  vec2 eclipseCenter = vec2(0.08 * aspect, 0.02) + mouseP * 0.08;
  float ecDist = length(p - eclipseCenter);
  float ecRing = exp(-abs(ecDist - 0.34) * 56.0) * (0.45 + 0.55 * smoothstep(-0.2, 0.35, p.x - eclipseCenter.x));

  // Mouse-reactive indigo-cyan aura
  float mouseGlow = exp(-length(p - mouseP) * 2.5) * 0.28;

  // Neo-Edo Sumi Palette: midnight kurogane -> deep indigo -> electric cyan -> ion violet
  vec3 voidCol = vec3(0.016, 0.024, 0.048);
  vec3 indigoSumi = vec3(0.036, 0.088, 0.195);
  vec3 katanaCyan = vec3(0.0, 0.78, 0.96);
  vec3 ionViolet = vec3(0.56, 0.34, 0.98);

  vec3 col = mix(voidCol, indigoSumi, smoothstep(0.16, 0.68, f));
  col = mix(col, katanaCyan * 0.62, diag * smoothstep(0.32, 0.88, f + 0.14));
  col += ionViolet * smoothstep(0.38, 0.92, q.y) * 0.22;
  col += katanaCyan * slash * 0.22 * smoothstep(0.28, 0.82, f);
  col += vec3(0.55, 0.95, 1.0) * caustic * diag * 0.20;
  col += mix(katanaCyan, ionViolet, 0.35) * ripple * 0.78;
  col += mix(katanaCyan, vec3(0.95, 0.99, 1.0), 0.58) * katanaSlash * 1.4;
  col += mix(katanaCyan, ionViolet, 0.4) * ecRing * 0.42;
  col += mix(katanaCyan, ionViolet, uv.x) * mouseGlow;

  // Deep shadow vignette on left for razor-sharp thesis legibility
  float leftShadow = smoothstep(0.58, -0.14, uv.x) * 0.62;
  float vignette = smoothstep(1.30, 0.26, length(p * vec2(0.84, 1.04)));
  col *= (1.0 - leftShadow) * (0.48 + 0.52 * vignette);

  // Soft circular drifting silver-cyan mist embers (zero blocky grid pixels)
  vec2 starUv = uv * vec2(aspect * 58.0, 58.0) + vec2(uTime * 0.45, -uTime * 0.72);
  vec2 starCell = floor(starUv);
  vec2 starF = fract(starUv) - 0.5;
  float starRnd = hash(starCell);
  float speck = step(0.986, starRnd) * smoothstep(0.28, 0.0, length(starF));
  float twinkle = 0.42 + 0.58 * sin(uTime * 2.4 + starRnd * 38.0);
  col += mix(vec3(0.70, 0.96, 1.0), vec3(0.75, 0.58, 1.0), step(0.993, starRnd)) * speck * twinkle * 0.55;

  // Subtle archival washi grain
  float grain = (hash(fract(uv * 300.0) * 120.0 + fract(uTime) * 31.0) - 0.5) * 0.045;
  col += grain;
  col *= (1.0 - uScroll * 0.24);

  // Seamless atmospheric melt into #050811 at the bottom edge so Blend Seam 1 has zero cut
  vec3 seamTarget = vec3(0.0196, 0.0314, 0.0667);
  float bottomMelt = smoothstep(0.18, 0.0, uv.y);
  col = mix(col, seamTarget, bottomMelt);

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

  const targetMouse = { x: 0.64, y: 0.5 };
  const smoothMouse = { x: 0.64, y: 0.5 };
  const clickPos = { x: 0.5, y: 0.5 };
  let clickStart = -100;

  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return initHeroFallback2D(canvas);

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
  if (!vs || !fs) return initHeroFallback2D(canvas);

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return initHeroFallback2D(canvas);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);

  const aPos = gl.getAttribLocation(prog, 'aPos');
  const uTime = gl.getUniformLocation(prog, 'uTime');
  const uRes = gl.getUniformLocation(prog, 'uRes');
  const uMouse = gl.getUniformLocation(prog, 'uMouse');
  const uScroll = gl.getUniformLocation(prog, 'uScroll');
  const uClickPos = gl.getUniformLocation(prog, 'uClickPos');
  const uClickAge = gl.getUniformLocation(prog, 'uClickAge');

  gl.useProgram(prog);
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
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
    const age = reducedMotion ? 0 : Math.max(0, elapsed - clickStart);
    gl.uniform1f(uTime, reducedMotion ? 12.4 : elapsed);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform2f(uMouse, smoothMouse.x, 1.0 - smoothMouse.y);
    gl.uniform1f(uScroll, scrollProgress);
    gl.uniform2f(uClickPos, clickPos.x, 1.0 - clickPos.y);
    gl.uniform1f(uClickAge, age < 4.0 ? age : 0.0);
    gl.drawArrays(gl.TRIANGLES, 0, 6);

    if (!reducedMotion && visible && !document.hidden) rafId = requestAnimationFrame(render);
    else rafId = 0;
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

  canvas.parentElement?.addEventListener(
    'pointerdown',
    (e) => {
      if (reducedMotion) return;
      const rect = canvas.getBoundingClientRect();
      clickPos.x = (e.clientX - rect.left) / Math.max(1, rect.width);
      clickPos.y = (e.clientY - rect.top) / Math.max(1, rect.height);
      clickStart = (performance.now() - startTime) * 0.001;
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

  window.addEventListener('resize', () => { resize(); if (reducedMotion) render(performance.now()); }, { passive: true, signal: ac.signal });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && rafId) { cancelAnimationFrame(rafId); rafId = 0; }
    else if (!document.hidden && visible && !reducedMotion) start();
  }, { signal: ac.signal });

  const io = new IntersectionObserver((entries) => {
    visible = entries[0]?.isIntersecting ?? true;
    if (visible) start();
    else if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
  }, { threshold: 0.01 });
  io.observe(canvas);

  resize();
  render(performance.now());
  return () => { if (rafId) cancelAnimationFrame(rafId); io.disconnect(); ac.abort(); };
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
    g.addColorStop(0, '#00b8e6');
    g.addColorStop(0.45, '#12224a');
    g.addColorStop(1, '#04060c');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  draw();
  window.addEventListener('resize', draw, { passive: true });
  return () => window.removeEventListener('resize', draw);
}
