/**
 * D4RKRYZ — Real-Time 3D Wireframe Orbital Architecture & Particle Vortex Engine
 * Powers the 4-beat FLOW stage (inspired by 4C's ad. red wireframe + swirling
 * monochrome particle vortex + crimson laser sightlines) and subtle footer mist.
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

  // Smoothly interpolated camera/choreography state across the 4 FLOW steps
  const targetState = { rotX: 0.35, rotY: 0.2, radiusScale: 0.88, vortexSpeed: 0.65, laserTilt: -0.09 };
  const curState = { ...targetState };
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

  // Pre-seed 2,200 monochrome swirling vortex particles (zero per-frame allocations)
  const PARTICLE_COUNT = 2200;
  const particles = new Float32Array(PARTICLE_COUNT * 5);
  // [heightT (0..1), angle, radialJitter, size, alpha]
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const o = i * 5;
    particles[o] = Math.random();
    particles[o + 1] = Math.random() * Math.PI * 2;
    particles[o + 2] = 0.68 + Math.random() * 0.68;
    particles[o + 3] = 0.65 + Math.random() * 1.65;
    particles[o + 4] = 0.25 + Math.random() * 0.72;
  }

  // Nested 3D cylindrical wireframe rings: { radius, height, offsetX, offsetZ, segments }
  const cylinders = [
    { r: 235, h: 90, ox: 0, oz: 0, segs: 44, struts: 10 },
    { r: 175, h: 120, ox: -32, oz: 18, segs: 36, struts: 8 },
    { r: 118, h: 100, ox: 46, oz: -22, segs: 32, struts: 6 },
    { r: 58, h: 145, ox: -8, oz: 6, segs: 24, struts: 6 },
    { r: 96, h: 80, ox: -68, oz: -40, segs: 28, struts: 5 }
  ];

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function project(x, y, z, cx, cy, fov) {
    const depth = fov + z;
    const scale = fov / Math.max(80, depth);
    return {
      sx: cx + x * scale,
      sy: cy + y * scale,
      scale
    };
  }

  function rotatePoint(x, y, z, rx, ry) {
    // Rotate around Y then X
    const cosY = Math.cos(ry);
    const sinY = Math.sin(ry);
    const x1 = x * cosY - z * sinY;
    const z1 = x * sinY + z * cosY;

    const cosX = Math.cos(rx);
    const sinX = Math.sin(rx);
    const y2 = y * cosX - z1 * sinX;
    const z2 = y * sinX + z1 * cosX;

    return { x: x1, y: y2, z: z2 };
  }

  let time = 0;
  let lastTime = performance.now();

  function drawFrame(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;
    if (!reducedMotion) {
      time += dt;
    }

    const damp = 1 - Math.exp(-dt * 4.2);
    curState.rotX += (targetState.rotX - curState.rotX) * damp;
    curState.rotY += (targetState.rotY - curState.rotY) * damp;
    curState.radiusScale += (targetState.radiusScale - curState.radiusScale) * damp;
    curState.vortexSpeed += (targetState.vortexSpeed - curState.vortexSpeed) * damp;
    curState.laserTilt += (targetState.laserTilt - curState.laserTilt) * damp;
    pointer.x += (pointer.tx - pointer.x) * damp;
    pointer.y += (pointer.ty - pointer.y) * damp;

    // 1. Pitch Obsidian Backdrop
    ctx.fillStyle = '#060606';
    ctx.fillRect(0, 0, width, height);

    // 2. Faint Concentric Perspective Registration Grid
    ctx.strokeStyle = 'rgba(242, 240, 236, 0.045)';
    ctx.lineWidth = 1;
    const gridCx = width * 0.5;
    const gridCy = height * 0.5;
    for (let i = 1; i <= 5; i++) {
      const f = i / 5.4;
      const gw = width * f;
      const gh = height * f;
      ctx.strokeRect(gridCx - gw * 0.5, gridCy - gh * 0.5, gw, gh);
    }

    // 3. Swirling Monochrome Ink/Ash Funnel Vortex
    const vortexTopX = width * 0.48 + pointer.x * 26;
    const vortexBotX = width * 0.52 - pointer.x * 18;
    const maxSpread = Math.min(width * 0.36, 460);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const o = i * 5;
      let hT = particles[o];
      if (!reducedMotion) {
        hT += dt * (0.04 + (1 - hT) * 0.06) * curState.vortexSpeed;
        if (hT > 1) hT -= 1;
        particles[o] = hT;
        particles[o + 1] += dt * (0.35 + hT * 1.45) * curState.vortexSpeed;
      }

      const angle = particles[o + 1];
      const jitter = particles[o + 2];
      const size = particles[o + 3];
      const baseAlpha = particles[o + 4];

      // Wide funnel at top narrowing sharply to bright dense vortex stem at bottom
      const funnelR = (Math.pow(1 - hT, 1.85) * maxSpread + 18) * jitter;
      const centerX = vortexTopX + (vortexBotX - vortexTopX) * hT + Math.sin(hT * 4.5 + time * 0.5) * 18;
      const px = centerX + Math.cos(angle) * funnelR;
      const py = hT * (height + 40) - 20 + Math.sin(angle) * funnelR * 0.16;

      if (px < -10 || px > width + 10 || py < -10 || py > height + 10) continue;

      const depthFactor = 0.5 + 0.5 * Math.sin(angle);
      const densityBoost = 0.35 + hT * 0.65;
      const alpha = Math.min(0.95, baseAlpha * (0.35 + 0.65 * depthFactor) * densityBoost);

      ctx.fillStyle = `rgba(242, 240, 236, ${alpha.toFixed(3)})`;
      ctx.fillRect(px, py, size, size);
    }

    // 4. Dual Razor Crimson Laser Sightlines slicing vertically through the vortex
    const laserX1 = width * 0.43 + pointer.x * 16;
    const laserX2 = width * 0.455 + pointer.x * 10;
    const tiltShift = width * curState.laserTilt;

    const drawLaser = (xTop, xBot, endYRatio, glowAlpha) => {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(xTop, 0);
      ctx.lineTo(xBot, height * endYRatio);
      ctx.strokeStyle = `rgba(215, 20, 26, ${glowAlpha * 0.42})`;
      ctx.lineWidth = 8;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(xTop, 0);
      ctx.lineTo(xBot, height * endYRatio);
      ctx.strokeStyle = `rgba(255, 78, 56, ${glowAlpha})`;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();
    };

    drawLaser(laserX1, laserX1 + tiltShift * 0.25, 0.56, 0.9);
    drawLaser(laserX2, laserX2 + width * 0.09 + tiltShift * 0.6, 0.84, 0.95);

    // 5. 3D Projected Crimson Wireframe Orbital Cylinder Architecture (Left/Lower-Left Anchor)
    const wireCx = width < 900 ? width * 0.34 : width * 0.2;
    const wireCy = height * 0.56;
    const baseScale = Math.min(width, height) / 760 * curState.radiusScale;
    const rx = curState.rotX + pointer.y * 0.22 + Math.sin(time * 0.35) * 0.06;
    const ry = curState.rotY + time * 0.18 + pointer.x * 0.28;
    const fov = 740;

    ctx.save();
    for (const cyl of cylinders) {
      const r = cyl.r * baseScale;
      const halfH = cyl.h * 0.5 * baseScale;
      const ox = cyl.ox * baseScale;
      const oz = cyl.oz * baseScale;

      // Top & bottom rings (with soft crimson bloom pass + crisp vermilion core)
      for (const pass of [
        { width: 3.4, color: 'rgba(215, 20, 26, 0.26)' },
        { width: 1.15, color: 'rgba(255, 74, 58, 0.82)' }
      ]) {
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

        // Vertical structural struts
        ctx.beginPath();
        for (let k = 0; k < cyl.struts; k++) {
          const a = (k / cyl.struts) * Math.PI * 2;
          const topR = rotatePoint(ox + Math.cos(a) * r, -halfH, oz + Math.sin(a) * r, rx, ry);
          const botR = rotatePoint(ox + Math.cos(a) * r, halfH, oz + Math.sin(a) * r, rx, ry);
          const pTop = project(topR.x, topR.y, topR.z, wireCx, wireCy, fov);
          const pBot = project(botR.x, botR.y, botR.z, wireCx, wireCy, fov);
          ctx.moveTo(pTop.sx, pTop.sy);
          ctx.lineTo(pBot.sx, pBot.sy);
        }
        ctx.stroke();
      }
    }
    ctx.restore();

    if (!reducedMotion && visible && !document.hidden) {
      rafId = requestAnimationFrame(drawFrame);
    } else {
      rafId = 0;
    }
  }

  function start() {
    if (!rafId && visible && !document.hidden) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(drawFrame);
    }
  }

  const ac = new AbortController();

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      pointer.tx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      pointer.ty = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    },
    { passive: true, signal: ac.signal }
  );

  window.addEventListener(
    'resize',
    () => {
      resize();
      if (reducedMotion || !rafId) drawFrame(performance.now());
    },
    { passive: true, signal: ac.signal }
  );

  reducedMotionQuery.addEventListener(
    'change',
    (e) => {
      reducedMotion = e.matches;
      if (reducedMotion && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
        drawFrame(performance.now());
      } else if (!reducedMotion && visible) {
        start();
      }
    },
    { signal: ac.signal }
  );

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
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
      ac.abort();
    }
  };
}

/**
 * Ambient low-frequency ink-smoke aura in the obsidian footer.
 */
export function initFooterSmoke(canvas) {
  if (!canvas) return () => {};
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let visible = false;
  let rafId = 0;
  let w = 1;
  let h = 1;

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
      g.addColorStop(1, 'rgba(6, 6, 6, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    };

    drawPlume(w * (0.28 + Math.sin(t) * 0.08), h * 0.72, Math.max(w, h) * 0.45, 'rgba(215, 20, 26, 0.09)');
    drawPlume(w * (0.74 + Math.cos(t * 0.7) * 0.08), h * 0.35, Math.max(w, h) * 0.4, 'rgba(242, 240, 236, 0.045)');

    if (!reduced && visible && !document.hidden) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = 0;
    }
  }

  const io = new IntersectionObserver(
    (entries) => {
      visible = entries[0]?.isIntersecting ?? false;
      if (visible && !rafId) {
        if (reduced) tick();
        else rafId = requestAnimationFrame(tick);
      } else if (!visible && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    },
    { threshold: 0.02 }
  );
  io.observe(canvas);
  resize();
  window.addEventListener('resize', resize, { passive: true });

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    io.disconnect();
    window.removeEventListener('resize', resize);
  };
}
