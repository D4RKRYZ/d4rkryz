/**
 * D4RKRYZ v7 — 3D Wireframe Orbital + Samurai Tsuba Guard & Sumi-Cyan Ink Vortex Engine
 * Full-width responsive particle distribution on mobile & desktop + Midnight Footer Ink Plumes.
 */

export function initFlowVortex(canvas) {
  if (!canvas) return { setPhase() {}, destroy() {} };

  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return { setPhase() {}, destroy() {} };

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reducedMotion = reducedMotionQuery.matches;
  let visible = false;
  let rafId = 0;
  let width = 1;
  let height = 1;

  const targetState = { rotX: 0.35, rotY: 0.2, radiusScale: 0.88, vortexSpeed: 0.65, laserTilt: -0.09 };
  const curState = { ...targetState };
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

  const PARTICLE_COUNT = 1350;
  const particles = new Float32Array(PARTICLE_COUNT * 5);
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const o = i * 5;
    particles[o] = Math.random();
    particles[o + 1] = Math.random() * Math.PI * 2;
    particles[o + 2] = 0.64 + Math.random() * 0.72;
    particles[o + 3] = 0.7 + Math.random() * 1.65;
    particles[o + 4] = 0.25 + Math.random() * 0.72;
  }

  // Concentric orbital rings + traditional octagonal Samurai Tsuba (sword guard) wireframes
  const cylinders = [
    { r: 245, h: 86, ox: 0, oz: 0, segs: 8, struts: 8, violet: false },
    { r: 184, h: 120, ox: -28, oz: 14, segs: 36, struts: 8, violet: true },
    { r: 124, h: 94, ox: 38, oz: -18, segs: 8, struts: 8, violet: false },
    { r: 58, h: 148, ox: 0, oz: 0, segs: 24, struts: 6, violet: false }
  ];

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function project(x, y, z, cx, cy, fov) {
    const scale = fov / Math.max(80, fov + z);
    return { sx: cx + x * scale, sy: cy + y * scale };
  }

  function rotatePoint(x, y, z, rx, ry) {
    const cosY = Math.cos(ry), sinY = Math.sin(ry);
    const x1 = x * cosY - z * sinY;
    const z1 = x * sinY + z * cosY;
    const cosX = Math.cos(rx), sinX = Math.sin(rx);
    return { x: x1, y: y * cosX - z1 * sinX, z: y * sinX + z1 * cosX };
  }

  let time = 0;
  let lastTime = performance.now();

  function drawFrame(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;
    if (!reducedMotion) time += dt;

    const damp = 1 - Math.exp(-dt * 4.5);
    curState.rotX += (targetState.rotX - curState.rotX) * damp;
    curState.rotY += (targetState.rotY - curState.rotY) * damp;
    curState.radiusScale += (targetState.radiusScale - curState.radiusScale) * damp;
    curState.vortexSpeed += (targetState.vortexSpeed - curState.vortexSpeed) * damp;
    curState.laserTilt += (targetState.laserTilt - curState.laserTilt) * damp;
    pointer.x += (pointer.tx - pointer.x) * damp;
    pointer.y += (pointer.ty - pointer.y) * damp;

    const isMobile = width < 768;

    ctx.fillStyle = '#04060c';
    ctx.fillRect(0, 0, width, height);

    const glowG = ctx.createRadialGradient(width * (isMobile ? 0.5 : 0.24), height * 0.52, 20, width * (isMobile ? 0.5 : 0.24), height * 0.52, width * 0.48);
    glowG.addColorStop(0, 'rgba(0, 240, 255, 0.12)');
    glowG.addColorStop(0.55, 'rgba(157, 92, 255, 0.05)');
    glowG.addColorStop(1, 'rgba(4, 6, 12, 0)');
    ctx.fillStyle = glowG;
    ctx.fillRect(0, 0, width, height);

    // Subtle concentric Shoji-style perspective grid
    ctx.strokeStyle = 'rgba(238, 244, 255, 0.04)';
    ctx.lineWidth = 1;
    for (let i = 1; i <= 4; i++) {
      const f = i / 4.4;
      ctx.strokeRect(width * (0.5 - f * 0.5), height * (0.5 - f * 0.5), width * f, height * f);
    }

    // Swirling Sumi-Silver, Cyan & Ion-Violet Vortex (full-width on mobile!)
    const vortexTopX = isMobile ? width * 0.5 + pointer.x * 14 : width * 0.48 + pointer.x * 26;
    const vortexBotX = isMobile ? width * 0.5 - pointer.x * 10 : width * 0.52 - pointer.x * 18;
    const maxSpread = isMobile ? width * 0.48 : Math.min(width * 0.36, 460);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const o = i * 5;
      let hT = particles[o];
      if (!reducedMotion) {
        hT += dt * (0.042 + (1 - hT) * 0.062) * curState.vortexSpeed;
        if (hT > 1) hT -= 1;
        particles[o] = hT;
        particles[o + 1] += dt * (0.36 + hT * 1.45) * curState.vortexSpeed;
      }
      const angle = particles[o + 1];
      const jitter = particles[o + 2];
      const funnelR = isMobile
        ? (0.28 + 0.72 * jitter) * maxSpread
        : (Math.pow(1 - hT, 1.8) * maxSpread + 16) * jitter;
      const centerX = vortexTopX + (vortexBotX - vortexTopX) * hT + Math.sin(hT * 4.5 + time * 0.5) * 16;
      const px = centerX + Math.cos(angle) * funnelR;
      const py = hT * (height + 40) - 20 + Math.sin(angle) * funnelR * (isMobile ? 0.08 : 0.16);
      if (px < -10 || px > width + 10 || py < -10 || py > height + 10) continue;

      const alpha = Math.min(0.92, particles[o + 4] * (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(angle))) * (0.38 + hT * 0.62));
      ctx.fillStyle =
        i % 7 === 0
          ? `rgba(0, 240, 255, ${(alpha * 0.9).toFixed(2)})`
          : i % 15 === 0
            ? `rgba(157, 92, 255, ${(alpha * 0.85).toFixed(2)})`
            : `rgba(232, 240, 255, ${(alpha * 0.72).toFixed(2)})`;
      ctx.fillRect(px, py, particles[o + 3], particles[o + 3]);
    }

    // Twin Cyan & Ion-Violet Optical Sightlines
    const tiltShift = width * curState.laserTilt;
    const drawLaser = (xTop, xBot, endYRatio, col, glow) => {
      ctx.beginPath();
      ctx.moveTo(xTop, 0);
      ctx.lineTo(xBot, height * endYRatio);
      ctx.strokeStyle = glow;
      ctx.lineWidth = 7;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(xTop, 0);
      ctx.lineTo(xBot, height * endYRatio);
      ctx.strokeStyle = col;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    };

    if (isMobile) {
      drawLaser(width * 0.14, width * 0.14 + tiltShift * 0.2, 0.75, 'rgba(0, 240, 255, 0.65)', 'rgba(0, 240, 255, 0.14)');
      drawLaser(width * 0.86, width * 0.86 + tiltShift * 0.25, 0.85, 'rgba(157, 92, 255, 0.6)', 'rgba(157, 92, 255, 0.14)');
    } else {
      const lx1 = width * 0.425 + pointer.x * 16;
      const lx2 = width * 0.455 + pointer.x * 10;
      drawLaser(lx1, lx1 + tiltShift * 0.25, 0.62, 'rgba(0, 240, 255, 0.88)', 'rgba(0, 240, 255, 0.24)');
      drawLaser(lx2, lx2 + width * 0.09 + tiltShift * 0.55, 0.88, 'rgba(157, 92, 255, 0.82)', 'rgba(157, 92, 255, 0.22)');
    }

    // 3D Projected Cyan/Violet Orbital & Octagonal Tsuba Wireframes
    const wireCx = isMobile ? width * 0.5 : width < 960 ? width * 0.34 : width * 0.22;
    const wireCy = isMobile ? height * 0.32 : height * 0.55;
    const baseScale = (Math.min(width, height) / (isMobile ? 540 : 760)) * curState.radiusScale;
    const rx = curState.rotX + pointer.y * 0.25 + Math.sin(time * 0.35) * 0.06;
    const ry = curState.rotY + time * 0.21 + pointer.x * 0.32;
    const fov = 740;

    // Outer moonlit gyro ring
    ctx.beginPath();
    const gyroR = 290 * baseScale;
    for (let s = 0; s <= 64; s++) {
      const a = (s / 64) * Math.PI * 2;
      const rot = rotatePoint(Math.cos(a) * gyroR, Math.sin(a) * gyroR * 0.42, Math.sin(a) * gyroR * 0.9, rx * 0.7 + 0.3, -ry * 0.8);
      const pt = project(rot.x, rot.y, rot.z, wireCx, wireCy, fov);
      if (s === 0) ctx.moveTo(pt.sx, pt.sy);
      else ctx.lineTo(pt.sx, pt.sy);
    }
    ctx.strokeStyle = 'rgba(238, 244, 255, 0.2)';
    ctx.lineWidth = 1;
    ctx.stroke();

    for (const cyl of cylinders) {
      const r = cyl.r * baseScale;
      const halfH = cyl.h * 0.5 * baseScale;
      const ox = cyl.ox * baseScale;
      const oz = cyl.oz * baseScale;
      const passes = cyl.violet
        ? [{ width: 3.2, color: 'rgba(157, 92, 255, 0.24)' }, { width: 1.2, color: 'rgba(157, 92, 255, 0.82)' }]
        : [{ width: 3.4, color: 'rgba(0, 240, 255, 0.22)' }, { width: 1.2, color: 'rgba(0, 240, 255, 0.86)' }];

      for (const pass of passes) {
        ctx.strokeStyle = pass.color;
        ctx.lineWidth = pass.width;
        for (const yOff of [-halfH, halfH]) {
          ctx.beginPath();
          for (let s = 0; s <= cyl.segs; s++) {
            const a = (s / cyl.segs) * Math.PI * 2;
            const rot = rotatePoint(ox + Math.cos(a) * r, yOff, oz + Math.sin(a) * r, rx, ry);
            const pt = project(rot.x, rot.y, rot.z, wireCx, wireCy, fov);
            if (s === 0) ctx.moveTo(pt.sx, pt.sy);
            else ctx.lineTo(pt.sx, pt.sy);
          }
          ctx.stroke();
        }
        ctx.beginPath();
        for (let k = 0; k < cyl.struts; k++) {
          const a = (k / cyl.struts) * Math.PI * 2;
          const pTop = project(...Object.values(rotatePoint(ox + Math.cos(a) * r, -halfH, oz + Math.sin(a) * r, rx, ry)), wireCx, wireCy, fov);
          const pBot = project(...Object.values(rotatePoint(ox + Math.cos(a) * r, halfH, oz + Math.sin(a) * r, rx, ry)), wireCx, wireCy, fov);
          ctx.moveTo(pTop.sx, pTop.sy);
          ctx.lineTo(pBot.sx, pBot.sy);
        }
        ctx.stroke();
      }
    }

    if (!reducedMotion && visible && !document.hidden) rafId = requestAnimationFrame(drawFrame);
    else rafId = 0;
  }

  function start() {
    if (!rafId && visible && !document.hidden) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(drawFrame);
    }
  }

  const ac = new AbortController();
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
    pointer.tx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
    pointer.ty = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
  }, { passive: true, signal: ac.signal });
  window.addEventListener('resize', () => { resize(); if (reducedMotion || !rafId) drawFrame(performance.now()); }, { passive: true, signal: ac.signal });

  const io = new IntersectionObserver((entries) => {
    visible = entries[0]?.isIntersecting ?? false;
    if (visible) start();
    else if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
  }, { threshold: 0.02 });
  io.observe(canvas);

  resize();
  drawFrame(performance.now());

  return {
    setPhase(camera) {
      if (!camera) return;
      targetState.rotX = camera.rotX;
      targetState.rotY = camera.rotY;
      targetState.radiusScale = camera.radiusScale;
      targetState.vortexSpeed = camera.vortexSpeed;
      targetState.laserTilt = camera.laserTilt;
      if (reducedMotion) drawFrame(performance.now());
    },
    destroy() { if (rafId) cancelAnimationFrame(rafId); io.disconnect(); ac.abort(); }
  };
}

