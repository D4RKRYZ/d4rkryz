/**
 * D4RKRYZ v3 — High-Frame-Rate Multi-Frame Canvas Engines
 * 1. initTransitionWipes: 60fps scroll-scrubbed organic ink-tear & halftone section transitions
 * 2. initApertureReel: 60fps 6-scene morphing geometric/ink storyboard inside the Manifesto Obsidian Aperture
 * 3. initApproachPetals: 60fps 24-petal 3D tumbling depth-of-field crimson petal & mist physics canvas
 */

/* ==========================================================================
   1. Scroll-Scrubbed 60fps Multi-Frame Ink-Tear & Halftone Section Transitions
   ========================================================================== */
export function initTransitionWipes() {
  const canvases = Array.from(document.querySelectorAll('[data-transition-wipe]'));
  if (canvases.length === 0) return () => {};

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const instances = [];

  for (const canvas of canvases) {
    const ctx = canvas.getContext('2d');
    if (!ctx) continue;

    const fromCol = canvas.getAttribute('data-from') || '#080405';
    const toCol = canvas.getAttribute('data-to') || '#f2f0ec';
    const accentCol = canvas.getAttribute('data-accent') || '#d7141a';
    const mode = canvas.getAttribute('data-transition-wipe') || 'ink';

    const state = {
      canvas,
      ctx,
      fromCol,
      toCol,
      accentCol,
      mode,
      w: 1,
      h: 1,
      targetP: 0.5,
      smoothP: 0.5,
      visible: false
    };
    instances.push(state);
  }

  function resizeAll() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    for (const s of instances) {
      const r = s.canvas.getBoundingClientRect();
      s.w = Math.max(1, r.width);
      s.h = Math.max(1, r.height);
      s.canvas.width = Math.floor(s.w * dpr);
      s.canvas.height = Math.floor(s.h * dpr);
      s.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }

  function drawWipe(s, t) {
    const { ctx, w, h, fromCol, toCol, accentCol, mode } = s;
    const p = s.smoothP;

    ctx.fillStyle = fromCol;
    ctx.fillRect(0, 0, w, h);

    if (mode === 'halftone') {
      // Multi-frame diagonal halftone dot wave transitioning fromCol -> toCol
      const spacing = Math.max(14, Math.round(w / 64));
      const cols = Math.ceil(w / spacing) + 1;
      const rows = Math.ceil(h / spacing) + 1;

      // Base lower wave
      ctx.beginPath();
      ctx.moveTo(0, h);
      for (let x = 0; x <= w; x += 18) {
        const nx = x / w;
        const wave =
          Math.sin(nx * 7.5 + p * 4.2 + t * 0.9) * (h * 0.14) +
          Math.cos(nx * 15.0 - p * 3.0) * (h * 0.06);
        const y = h * (0.62 - p * 0.28) + wave;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fillStyle = toCol;
      ctx.fill();

      // Animated halftone ink dots blooming along the wave edge
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * spacing;
          const y = r * spacing;
          const ny = y / h;
          const nx = x / w;
          const waveY =
            0.58 -
            p * 0.26 +
            Math.sin(nx * 7.5 + p * 4.2 + t * 0.9) * 0.14;
          const dist = ny - waveY;
          if (dist < -0.35 || dist > 0.24) continue;
          const rad = Math.max(0, (1 - Math.abs(dist) / 0.34) * spacing * 0.46);
          if (rad < 0.7) continue;
          ctx.fillStyle = (c + r) % 7 === 0 ? accentCol : toCol;
          ctx.beginPath();
          ctx.arc(x, y, rad, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      return;
    }

    // Organic jagged crimson + paper/ink torn-brush multi-layer transition
    const drawLayer = (offsetY, amp, freq, phase, color, alpha) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, h);
      const step = Math.max(10, Math.round(w / 84));
      for (let x = 0; x <= w + step; x += step) {
        const nx = x / w;
        const n1 = Math.sin(nx * freq + phase + t * 1.1) * amp;
        const n2 = Math.cos(nx * freq * 2.35 - phase * 1.4 - t * 0.7) * (amp * 0.48);
        const n3 = Math.sin(nx * freq * 4.7 + p * 6.0) * (amp * 0.22);
        const y = h * offsetY + n1 + n2 + n3;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    // Crimson under-brush streak that dynamically tears as you scroll
    drawLayer(0.46 - p * 0.18, h * 0.17, 8.2, p * 4.4, accentCol, 0.48);
    drawLayer(0.54 - p * 0.14, h * 0.13, 11.4, -p * 3.6 + 1.2, accentCol, 0.24);
    // Primary foreground surface tear
    drawLayer(0.60 - p * 0.16, h * 0.15, 9.6, p * 3.8 + 0.6, toCol, 1.0);
  }

  let rafId = 0;
  let lastNow = performance.now();
  let time = 0;

  function tick(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
    lastNow = now;
    if (!reduced) time += dt;

    let anyVisible = false;
    const damp = 1 - Math.exp(-dt * 10);

    for (const s of instances) {
      if (!s.visible) continue;
      anyVisible = true;
      const r = s.canvas.getBoundingClientRect();
      const vh = window.innerHeight;
      s.targetP = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      s.smoothP += (s.targetP - s.smoothP) * damp;
      drawWipe(s, time);
    }

    if (!reduced && anyVisible && !document.hidden) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = 0;
    }
  }

  function ensureRunning() {
    if (!rafId && !document.hidden) {
      lastNow = performance.now();
      rafId = requestAnimationFrame(tick);
    }
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const inst = instances.find((s) => s.canvas === entry.target);
        if (inst) inst.visible = entry.isIntersecting;
      }
      if (instances.some((s) => s.visible)) ensureRunning();
    },
    { threshold: 0.01 }
  );
  instances.forEach((s) => io.observe(s.canvas));

  const ac = new AbortController();
  window.addEventListener('resize', () => { resizeAll(); ensureRunning(); }, { passive: true, signal: ac.signal });
  window.addEventListener('scroll', ensureRunning, { passive: true, signal: ac.signal });

  resizeAll();
  instances.forEach((s) => drawWipe(s, 0));

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    io.disconnect();
    ac.abort();
  };
}

