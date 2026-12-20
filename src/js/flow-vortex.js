/**
 * D4RKRYZ — Real-Time 3D Wireframe Orbital Architecture & Particle Vortex Engine v2
 * Adds inclined outer gyro rings, luminous intersection vertices, pointer orbit response,
 * and live telemetry callback for the FLOW HUD.
 */

export function initFlowVortex(canvas, onTelemetry) {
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

  const PARTICLE_COUNT = 2600;
  const particles = new Float32Array(PARTICLE_COUNT * 5);
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const o = i * 5;
    particles[o] = Math.random();
    particles[o + 1] = Math.random() * Math.PI * 2;
    particles[o + 2] = 0.64 + Math.random() * 0.72;
    particles[o + 3] = 0.65 + Math.random() * 1.75;
    particles[o + 4] = 0.25 + Math.random() * 0.75;
  }

  const cylinders = [
    { r: 245, h: 96, ox: 0, oz: 0, segs: 48, struts: 12 },
    { r: 180, h: 128, ox: -34, oz: 18, segs: 36, struts: 8 },
    { r: 120, h: 102, ox: 48, oz: -22, segs: 32, struts: 6 },
    { r: 58, h: 152, ox: -8, oz: 6, segs: 24, struts: 6 },
    { r: 96, h: 82, ox: -70, oz: -42, segs: 28, struts: 5 }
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
    return { sx: cx + x * scale, sy: cy + y * scale, scale };
  }

  function rotatePoint(x, y, z, rx, ry) {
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
  let lastTelemetryTime = 0;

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

    // 1. Deep Obsidian Void + Subtle Ambient Crimson Glow
    ctx.fillStyle = '#060606';
    ctx.fillRect(0, 0, width, height);

    const glowG = ctx.createRadialGradient(width * 0.24, height * 0.56, 20, width * 0.24, height * 0.56, width * 0.42);
    glowG.addColorStop(0, 'rgba(215, 20, 26, 0.14)');
    glowG.addColorStop(1, 'rgba(6, 6, 6, 0)');
    ctx.fillStyle = glowG;
    ctx.fillRect(0, 0, width, height);

    // 2. Faint Concentric Perspective Grid
    ctx.strokeStyle = 'rgba(242, 240, 236, 0.045)';
    ctx.lineWidth = 1;
    const gridCx = width * 0.5;
    const gridCy = height * 0.5;
    for (let i = 1; i <= 5; i++) {
      const f = i / 5.3;
      const gw = width * f;
      const gh = height * f;
      ctx.strokeRect(gridCx - gw * 0.5, gridCy - gh * 0.5, gw, gh);
    }

    // 3. Swirling 2,600-Particle Monochrome Ink/Ash Funnel Vortex
    const vortexTopX = width * 0.48 + pointer.x * 28;
    const vortexBotX = width * 0.52 - pointer.x * 20;
    const maxSpread = Math.min(width * 0.37, 475);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const o = i * 5;
      let hT = particles[o];
      if (!reducedMotion) {
        hT += dt * (0.042 + (1 - hT) * 0.064) * curState.vortexSpeed;
        if (hT > 1) hT -= 1;
        particles[o] = hT;
        particles[o + 1] += dt * (0.36 + hT * 1.52) * curState.vortexSpeed;
      }

      const angle = particles[o + 1];
      const jitter = particles[o + 2];
      const size = particles[o + 3];
      const baseAlpha = particles[o + 4];

      const funnelR = (Math.pow(1 - hT, 1.85) * maxSpread + 16) * jitter;
      const centerX = vortexTopX + (vortexBotX - vortexTopX) * hT + Math.sin(hT * 4.6 + time * 0.52) * 18;
      const px = centerX + Math.cos(angle) * funnelR;
      const py = hT * (height + 40) - 20 + Math.sin(angle) * funnelR * 0.16;

      if (px < -10 || px > width + 10 || py < -10 || py > height + 10) continue;

      const depthFactor = 0.5 + 0.5 * Math.sin(angle);
      const densityBoost = 0.36 + hT * 0.64;
      const alpha = Math.min(0.95, baseAlpha * (0.35 + 0.65 * depthFactor) * densityBoost);

      ctx.fillStyle =
        i % 29 === 0
          ? `rgba(255, 78, 56, ${(alpha * 0.9).toFixed(3)})`
          : `rgba(242, 240, 236, ${alpha.toFixed(3)})`;
      ctx.fillRect(px, py, size, size);
    }

    // 4. Dual Razor Crimson Laser Sightlines
    const laserX1 = width * 0.425 + pointer.x * 16;
    const laserX2 = width * 0.455 + pointer.x * 10;
    const tiltShift = width * curState.laserTilt;

    const drawLaser = (xTop, xBot, endYRatio, glowAlpha) => {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(xTop, 0);
      ctx.lineTo(xBot, height * endYRatio);
      ctx.strokeStyle = `rgba(215, 20, 26, ${glowAlpha * 0.44})`;
      ctx.lineWidth = 9;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(xTop, 0);
      ctx.lineTo(xBot, height * endYRatio);
      ctx.strokeStyle = `rgba(255, 92, 66, ${glowAlpha})`;
      ctx.lineWidth = 1.65;
      ctx.stroke();
      ctx.restore();
    };

    drawLaser(laserX1, laserX1 + tiltShift * 0.25, 0.58, 0.92);
    drawLaser(laserX2, laserX2 + width * 0.095 + tiltShift * 0.6, 0.86, 0.96);

    // 5. 3D Projected Crimson Wireframe Orbital Cylinders + Inclined Gyro Ring + Nodes
    const wireCx = width < 900 ? width * 0.34 : width * 0.21;
    const wireCy = height * 0.56;
    const baseScale = (Math.min(width, height) / 760) * curState.radiusScale;
    const rx = curState.rotX + pointer.y * 0.26 + Math.sin(time * 0.35) * 0.06;
    const ry = curState.rotY + time * 0.21 + pointer.x * 0.34;
    const fov = 740;

    ctx.save();
    // Inclined Outer Gyro Ring
    ctx.beginPath();
    const gyroR = 292 * baseScale;
    for (let s = 0; s <= 64; s++) {
      const a = (s / 64) * Math.PI * 2;
      const gx = Math.cos(a) * gyroR;
      const gy = Math.sin(a) * gyroR * 0.42;
      const gz = Math.sin(a) * gyroR * 0.9;
      const rot = rotatePoint(gx, gy, gz, rx * 0.7 + 0.3, -ry * 0.8);
      const pt = project(rot.x, rot.y, rot.z, wireCx, wireCy, fov);
      if (s === 0) ctx.moveTo(pt.sx, pt.sy);
      else ctx.lineTo(pt.sx, pt.sy);
    }
    ctx.strokeStyle = 'rgba(242, 240, 236, 0.22)';
    ctx.lineWidth = 1;
    ctx.stroke();

    for (const cyl of cylinders) {
      const r = cyl.r * baseScale;
      const halfH = cyl.h * 0.5 * baseScale;
      const ox = cyl.ox * baseScale;
      const oz = cyl.oz * baseScale;

      for (const pass of [
        { width: 3.8, color: 'rgba(215, 20, 26, 0.26)' },
        { width: 1.2, color: 'rgba(255, 78, 58, 0.86)' }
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

      // Luminous vertex nodes on the primary outer ring
      if (cyl.r > 200) {
        ctx.fillStyle = 'rgba(255, 240, 232, 0.9)';
        for (let k = 0; k < cyl.struts; k += 2) {
          const a = (k / cyl.struts) * Math.PI * 2;
          const topR = rotatePoint(ox + Math.cos(a) * r, -halfH, oz + Math.sin(a) * r, rx, ry);
          const pt = project(topR.x, topR.y, topR.z, wireCx, wireCy, fov);
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, 2.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.restore();

    if (onTelemetry && now - lastTelemetryTime > 120) {
      lastTelemetryTime = now;
      const az = (((ry * 180) / Math.PI) % 360 + 360) % 360;
      const pitch = ((rx * 180) / Math.PI).toFixed(1);
      const rpm = Math.round(curState.vortexSpeed * 64);
      onTelemetry({ az: az.toFixed(0).padStart(3, '0'), pitch, rpm });
    }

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
    t += 0.009;
    ctx.clearRect(0, 0, w, h);

    const drawPlume = (cx, cy, r, rgba) => {
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      g.addColorStop(0, rgba);
      g.addColorStop(1, 'rgba(6, 6, 6, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    };

    drawPlume(w * (0.28 + Math.sin(t) * 0.09), h * 0.7, Math.max(w, h) * 0.48, 'rgba(215, 20, 26, 0.11)');
    drawPlume(w * (0.74 + Math.cos(t * 0.7) * 0.08), h * 0.32, Math.max(w, h) * 0.42, 'rgba(242, 240, 236, 0.055)');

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
