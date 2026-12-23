/**
 * D4RKRYZ — Japanese Cybertech Real-Time GPU Engines
 * 1. initCyberHeroWebGL: Deep midnight cyber-horizon, plasma silk refraction, and click katana slash
 * 2. initKatanaBladeCanvas: Scroll-sweeping electric cyan laser sheen & plasma sparks along the samurai sword
 * 3. initCyberTsubaForge: 3D perspective Cyber-Tsuba (sword guard) wireframes + cyan/violet optical matrix stream
 */

const HERO_VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const HERO_FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

varying vec2 vUv;
uniform float uTime;
uniform vec2 uRes;
uniform vec2 uMouse;
uniform vec2 uSlashOrigin;
uniform float uSlashAge;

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
    p = rot * p * 2.02 + vec2(2.3, 6.1);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = vUv;
  float aspect = uRes.x / max(uRes.y, 1.0);
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);
  vec2 m = (uMouse - 0.5) * vec2(aspect, 1.0);
  float t = uTime * 0.18;

  // Domain-warped cyber plasma currents (midnight kurogane -> electric cyan -> ion violet)
  vec2 q = vec2(
    fbm(p * 1.45 + vec2(t * 0.45, -t * 0.32) - m * 0.16),
    fbm(p * 1.45 + vec2(4.1, 2.7 + t * 0.28))
  );
  float f = fbm(p * 1.7 + q * 2.1 + vec2(-t * 0.22, t * 0.18));

  // Subtle receding perspective cyber-grid on lower third
  float gridMask = smoothstep(0.56, 0.04, uv.y);
  float perspY = max(0.08, 0.58 - uv.y);
  vec2 gUv = vec2((uv.x - 0.5) / perspY * 1.6, 0.48 / perspY - uTime * 0.38);
  vec2 gCell = abs(fract(gUv) - 0.5);
  float gridLine = smoothstep(0.475, 0.495, max(gCell.x, gCell.y));
  float gridGlow = gridLine * gridMask * 0.18;

  // Diagonal katana optical refraction beam
  float diag = abs((uv.y - 0.18) - (uv.x - 0.25) * 0.58 + (q.x - 0.5) * 0.08);
  float beam = exp(-diag * 14.0) * (0.45 + 0.55 * smoothstep(0.2, 0.85, f));

  // Interactive click katana energy slash arc
  float slashGlow = 0.0;
  if (uSlashAge > 0.001 && uSlashAge < 1.35) {
    vec2 sp = p - (uSlashOrigin - 0.5) * vec2(aspect, 1.0);
    // Rotated -32deg razor slash line expanding rapidly then dissolving
    vec2 rotS = vec2(sp.x * 0.848 - sp.y * 0.53, sp.x * 0.53 + sp.y * 0.848);
    float lenMask = smoothstep(uSlashAge * 1.9 + 0.05, 0.0, abs(rotS.x));
    float bladeCore = exp(-abs(rotS.y) * (65.0 - uSlashAge * 24.0)) * lenMask;
    slashGlow = bladeCore * exp(-uSlashAge * 2.6);
  }

  // Pointer plasma aura
  float mouseGlow = exp(-length(p - m) * 2.7) * 0.26;

  // Japanese Cybertech color synthesis
  vec3 voidCol = vec3(0.016, 0.024, 0.048);
  vec3 steelNavy = vec3(0.042, 0.075, 0.155);
  vec3 cyan = vec3(0.0, 0.94, 1.0);
  vec3 violet = vec3(0.615, 0.36, 1.0);

  vec3 col = mix(voidCol, steelNavy, smoothstep(0.18, 0.78, f));
  col += violet * smoothstep(0.35, 0.9, q.y) * 0.22;
  col += cyan * beam * 0.32;
  col += cyan * gridGlow;
  col += mix(cyan, violet, uv.x) * mouseGlow;
  col += mix(cyan, vec3(0.95, 0.99, 1.0), 0.55) * slashGlow * 1.45;

  // Fine drifting ice-cyan micro-sparks
  vec2 sUv = uv * vec2(aspect * 100.0, 100.0) + vec2(uTime * 0.9, -uTime * 1.8);
  float speck = step(0.9965, hash(floor(sUv)));
  float tw = 0.45 + 0.55 * sin(uTime * 2.8 + hash(floor(sUv) + 2.1) * 6.28);
  col += cyan * speck * tw * 0.35;

  // Soft vignette keeping left headline zone ultra-legible
  float vig = smoothstep(1.38, 0.24, length(p * vec2(0.82, 1.05)));
  col *= (0.5 + 0.5 * vig);

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export function initCyberHeroWebGL(canvas) {
  if (!canvas) return () => {};
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return () => {};

  const compile = (type, src) => {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
  };
  const vs = compile(gl.VERTEX_SHADER, HERO_VERT);
  const fs = compile(gl.FRAGMENT_SHADER, HERO_FRAG);
  if (!vs || !fs) return () => {};

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return () => {};

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);

  const aPos = gl.getAttribLocation(prog, 'aPos');
  const uTime = gl.getUniformLocation(prog, 'uTime');
  const uRes = gl.getUniformLocation(prog, 'uRes');
  const uMouse = gl.getUniformLocation(prog, 'uMouse');
  const uSlashOrigin = gl.getUniformLocation(prog, 'uSlashOrigin');
  const uSlashAge = gl.getUniformLocation(prog, 'uSlashAge');

  gl.useProgram(prog);
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  let visible = true;
  let rafId = 0;
  const startTime = performance.now();
  let lastNow = startTime;
  const targetM = { x: 0.65, y: 0.45 };
  const smoothM = { x: 0.65, y: 0.45 };
  const slashPos = { x: 0.5, y: 0.5 };
  let slashStart = -10;

  function resize() {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    const w = Math.max(1, Math.floor(r.width * dpr));
    const h = Math.max(1, Math.floor(r.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
  }

  function render(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
    lastNow = now;
    const ease = 1 - Math.exp(-dt * 5.0);
    smoothM.x += (targetM.x - smoothM.x) * ease;
    smoothM.y += (targetM.y - smoothM.y) * ease;

    const elapsed = (now - startTime) * 0.001;
    const age = reduced ? 0 : Math.max(0, elapsed - slashStart);

    gl.uniform1f(uTime, reduced ? 6.0 : elapsed);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform2f(uMouse, smoothM.x, 1.0 - smoothM.y);
    gl.uniform2f(uSlashOrigin, slashPos.x, 1.0 - slashPos.y);
    gl.uniform1f(uSlashAge, age < 1.35 ? age : 0.0);
    gl.drawArrays(gl.TRIANGLES, 0, 6);

    if (!reduced && visible && !document.hidden) rafId = requestAnimationFrame(render);
    else rafId = 0;
  }

  function start() {
    if (!rafId && visible && !document.hidden) {
      lastNow = performance.now();
      rafId = requestAnimationFrame(render);
    }
  }

  const ac = new AbortController();
  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      targetM.x = e.clientX / Math.max(1, window.innerWidth);
      targetM.y = e.clientY / Math.max(1, window.innerHeight);
    },
    { passive: true, signal: ac.signal }
  );

  canvas.parentElement?.addEventListener(
    'pointerdown',
    (e) => {
      if (reduced) return;
      const r = canvas.getBoundingClientRect();
      slashPos.x = (e.clientX - r.left) / Math.max(1, r.width);
      slashPos.y = (e.clientY - r.top) / Math.max(1, r.height);
      slashStart = (performance.now() - startTime) * 0.001;
    },
    { passive: true, signal: ac.signal }
  );

  window.addEventListener('resize', () => { resize(); if (reduced) render(performance.now()); }, { passive: true, signal: ac.signal });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && rafId) { cancelAnimationFrame(rafId); rafId = 0; }
    else if (!document.hidden && visible && !reduced) start();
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