export function initFooterSmoke(canvas) {
  if (!canvas) return () => {};
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let visible = false;
  let rafId = 0;
  let w = 1, h = 1;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    w = Math.max(1, rect.width);
    h = Math.max(1, rect.height);
    canvas.width = w;
    canvas.height = h;
  }

  let t = 0;
  function tick() {
    t += 0.008;
    ctx.clearRect(0, 0, w, h);
    const drawPlume = (cx, cy, r, rgba) => {
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      g.addColorStop(0, rgba);
      g.addColorStop(1, 'rgba(4, 6, 12, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    };
    drawPlume(w * (0.28 + Math.sin(t) * 0.09), h * 0.72, Math.max(w, h) * 0.48, 'rgba(0, 240, 255, 0.10)');
    drawPlume(w * (0.74 + Math.cos(t * 0.7) * 0.08), h * 0.30, Math.max(w, h) * 0.44, 'rgba(157, 92, 255, 0.09)');
    if (!reduced && visible && !document.hidden) rafId = requestAnimationFrame(tick);
    else rafId = 0;
  }

  const io = new IntersectionObserver((entries) => {
    visible = entries[0]?.isIntersecting ?? false;
    if (visible && !rafId) {
      if (reduced) tick();
      else rafId = requestAnimationFrame(tick);
    } else if (!visible && rafId) { cancelAnimationFrame(rafId); rafId = 0; }
  }, { threshold: 0.02 });
  io.observe(canvas);
  resize();
  window.addEventListener('resize', resize, { passive: true });
  return () => { if (rafId) cancelAnimationFrame(rafId); io.disconnect(); window.removeEventListener('resize', resize); };
}
