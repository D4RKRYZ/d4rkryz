/**
 * D4RKRYZ v8 — 60fps Moonlit Indigo-Cyan & Sakura-Violet Falling Petals
 * Gentle depth-layered drifting atmosphere across the Moonlit Washi chapters.
 */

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
    const depth = 0.34 + (i / PETAL_COUNT) * 0.78;
    return {
      x: Math.random(),
      y: Math.random(),
      depth,
      rx: (15 + Math.random() * 20) * depth,
      ry: (9 + Math.random() * 13) * depth,
      rot: Math.random() * Math.PI * 2,
      tumble: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.48,
      tumbleSpeed: 0.4 + Math.random() * 0.75,
      vx: (0.008 + Math.random() * 0.012) * depth,
      vy: (-0.004 - Math.random() * 0.009) * depth,
      swayPhase: Math.random() * Math.PI * 2,
      alpha: 0.2 + depth * 0.32,
      tone: i % 3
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
        p.x += (p.vx + wind.x * 0.028 * p.depth) * dt;
        p.y += (p.vy + Math.sin(t * 1.05 + p.swayPhase) * 0.008 + wind.y * 0.02 * p.depth) * dt;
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