/* ==========================================================================
   2. Samurai Sword Plasma Edge Sweep & Cyber Sparks (#blade)
   ========================================================================== */
export function initKatanaBladeCanvas(canvas, sectionEl) {
  if (!canvas || !sectionEl) return () => {};
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let visible = false;
  let rafId = 0;
  let w = 1;
  let h = 1;
  let sweep = 0.5;
  let smoothSweep = 0.5;

  const sparks = Array.from({ length: 44 }, () => ({
    x: 0.3 + Math.random() * 0.7,
    y: 0.35 + Math.random() * 0.3,
    vx: -0.02 - Math.random() * 0.05,
    vy: -0.015 - Math.random() * 0.045,
    size: 1 + Math.random() * 2,
    alpha: 0.3 + Math.random() * 0.7,
    cyan: Math.random() > 0.25
  }));

  function resize() {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    w = Math.max(1, r.width);
    h = Math.max(1, r.height);
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  let lastNow = performance.now();

  function tick(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
    lastNow = now;

    const r = sectionEl.getBoundingClientRect();
    const vh = window.innerHeight;
    sweep = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.9 + r.height * 0.3)));
    smoothSweep += (sweep - smoothSweep) * (1 - Math.exp(-dt * 8));

    ctx.clearRect(0, 0, w, h);

    // Sweeping razor cyan laser gleam traveling cleanly across the katana blade line
    const gleamX = w * (0.28 + smoothSweep * 0.68);
    const bladeY = h * 0.5;

    const beamG = ctx.createLinearGradient(gleamX - 180, bladeY, gleamX + 180, bladeY);
    beamG.addColorStop(0, 'rgba(0, 240, 255, 0)');
    beamG.addColorStop(0.5, 'rgba(0, 240, 255, 0.85)');
    beamG.addColorStop(0.7, 'rgba(238, 244, 255, 0.95)');
    beamG.addColorStop(1, 'rgba(157, 92, 255, 0)');

    ctx.fillStyle = beamG;
    ctx.fillRect(gleamX - 180, bladeY - 1, 360, 2);

    const halo = ctx.createRadialGradient(gleamX, bladeY, 2, gleamX, bladeY, 130);
    halo.addColorStop(0, 'rgba(0, 240, 255, 0.28)');
    halo.addColorStop(0.5, 'rgba(157, 92, 255, 0.08)');
    halo.addColorStop(1, 'rgba(0, 240, 255, 0)');
    ctx.fillStyle = halo;
    ctx.fillRect(gleamX - 130, bladeY - 130, 260, 260);

    // Subtle rising cyan/violet plasma sparks along the steel
    for (const s of sparks) {
      if (!reduced) {
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        if (s.x < 0.2 || s.y < 0.05) {
          s.x = 0.32 + Math.random() * 0.66;
          s.y = 0.44 + Math.random() * 0.14;
        }
      }
      ctx.fillStyle = s.cyan
        ? `rgba(0, 240, 255, ${s.alpha.toFixed(2)})`
        : `rgba(157, 92, 255, ${(s.alpha * 0.85).toFixed(2)})`;
      ctx.fillRect(s.x * w, s.y * h, s.size, s.size);
    }

    if (!reduced && visible && !document.hidden) rafId = requestAnimationFrame(tick);
    else rafId = 0;
  }

  function start() {
    if (!rafId && visible && !document.hidden) {
      lastNow = performance.now();
      rafId = requestAnimationFrame(tick);
    }
  }

  const io = new IntersectionObserver((entries) => {
    visible = entries[0]?.isIntersecting ?? false;
    if (visible) start();
    else if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
  }, { threshold: 0.01 });
  io.observe(canvas);

  window.addEventListener('resize', resize, { passive: true });
  resize();
  tick(performance.now());

  return () => { if (rafId) cancelAnimationFrame(rafId); io.disconnect(); window.removeEventListener('resize', resize); };
}