/* ==========================================================================
   2. 60fps 6-Scene Morphing Kinetic Storyboard Canvas inside Obsidian Aperture
   ========================================================================== */
export function initApertureReel(canvas, frameCounterEl) {
  if (!canvas) return { pulseScene() {}, destroy() {} };
  const ctx = canvas.getContext('2d');
  if (!ctx) return { pulseScene() {}, destroy() {} };

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let visible = false;
  let rafId = 0;
  let w = 1;
  let h = 1;
  let time = 0;
  let sceneBoost = 0;
  let lastNow = performance.now();

  const SCENE_NAMES = [
    '01 / 06 · SACRED ORBIT',
    '02 / 06 · CRIMSON IRIS',
    '03 / 06 · INK HARMONIC',
    '04 / 06 · PRISM LATTICE',
    '05 / 06 · ECLIPSE PULSE',
    '06 / 06 · D4RKRYZ SEAL'
  ];

  function resize() {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = Math.max(1, r.width);
    h = Math.max(1, r.height);
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  let lastLabelIdx = -1;

  function drawFrame(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
    lastNow = now;
    if (!reduced) {
      time += dt * (1 + sceneBoost * 2.2);
      sceneBoost *= Math.exp(-dt * 3.2);
    }

    const cx = w * 0.5;
    const cy = h * 0.5;
    const minR = Math.min(w, h) * 0.42;

    // 6-scene smooth 18-second continuous storyboard cycle (3s per scene with morph overlap)
    const cycle = (time / 3.2) % 6;
    const sceneIdx = Math.floor(cycle);
    const localT = cycle - sceneIdx; // 0..1 inside current scene

    if (frameCounterEl && sceneIdx !== lastLabelIdx) {
      lastLabelIdx = sceneIdx;
      frameCounterEl.textContent = SCENE_NAMES[sceneIdx];
    }

    ctx.clearRect(0, 0, w, h);

    const isNocturne = canvas.closest('.manifesto')?.classList.contains('is-nocturne');
    const inkStroke = isNocturne ? 'rgba(242, 240, 236, 0.55)' : 'rgba(14, 13, 12, 0.42)';
    const faintStroke = isNocturne ? 'rgba(242, 240, 236, 0.18)' : 'rgba(14, 13, 12, 0.14)';

    // Persistent rotating precision dial ticks (all 60 frames/sec)
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(time * 0.18);
    ctx.strokeStyle = faintStroke;
    ctx.lineWidth = 1;
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      const inner = i % 3 === 0 ? minR * 0.84 : minR * 0.91;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * inner, Math.sin(a) * inner);
      ctx.lineTo(Math.cos(a) * minR * 0.98, Math.sin(a) * minR * 0.98);
      ctx.stroke();
    }
    ctx.restore();

    // Smooth cross-fading geometric & ink kinetic forms across the 6 scenes
    ctx.save();
    ctx.translate(cx, cy);

    // 1. Morphing Sacred Polygon / Spirograph Rings
    const sides = 3 + ((sceneIdx + 1) % 5);
    const morphR = minR * (0.56 + 0.14 * Math.sin(time * 1.4));
    ctx.save();
    ctx.rotate(time * 0.45 + localT * Math.PI * 0.5);
    ctx.strokeStyle = inkStroke;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    for (let i = 0; i <= sides; i++) {
      const a = (i / sides) * Math.PI * 2;
      const px = Math.cos(a) * morphR;
      const py = Math.sin(a) * morphR;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Counter-rotating inner crimson polygon
    ctx.rotate(-time * 0.85);
    ctx.strokeStyle = 'rgba(215, 20, 26, 0.82)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    for (let i = 0; i <= sides + 2; i++) {
      const a = (i / (sides + 2)) * Math.PI * 2;
      const r2 = morphR * (0.62 + 0.12 * Math.cos(a * 2 + time * 2));
      const px = Math.cos(a) * r2;
      const py = Math.sin(a) * r2;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.restore();

    // 2. Flowing Crimson Harmonic Lissajous Ribbon
    ctx.beginPath();
    const freqA = 2 + (sceneIdx % 3);
    const freqB = 3 + ((sceneIdx + 1) % 3);
    for (let i = 0; i <= 140; i++) {
      const u = (i / 140) * Math.PI * 2;
      const lx = Math.sin(u * freqA + time * 1.25) * minR * 0.68;
      const ly = Math.sin(u * freqB + time * 0.92) * minR * 0.68;
      if (i === 0) ctx.moveTo(lx, ly);
      else ctx.lineTo(lx, ly);
    }
    ctx.strokeStyle = 'rgba(215, 20, 26, 0.36)';
    ctx.lineWidth = 1.1;
    ctx.stroke();

    // 3. Expanding Concentric Pulse Shockwave at Scene Transition
    const pulseR = ((localT * 1.35) % 1) * minR * 1.15;
    const pulseAlpha = Math.max(0, 1 - pulseR / (minR * 1.15)) * 0.65;
    ctx.beginPath();
    ctx.arc(0, 0, pulseR, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(215, 20, 26, ${pulseAlpha.toFixed(3)})`;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // 4. Orbiting Crimson Satellite Nodes
    for (let k = 0; k < 4; k++) {
      const ang = time * (0.9 + k * 0.28) + (k * Math.PI) / 2;
      const orbitR = minR * (0.34 + k * 0.16);
      const nx = Math.cos(ang) * orbitR;
      const ny = Math.sin(ang) * orbitR * 0.72;
      ctx.fillStyle = k % 2 === 0 ? '#d7141a' : inkStroke;
      ctx.beginPath();
      ctx.arc(nx, ny, k === 0 ? 3.8 : 2.3, 0, Math.PI * 2);
      ctx.fill();
    }

    // Center focal core reticle
    ctx.fillStyle = '#d7141a';
    ctx.beginPath();
    ctx.arc(0, 0, 3.5 + Math.sin(time * 4) * 0.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();

    if (!reduced && visible && !document.hidden) {
      rafId = requestAnimationFrame(drawFrame);
    } else {
      rafId = 0;
    }
  }

  function start() {
    if (!rafId && visible && !document.hidden) {
      lastNow = performance.now();
      rafId = requestAnimationFrame(drawFrame);
    }
  }

  const io = new IntersectionObserver(
    (entries) => {
      visible = entries[0]?.isIntersecting ?? false;
      if (visible) start();
      else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    },
    { threshold: 0.02 }
  );
  io.observe(canvas);

  window.addEventListener('resize', resize, { passive: true });
  resize();
  drawFrame(performance.now());

  return {
    pulseScene() {
      sceneBoost = 1.4;
      time += 3.2;
      if (reduced) drawFrame(performance.now());
    },
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('resize', resize);
    }
  };
}

/* ==========================================================================
   3. 60fps 24-Petal 3D Tumbling Depth-of-Field Crimson Petals (APPROACH)
   ========================================================================== */
export function initApproachPetals(canvas) {
  if (!canvas) return () => {};
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let visible = false;
  let rafId = 0;
  let w = 1;
  let h = 1;
  const wind = { x: 0, y: 0, tx: 0, ty: 0 };

  const PETAL_COUNT = 24;
  const petals = Array.from({ length: PETAL_COUNT }, (_, i) => {
    const depth = 0.25 + (i / PETAL_COUNT) * 0.95; // 0.25 far .. 1.2 near
    return {
      x: Math.random(),
      y: Math.random(),
      depth,
      rx: (16 + Math.random() * 28) * depth,
      ry: (10 + Math.random() * 19) * depth,
      rot: Math.random() * Math.PI * 2,
      tumble: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.9,
      tumbleSpeed: 0.7 + Math.random() * 1.4,
      vx: (0.012 + Math.random() * 0.022) * depth,
      vy: (-0.008 - Math.random() * 0.018) * depth,
      swayPhase: Math.random() * Math.PI * 2,
      alpha: depth > 0.95 ? 0.72 : 0.34 + depth * 0.42
    };
  });

  function resize() {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = Math.max(1, r.width);
    h = Math.max(1, r.height);
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  let lastNow = performance.now();
  let t = 0;

  function tick(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
    lastNow = now;
    if (!reduced) t += dt;

    const damp = 1 - Math.exp(-dt * 4);
    wind.x += (wind.tx - wind.x) * damp;
    wind.y += (wind.ty - wind.y) * damp;

    ctx.clearRect(0, 0, w, h);

    for (const p of petals) {
      if (!reduced) {
        p.x += (p.vx + wind.x * 0.035 * p.depth) * dt;
        p.y += (p.vy + Math.sin(t * 1.1 + p.swayPhase) * 0.01 + wind.y * 0.025 * p.depth) * dt;
        p.rot += p.rotSpeed * dt;
        p.tumble += p.tumbleSpeed * dt;

        if (p.x > 1.12) p.x = -0.12;
        if (p.x < -0.14) p.x = 1.1;
        if (p.y < -0.14) p.y = 1.12;
        if (p.y > 1.14) p.y = -0.1;
      }

      const px = p.x * w;
      const py = p.y * h;
      const fold = 0.35 + 0.65 * Math.abs(Math.cos(p.tumble));

      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(p.rot);
      ctx.scale(1, fold);
      ctx.globalAlpha = p.alpha;

      // Rich radial lacquer petal shading
      const g = ctx.createRadialGradient(-p.rx * 0.25, -p.ry * 0.2, 1, 0, 0, p.rx * 1.15);
      g.addColorStop(0, '#f42830');
      g.addColorStop(0.65, '#b80c12');
      g.addColorStop(1, 'rgba(110, 4, 8, 0)');

      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(-p.rx, 0);
      ctx.bezierCurveTo(-p.rx * 0.6, -p.ry * 1.15, p.rx * 0.65, -p.ry * 1.05, p.rx, 0);
      ctx.bezierCurveTo(p.rx * 0.55, p.ry * 1.05, -p.rx * 0.65, p.ry * 0.95, -p.rx, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    if (!reduced && visible && !document.hidden) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = 0;
    }
  }

  function start() {
    if (!rafId && visible && !document.hidden) {
      lastNow = performance.now();
      rafId = requestAnimationFrame(tick);
    }
  }

  const ac = new AbortController();
  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      wind.tx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      wind.ty = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    },
    { passive: true, signal: ac.signal }
  );
  window.addEventListener('resize', resize, { passive: true, signal: ac.signal });

  const io = new IntersectionObserver(
    (entries) => {
      visible = entries[0]?.isIntersecting ?? false;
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
  tick(performance.now());

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    io.disconnect();
    ac.abort();
  };
}
