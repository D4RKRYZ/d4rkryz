/**
 * D4RKRYZ v8 — Seamless Organic Sumi-Ink Page-Blend Canvases & Scroll Choreography
 * Dissolves every Dark <-> Moonlit-Washi chapter transition into a living,
 * scroll-scrubbed Japanese brush-ink wave with a delicate electric cyan/violet mist rim.
 */

export function initBlendSeams() {
  const canvases = Array.from(document.querySelectorAll('[data-blend-seam]'));
  if (!canvases.length) return () => {};

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = canvases
    .map((canvas) => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return null;
      return {
        canvas,
        ctx,
        from: canvas.getAttribute('data-from') || '#050811',
        to: canvas.getAttribute('data-to') || '#eff3f9',
        glow: canvas.getAttribute('data-glow') || 'rgba(0, 240, 255, 0.42)',
        glowAlt: canvas.getAttribute('data-glow-alt') || 'rgba(157, 92, 255, 0.28)',
        w: 1,
        h: 1,
        targetP: 0.5,
        smoothP: 0.5,
        visible: false
      };
    })
    .filter(Boolean);

  function resizeAll() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.35);
    for (const s of items) {
      const r = s.canvas.getBoundingClientRect();
      s.w = Math.max(1, r.width);
      s.h = Math.max(1, r.height);
      s.canvas.width = Math.floor(s.w * dpr);
      s.canvas.height = Math.floor(s.h * dpr);
      s.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }

  function drawSeam(s, t) {
    const { ctx, w, h, from, to, glow, glowAlt } = s;
    const p = s.smoothP;

    // Seamless solid anchors at top (0..14%) and bottom (86..100%) so neighboring sections never show a cut
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, from);
    grad.addColorStop(0.28, from);
    grad.addColorStop(0.86, to);
    grad.addColorStop(1, to);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const step = Math.max(8, Math.round(w / 80));
    const drawWave = (baseY, amp, freq, phase, fill, alpha, stroke, strokeW) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.moveTo(0, h + 4);
      for (let x = 0; x <= w + step; x += step) {
        const nx = x / w;
        const y =
          h * baseY +
          Math.sin(nx * freq + phase + t * 0.68) * amp +
          Math.cos(nx * freq * 2.1 - phase * 1.15 - t * 0.42) * (amp * 0.42) +
          Math.sin(nx * freq * 0.55 + p * 3.0) * (amp * 0.34);
        ctx.lineTo(x, Math.max(h * 0.14, Math.min(h * 0.90, y)));
      }
      ctx.lineTo(w + 4, h + 4);
      ctx.closePath();
      if (fill) {
        ctx.fillStyle = fill;
        ctx.fill();
      }
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = strokeW;
        ctx.stroke();
      }
      ctx.restore();
    };

    // Multi-layered Sumi-ink & electric cyan/violet atmospheric mist waves
    drawWave(0.46 - p * 0.13, h * 0.17, 4.6, p * 3.1, glowAlt, 0.32, null, 0);
    drawWave(0.54 - p * 0.14, h * 0.15, 6.0, -p * 2.5 + 1.0, glow, 0.24, null, 0);
    drawWave(0.62 - p * 0.15, h * 0.13, 5.2, p * 2.6 + 0.5, to, 1.0, glow, 1.5);
  }

  let rafId = 0;
  let lastNow = performance.now();
  let time = 0;

  function tick(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
    lastNow = now;
    if (!reduced) time += dt;

    let anyVisible = false;
    const damp = 1 - Math.exp(-dt * 9);
    const vh = window.innerHeight || 900;

    for (const s of items) {
      if (!s.visible) continue;
      anyVisible = true;
      const r = s.canvas.getBoundingClientRect();
      s.targetP = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      s.smoothP += (s.targetP - s.smoothP) * damp;
      drawSeam(s, time);
    }

    if (!reduced && anyVisible && !document.hidden) rafId = requestAnimationFrame(tick);
    else rafId = 0;
  }

  function start() {
    if (!rafId && !document.hidden) {
      lastNow = performance.now();
      rafId = requestAnimationFrame(tick);
    }
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const inst = items.find((x) => x.canvas === e.target);
        if (inst) inst.visible = e.isIntersecting;
      }
      if (items.some((x) => x.visible)) start();
    },
    { threshold: 0.01, rootMargin: '80px 0px 80px 0px' }
  );
  items.forEach((s) => io.observe(s.canvas));

  const ac = new AbortController();
  window.addEventListener('resize', () => { resizeAll(); items.forEach((s) => drawSeam(s, time)); }, { passive: true, signal: ac.signal });
  window.addEventListener('scroll', start, { passive: true, signal: ac.signal });

  resizeAll();
  items.forEach((s) => drawSeam(s, 0));

  return () => { if (rafId) cancelAnimationFrame(rafId); io.disconnect(); ac.abort(); };
}

/* ==========================================================================
   Continuous Scroll-Driven Parallax & Smooth Stage Elevation
   ========================================================================== */
export function initScrollChoreography() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const parallaxNodes = Array.from(document.querySelectorAll('[data-parallax]'));
  const scaleNodes = Array.from(document.querySelectorAll('[data-scroll-scale]'));
  if (reduced || (!parallaxNodes.length && !scaleNodes.length)) return () => {};

  let rafId = 0;

  function update() {
    rafId = 0;
    const vh = window.innerHeight || 900;

    for (const el of parallaxNodes) {
      const r = el.getBoundingClientRect();
      if (r.bottom < -120 || r.top > vh + 120) continue;
      const speed = parseFloat(el.getAttribute('data-parallax') || '0.12');
      const centerOffset = (r.top + r.height * 0.5 - vh * 0.5) / vh;
      const shift = Math.max(-70, Math.min(70, centerOffset * speed * 140));
      el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
    }

    for (const el of scaleNodes) {
      const r = el.getBoundingClientRect();
      if (r.bottom < -80 || r.top > vh + 80) continue;
      const enter = Math.min(1, Math.max(0, (vh * 0.96 - r.top) / (vh * 0.52)));
      const sc = 0.955 + enter * 0.045;
      const op = 0.45 + enter * 0.55;
      el.style.transform = `scale(${sc.toFixed(4)})`;
      el.style.opacity = op.toFixed(3);
    }
  }

  function onScroll() {
    if (!rafId) rafId = requestAnimationFrame(update);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update();

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
  };
}