/* ==========================================================================
   3. 3D Cyber-Tsuba (Sword Guard) Wireframe & Optical Matrix Stream (#forge)
   ========================================================================== */
export function initCyberTsubaForge(canvas) {
  if (!canvas) return { setPhase() {}, destroy() {} };
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return { setPhase() {}, destroy() {} };

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let visible = false;
  let rafId = 0;
  let w = 1;
  let h = 1;

  const targetCam = { rotX: 0.38, rotY: 0.2, scale: 0.92, speed: 0.7, tilt: -0.06 };
  const cam = { ...targetCam };
  const ptr = { x: 0, y: 0, tx: 0, ty: 0 };

  // 1,200 crisp cyber-optical stream particles
  const COUNT = 1200;
  const pts = new Float32Array(COUNT * 5);
  for (let i = 0; i < COUNT; i++) {
    const o = i * 5;
    pts[o] = Math.random();
    pts[o + 1] = Math.random() * Math.PI * 2;
    pts[o + 2] = 0.65 + Math.random() * 0.7;
    pts[o + 3] = 0.8 + Math.random() * 1.5;
    pts[o + 4] = 0.25 + Math.random() * 0.7;
  }

  // Concentric octagonal & circular Tsuba (Samurai Sword Guard) wireframe layers
  const rings = [
    { r: 230, zOff: 0, sides: 8, color: 'rgba(0, 240, 255, 0.72)', width: 1.3 },
    { r: 196, zOff: -24, sides: 40, color: 'rgba(0, 240, 255, 0.32)', width: 1.0 },
    { r: 148, zOff: 28, sides: 8, color: 'rgba(157, 92, 255, 0.78)', width: 1.3 },
    { r: 96, zOff: -12, sides: 32, color: 'rgba(238, 244, 255, 0.45)', width: 1.0 },
    { r: 44, zOff: 16, sides: 4, color: 'rgba(0, 240, 255, 0.9)', width: 1.4 }
  ];

  function resize() {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    w = Math.max(1, r.width);
    h = Math.max(1, r.height);
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function rot3D(x, y, z, rx, ry) {
    const cy = Math.cos(ry), sy = Math.sin(ry);
    const x1 = x * cy - z * sy;
    const z1 = x * sy + z * cy;
    const cx = Math.cos(rx), sx = Math.sin(rx);
    return { x: x1, y: y * cx - z1 * sx, z: y * sx + z1 * cx };
  }

  function proj(p, cx, cy, fov) {
    const s = fov / Math.max(80, fov + p.z);
    return { sx: cx + p.x * s, sy: cy + p.y * s };
  }

  let time = 0;
  let lastNow = performance.now();

  function draw(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
    lastNow = now;
    if (!reduced) time += dt;

    const damp = 1 - Math.exp(-dt * 4.5);
    cam.rotX += (targetCam.rotX - cam.rotX) * damp;
    cam.rotY += (targetCam.rotY - cam.rotY) * damp;
    cam.scale += (targetCam.scale - cam.scale) * damp;
    cam.speed += (targetCam.speed - cam.speed) * damp;
    cam.tilt += (targetCam.tilt - cam.tilt) * damp;
    ptr.x += (ptr.tx - ptr.x) * damp;
    ptr.y += (ptr.ty - ptr.y) * damp;

    ctx.fillStyle = '#04060c';
    ctx.fillRect(0, 0, w, h);

    // Subtle midnight cyan/violet ambient radial glow
    const bg = ctx.createRadialGradient(w * 0.25, h * 0.54, 10, w * 0.25, h * 0.54, w * 0.44);
    bg.addColorStop(0, 'rgba(0, 240, 255, 0.11)');
    bg.addColorStop(0.55, 'rgba(157, 92, 255, 0.05)');
    bg.addColorStop(1, 'rgba(4, 6, 12, 0)');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Vertical cyber-optical particle stream (spans full width cleanly on mobile too)
    const isMobile = w < 768;
    const streamX = isMobile ? w * 0.5 + ptr.x * 16 : w * 0.47 + ptr.x * 22;
    const maxR = isMobile ? w * 0.48 : Math.min(w * 0.26, 320);
    for (let i = 0; i < COUNT; i++) {
      const o = i * 5;
      let ht = pts[o];
      if (!reduced) {
        ht += dt * (0.045 + (1 - ht) * 0.05) * cam.speed;
        if (ht > 1) ht -= 1;
        pts[o] = ht;
        pts[o + 1] += dt * (0.4 + ht * 1.1) * cam.speed;
      }
      const a = pts[o + 1];
      const r = isMobile
        ? (0.28 + 0.72 * pts[o + 2]) * maxR
        : (Math.pow(1 - ht, 1.7) * maxR + 18) * pts[o + 2];
      const px = streamX + Math.cos(a) * r;
      const py = ht * (h + 30) - 15;
      const alpha = pts[o + 4] * (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(a)));
      ctx.fillStyle =
        i % 5 === 0
          ? `rgba(0, 240, 255, ${(alpha * 0.85).toFixed(2)})`
          : i % 11 === 0
            ? `rgba(157, 92, 255, ${(alpha * 0.8).toFixed(2)})`
            : `rgba(226, 238, 255, ${(alpha * 0.55).toFixed(2)})`;
      ctx.fillRect(px, py, pts[o + 3], pts[o + 3]);
    }

    // Twin vertical cyan & violet optical calibration beams
    const drawBeam = (x1, x2, col) => {
      ctx.strokeStyle = col;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(x1, 0);
      ctx.lineTo(x2, h);
      ctx.stroke();
    };
    if (isMobile) {
      drawBeam(w * 0.14, w * (0.14 + cam.tilt * 0.25), 'rgba(0, 240, 255, 0.36)');
      drawBeam(w * 0.86, w * (0.86 + cam.tilt * 0.35), 'rgba(157, 92, 255, 0.34)');
    } else {
      drawBeam(w * 0.44, w * (0.44 + cam.tilt * 0.4), 'rgba(0, 240, 255, 0.55)');
      drawBeam(w * 0.465, w * (0.51 + cam.tilt * 0.7), 'rgba(157, 92, 255, 0.42)');
    }

    // 3D Projected Samurai Cyber-Tsuba Geometry
    const cx = isMobile ? w * 0.5 : w < 960 ? w * 0.34 : w * 0.23;
    const cy = isMobile ? h * 0.3 : h * 0.52;
    const sc = (Math.min(w, h) / (isMobile ? 480 : 760)) * cam.scale;
    const rx = cam.rotX + ptr.y * 0.25 + Math.sin(time * 0.35) * 0.05;
    const ry = cam.rotY + time * 0.22 + ptr.x * 0.32;
    const fov = 760;

    for (const rg of rings) {
      const r = rg.r * sc;
      const z0 = rg.zOff * sc;
      ctx.strokeStyle = rg.color;
      ctx.lineWidth = rg.width;
      ctx.beginPath();
      for (let i = 0; i <= rg.sides; i++) {
        const a = (i / rg.sides) * Math.PI * 2 + (rg.sides === 8 ? Math.PI / 8 : 0);
        const p3 = rot3D(Math.cos(a) * r, Math.sin(a) * r, z0, rx, ry);
        const pt = proj(p3, cx, cy, fov);
        if (i === 0) ctx.moveTo(pt.sx, pt.sy);
        else ctx.lineTo(pt.sx, pt.sy);
      }
      ctx.stroke();
    }

    // Katana Tang Slot (Nakago-ana) + Diagonal Blade Axis piercing the 3D Tsuba
    const axisTop = proj(rot3D(0, 0, -240 * sc, rx, ry), cx, cy, fov);
    const axisBot = proj(rot3D(0, 0, 240 * sc, rx, ry), cx, cy, fov);
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.85)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(axisTop.sx, axisTop.sy);
    ctx.lineTo(axisBot.sx, axisBot.sy);
    ctx.stroke();

    if (!reduced && visible && !document.hidden) rafId = requestAnimationFrame(draw);
    else rafId = 0;
  }

  function start() {
    if (!rafId && visible && !document.hidden) {
      lastNow = performance.now();
      rafId = requestAnimationFrame(draw);
    }
  }

  const ac = new AbortController();
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
    ptr.tx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
    ptr.ty = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
  }, { passive: true, signal: ac.signal });
  window.addEventListener('resize', () => { resize(); if (reduced || !rafId) draw(performance.now()); }, { passive: true, signal: ac.signal });

  const io = new IntersectionObserver((entries) => {
    visible = entries[0]?.isIntersecting ?? false;
    if (visible) start();
    else if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
  }, { threshold: 0.01 });
  io.observe(canvas);

  resize();
  draw(performance.now());

  return {
    setPhase(c) {
      if (!c) return;
      targetCam.rotX = c.rotX;
      targetCam.rotY = c.rotY;
      targetCam.scale = c.scale;
      targetCam.speed = c.speed;
      targetCam.tilt = c.tilt;
      if (reduced) draw(performance.now());
    },
    destroy() { if (rafId) cancelAnimationFrame(rafId); io.disconnect(); ac.abort(); }
  };
}
