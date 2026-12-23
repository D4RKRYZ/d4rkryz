/**
 * D4RKRYZ v7 — 60fps Sacred Aperture Storyboard Reel & Moonlit Indigo-Cyan Sakura Petals
 */

export function initApertureReel(canvas) {
  if (!canvas) return { pulseScene() {}, destroy() {} };
  const ctx = canvas.getContext('2d');
  if (!ctx) return { pulseScene() {}, destroy() {} };

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let visible = false;
  let rafId = 0;
  let w = 1, h = 1;
  let time = 0;
  let sceneBoost = 0;
  let lastNow = performance.now();

  function resize() {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.4);
    w = Math.max(1, r.width);
    h = Math.max(1, r.height);
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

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
    const cycle = (time / 3.2) % 6;
    const sceneIdx = Math.floor(cycle);
    const localT = cycle - sceneIdx;

    ctx.clearRect(0, 0, w, h);

    const manifesto = canvas.closest('.manifesto');
    const isDark = manifesto?.classList.contains('is-nocturne') || manifesto?.classList.contains('is-atrium');
    const inkStroke = isDark ? 'rgba(238, 244, 255, 0.56)' : 'rgba(7, 13, 26, 0.44)';
    const faintStroke = isDark ? 'rgba(238, 244, 255, 0.16)' : 'rgba(7, 13, 26, 0.14)';
    const accentMain = isDark ? '#00f0ff' : '#008fb3';
    const accentAlt = isDark ? 'rgba(157, 92, 255, 0.78)' : 'rgba(116, 62, 232, 0.55)';

    // Precision dial ticks
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(time * 0.16);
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

    ctx.save();
    ctx.translate(cx, cy);

    // Traditional Kamon-inspired morphing sacred geometry
    const sides = 4 + (sceneIdx % 4);
    const morphR = minR * (0.56 + 0.12 * Math.sin(time * 1.3));
    ctx.save();
    ctx.rotate(time * 0.42 + localT * Math.PI * 0.5);
    ctx.strokeStyle = inkStroke;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    for (let i = 0; i <= sides; i++) {
      const a = (i / sides) * Math.PI * 2;
      const px = Math.cos(a) * morphR, py = Math.sin(a) * morphR;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();

    ctx.rotate(-time * 0.82);
    ctx.strokeStyle = accentMain;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    for (let i = 0; i <= sides + 2; i++) {
      const a = (i / (sides + 2)) * Math.PI * 2;
      const r2 = morphR * (0.62 + 0.11 * Math.cos(a * 2 + time * 1.8));
      const px = Math.cos(a) * r2, py = Math.sin(a) * r2;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.restore();

    // Flowing Violet-Cyan Harmonic Lissajous Ribbon
    ctx.beginPath();
    const freqA = 2 + (sceneIdx % 3);
    const freqB = 3 + ((sceneIdx + 1) % 3);
    for (let i = 0; i <= 120; i++) {
      const u = (i / 120) * Math.PI * 2;
      const lx = Math.sin(u * freqA + time * 1.15) * minR * 0.66;
      const ly = Math.sin(u * freqB + time * 0.88) * minR * 0.66;
      if (i === 0) ctx.moveTo(lx, ly); else ctx.lineTo(lx, ly);
    }
    ctx.strokeStyle = accentAlt;
    ctx.lineWidth = 1.05;
    ctx.stroke();

    // Concentric Cyan Pulse Ring
    const pulseR = ((localT * 1.35) % 1) * minR * 1.12;
    const pulseAlpha = Math.max(0, 1 - pulseR / (minR * 1.12)) * 0.58;
    ctx.beginPath();
    ctx.arc(0, 0, pulseR, 0, Math.PI * 2);
    ctx.strokeStyle = isDark ? `rgba(0, 240, 255, ${pulseAlpha.toFixed(3)})` : `rgba(0, 143, 179, ${pulseAlpha.toFixed(3)})`;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Orbiting Nodes + Center Core
    for (let k = 0; k < 4; k++) {
      const ang = time * (0.85 + k * 0.26) + (k * Math.PI) / 2;
      const orbitR = minR * (0.34 + k * 0.16);
      ctx.fillStyle = k % 2 === 0 ? accentMain : inkStroke;
      ctx.beginPath();
      ctx.arc(Math.cos(ang) * orbitR, Math.sin(ang) * orbitR * 0.72, k === 0 ? 3.6 : 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = accentMain;
    ctx.beginPath();
    ctx.arc(0, 0, 3.2 + Math.sin(time * 3.8) * 0.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (!reduced && visible && !document.hidden) rafId = requestAnimationFrame(drawFrame);
    else rafId = 0;
  }

  function start() {
    if (!rafId && visible && !document.hidden) { lastNow = performance.now(); rafId = requestAnimationFrame(drawFrame); }
  }

  const io = new IntersectionObserver((entries) => {
    visible = entries[0]?.isIntersecting ?? false;
    if (visible) start();
    else if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
  }, { threshold: 0.02 });
  io.observe(canvas);
  window.addEventListener('resize', resize, { passive: true });
  resize();
  drawFrame(performance.now());

  return {
    pulseScene() { sceneBoost = 1.4; time += 3.2; if (reduced) drawFrame(performance.now()); },
    destroy() { if (rafId) cancelAnimationFrame(rafId); io.disconnect(); window.removeEventListener('resize', resize); }
  };
}

/* ==========================================================================
   60fps Moonlit Indigo-Cyan & Sakura-Violet Falling Petals (APPROACH)
   ========================================================================== */
export function initApproachPetals(canvas) {
  if (!canvas) return () => {};
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let visible = false;
  let rafId = 0;
  let w = 1, h = 1;
  const wind = { x: 0, y: 0, tx: 0, ty: 0 };

  const PETAL_COUNT = 16;
  const petals = Array.from({ length: PETAL_COUNT }, (_, i) => {
    const depth = 0.32 + (i / PETAL_COUNT) * 0.82;
    return {
      x: Math.random(),
      y: Math.random(),
      depth,
      rx: (17 + Math.random() * 22) * depth,
      ry: (10 + Math.random() * 14) * depth,
      rot: Math.random() * Math.PI * 2,
      tumble: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.52,
      tumbleSpeed: 0.42 + Math.random() * 0.8,
      vx: (0.008 + Math.random() * 0.013) * depth,
      vy: (-0.004 - Math.random() * 0.01) * depth,
      swayPhase: Math.random() * Math.PI * 2,
      alpha: 0.24 + depth * 0.36,
      tone: i % 3 // 0 = cyan, 1 = violet-sakura, 2 = deep indigo
    };
  });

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
        p.x += (p.vx + wind.x * 0.032 * p.depth) * dt;
        p.y += (p.vy + Math.sin(t * 1.05 + p.swayPhase) * 0.009 + wind.y * 0.022 * p.depth) * dt;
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

      const g = ctx.createRadialGradient(-p.rx * 0.25, -p.ry * 0.2, 1, 0, 0, p.rx * 1.15);
      if (p.tone === 0) {
        g.addColorStop(0, '#00e5ff');
        g.addColorStop(0.65, '#007ea8');
        g.addColorStop(1, 'rgba(0, 80, 120, 0)');
      } else if (p.tone === 1) {
        g.addColorStop(0, '#b388ff');
        g.addColorStop(0.65, '#6a38d9');
        g.addColorStop(1, 'rgba(60, 24, 130, 0)');
      } else {
        g.addColorStop(0, '#274378');
        g.addColorStop(0.65, '#0b1429');
        g.addColorStop(1, 'rgba(6, 10, 20, 0)');
      }

      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(-p.rx, 0);
      ctx.bezierCurveTo(-p.rx * 0.6, -p.ry * 1.15, p.rx * 0.65, -p.ry * 1.05, p.rx, 0);
      ctx.bezierCurveTo(p.rx * 0.55, p.ry * 1.05, -p.rx * 0.65, p.ry * 0.95, -p.rx, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    if (!reduced && visible && !document.hidden) rafId = requestAnimationFrame(tick);
    else rafId = 0;
  }

  function start() {
    if (!rafId && visible && !document.hidden) { lastNow = performance.now(); rafId = requestAnimationFrame(tick); }
  }

  const ac = new AbortController();
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
    wind.tx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
    wind.ty = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
  }, { passive: true, signal: ac.signal });
  window.addEventListener('resize', resize, { passive: true, signal: ac.signal });

  const io = new IntersectionObserver((entries) => {
    visible = entries[0]?.isIntersecting ?? false;
    if (visible) start();
    else if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
  }, { threshold: 0.01 });
  io.observe(canvas);
  resize();
  tick(performance.now());
  return () => { if (rafId) cancelAnimationFrame(rafId); io.disconnect(); ac.abort(); };
}
