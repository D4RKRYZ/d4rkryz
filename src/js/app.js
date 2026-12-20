/**
 * D4RKRYZ — Master Kinetic Choreography & Interaction Controller
 */

import { CASE_STUDIES, APPROACH_PILLARS, FLOW_STEPS, CRAFT_SPECS } from './studio-data.js';
import { StudioAudio } from './audio-synth.js';
import { initHeroShader } from './webgl-hero.js';
import { initFlowVortex, initFooterSmoke } from './flow-vortex.js';

const audio = new StudioAudio();
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* --------------------------------------------------------------------------
   1. Split-Character Micro-Interaction Hydrators (.cta-roll & .view-more)
   -------------------------------------------------------------------------- */
function hydrateRollingButtons(root = document) {
  root.querySelectorAll('.cta-roll').forEach((btn) => {
    const label = btn.getAttribute('data-label') || btn.textContent.trim();
    const hasArrow = btn.hasAttribute('data-arrow');
    const frag = document.createDocumentFragment();
    const wrap = document.createElement('span');
    wrap.className = 'roll-chars';
    wrap.setAttribute('aria-hidden', 'true');

    Array.from(label).forEach((char, idx) => {
      const span = document.createElement('span');
      span.className = 'ch';
      span.style.setProperty('--i', String(idx));
      const ch = char === ' ' ? '\u00A0' : char;
      span.innerHTML = `<span class="ch-top">${ch}</span><span class="ch-bot">${ch}</span>`;
      wrap.appendChild(span);
    });

    const sr = document.createElement('span');
    sr.className = 'sr-only';
    sr.textContent = label;

    frag.appendChild(sr);
    frag.appendChild(wrap);

    if (hasArrow) {
      const arrow = document.createElement('span');
      arrow.className = 'roll-arrow';
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '→';
      frag.appendChild(arrow);
    }

    btn.textContent = '';
    btn.appendChild(frag);
  });

  root.querySelectorAll('.view-more').forEach((btn) => {
    const label = btn.getAttribute('data-label') || 'VIEW MORE';
    const charsWrap = btn.querySelector('.view-more-chars');
    if (!charsWrap) return;
    charsWrap.textContent = '';
    Array.from(label).forEach((char, idx) => {
      const span = document.createElement('span');
      span.className = 'vm-ch';
      span.style.setProperty('--i', String(idx));
      const ch = char === ' ' ? '\u00A0' : char;
      span.innerHTML = `<span class="vm-a">${ch}</span><span class="vm-b">${ch}</span>`;
      charsWrap.appendChild(span);
    });
  });
}

/* --------------------------------------------------------------------------
   2. Preloader (#intro)
   -------------------------------------------------------------------------- */
function runPreloader() {
  const preloader = document.getElementById('preloader');
  const pctEl = document.getElementById('preloader-pct');
  if (!preloader || !pctEl) return;

  if (reducedMotion) {
    pctEl.textContent = '100%';
    preloader.classList.add('is-done');
    return;
  }

  requestAnimationFrame(() => preloader.classList.add('is-active'));

  const duration = 1050;
  const start = performance.now();

  function tick(now) {
    const p = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - p, 3);
    pctEl.textContent = `${Math.round(eased * 100)}%`;
    if (p < 1) {
      requestAnimationFrame(tick);
    } else {
      setTimeout(() => {
        preloader.classList.add('is-done');
      }, 220);
    }
  }
  requestAnimationFrame(tick);
}

/* --------------------------------------------------------------------------
   3. Live Studio Telemetry Watch (UTC + Poetic Solar/Nocturne Phase)
   -------------------------------------------------------------------------- */
function initStudioClocks() {
  const timeNodes = document.querySelectorAll('[data-clock-time]');
  const phaseNodes = document.querySelectorAll('[data-clock-phase]');

  function getWatchPhase(hour) {
    if (hour >= 5 && hour < 8) return 'Dawn Watch — First Light · 黎明';
    if (hour >= 8 && hour < 12) return 'Morning Watch — High Clarity · 辰ノ刻';
    if (hour >= 12 && hour < 17) return 'Zenith Watch — Studio Peak · 午ノ刻';
    if (hour >= 17 && hour < 21) return 'Dusk Watch — Crimson Hour · 暮六ツ';
    return 'Nocturne Watch — Deep Craft · 丑三ツ';
  }

  function update() {
    const now = new Date();
    const utcStr = new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
      timeZone: 'UTC'
    }).format(now);
    const phase = getWatchPhase(now.getUTCHours());

    timeNodes.forEach((el) => {
      el.textContent = `Studio Time (UTC): ${utcStr}`;
    });
    phaseNodes.forEach((el) => {
      el.textContent = phase;
    });
  }

  update();
  setInterval(update, 1000);
}

/* --------------------------------------------------------------------------
   4. Auto Polarity Detection for Persistent HUD & Cursor
   -------------------------------------------------------------------------- */
function initPolarityObserver() {
  const hud = document.getElementById('studio-hud');
  const cursor = document.getElementById('studio-cursor');
  const hero = document.getElementById('hero');
  const sections = Array.from(document.querySelectorAll('[data-polarity]'));
  if (!hud || sections.length === 0) return;

  function sync() {
    const probeY = 48;
    let activePolarity = 'dark';
    for (const sec of sections) {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= probeY && rect.bottom > probeY) {
        activePolarity = sec.getAttribute('data-polarity') || 'dark';
        break;
      }
    }
    hud.setAttribute('data-polarity', activePolarity);
    if (cursor) cursor.setAttribute('data-polarity', activePolarity);

    if (hero) {
      const heroRect = hero.getBoundingClientRect();
      hud.classList.toggle('is-hidden-brand', heroRect.bottom > window.innerHeight * 0.45);
    }
  }

  window.addEventListener('scroll', sync, { passive: true });
  window.addEventListener('resize', sync, { passive: true });
  sync();
}

/* --------------------------------------------------------------------------
   5. Stage 02 Interactive Change! Ribbon & 3D Faceted Obsidian Aperture
   -------------------------------------------------------------------------- */
function initManifestoStage() {
  const manifesto = document.getElementById('manifesto');
  const changeBtn = document.getElementById('change-edition-btn');
  const editionName = document.getElementById('edition-name');
  const aperture = document.getElementById('obsidian-aperture');
  if (!manifesto) return;

  if (changeBtn) {
    changeBtn.addEventListener('click', () => {
      const isAlt = manifesto.classList.toggle('is-alt');
      if (editionName) {
        editionName.textContent = isAlt
          ? 'EDITION II — HALFTONE LITHOGRAPH'
          : 'EDITION I — ARCHITECTURAL MONOLITH';
      }
      audio.accentShift();
    });
  }

  if (aperture && !reducedMotion && window.matchMedia('(pointer: fine)').matches) {
    manifesto.addEventListener(
      'pointermove',
      (e) => {
        const rect = manifesto.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
        const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
        aperture.style.transform = `rotateX(${(-ny * 18).toFixed(2)}deg) rotateY(${(nx * 20).toFixed(2)}deg)`;
      },
      { passive: true }
    );
    manifesto.addEventListener('pointerleave', () => {
      aperture.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  }
}

/* --------------------------------------------------------------------------
   6. Stage 04 Pinned Horizontal Emakimono Works Gallery
   -------------------------------------------------------------------------- */
function initWorksGallery(openCaseModal) {
  const track = document.getElementById('works');
  const rail = document.getElementById('works-rail');
  const axis = document.getElementById('emakimono-axis');
  const progressBar = document.getElementById('works-progress-fill');
  const pills = Array.from(document.querySelectorAll('.works-pill'));
  if (!track || !rail) return;

  // Render slides from CASE_STUDIES
  rail.innerHTML = CASE_STUDIES.map(
    (item) => `
      <article class="work-slide" data-work-id="${item.id}">
        <div class="work-slide-bg" aria-hidden="true">
          <img src="${item.secondaryImage}" alt="" loading="lazy" />
        </div>
        <div class="work-stack-wrap">
          <button
            type="button"
            class="work-stack"
            data-open-case="${item.id}"
            aria-label="Inspect case study: ${item.subtitle}"
          >
            <div class="stack-card back-left">
              <img src="${item.secondaryImage}" alt="" loading="lazy" />
            </div>
            <div class="stack-card back-right">
              <img src="${item.tertiaryImage}" alt="" loading="lazy" />
            </div>
            <div class="stack-card front">
              <div class="stack-chrome" aria-hidden="true">
                <span class="stack-dots"><i></i><i></i><i></i></span>
                <span class="stack-url">d4rkryz / ${item.id}</span>
              </div>
              <img src="${item.image}" alt="${item.subtitle}" loading="lazy" />
            </div>
          </button>
        </div>
        <div class="work-copy">
          <p class="work-cat">${item.category}</p>
          <h3 class="work-title">${item.title}</h3>
          <p class="work-sub">${item.subtitle}</p>
          <p class="work-desc">${item.summary}</p>
          <div class="work-footer-row">
            <span class="work-num">${item.index}</span>
            <button
              type="button"
              class="view-more"
              data-label="VIEW MORE"
              data-open-case="${item.id}"
            >
              <span class="view-more-line" aria-hidden="true"></span>
              <span class="view-more-chars">VIEW MORE</span>
            </button>
            <span class="work-num">${item.total}</span>
          </div>
        </div>
      </article>
    `
  ).join('');

  rail.querySelectorAll('[data-open-case]').forEach((el) => {
    el.addEventListener('click', () => {
      const id = el.getAttribute('data-open-case');
      if (id) openCaseModal(id);
    });
  });

  function updateHorizontalScroll() {
    if (window.innerWidth < 960) {
      rail.style.removeProperty('--works-tx');
      return;
    }
    const rect = track.getBoundingClientRect();
    const maxTravel = Math.max(1, track.offsetHeight - window.innerHeight);
    const p = Math.min(1, Math.max(0, -rect.top / maxTravel));
    const maxShift = Math.max(0, rail.scrollWidth - window.innerWidth);
    const tx = -p * maxShift;

    rail.style.setProperty('--works-tx', `${tx.toFixed(1)}px`);
    rail.style.setProperty('--works-bg-tx', `${(p * 80).toFixed(1)}px`);
    if (axis) axis.style.setProperty('--roller-y', `${(p * -120).toFixed(1)}px`);
    if (progressBar) progressBar.style.setProperty('--works-progress', Math.max(0.06, p).toFixed(4));

    const activeIdx = Math.min(CASE_STUDIES.length - 1, Math.round(p * (CASE_STUDIES.length - 1)));
    pills.forEach((pill, i) => {
      pill.classList.toggle('is-active', i === activeIdx);
      pill.setAttribute('aria-pressed', String(i === activeIdx));
    });
  }

  pills.forEach((pill, idx) => {
    pill.addEventListener('click', () => {
      audio.pulseTick();
      if (window.innerWidth < 960) {
        const slide = rail.children[idx];
        slide?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
        return;
      }
      const maxTravel = Math.max(1, track.offsetHeight - window.innerHeight);
      const trackTop = track.getBoundingClientRect().top + window.scrollY;
      const targetTop = trackTop + (idx / (CASE_STUDIES.length - 1)) * maxTravel;
      window.scrollTo({ top: targetTop, behavior: reducedMotion ? 'auto' : 'smooth' });
    });
  });

  window.addEventListener('scroll', updateHorizontalScroll, { passive: true });
  window.addEventListener('resize', updateHorizontalScroll, { passive: true });
  updateHorizontalScroll();
}

/* --------------------------------------------------------------------------
   7. Stage 05 Interactive Approach Disciplines (01–03)
   -------------------------------------------------------------------------- */
function initApproachStage() {
  const tabsWrap = document.getElementById('approach-tabs');
  const card = document.getElementById('approach-card');
  if (!tabsWrap || !card) return;

  let activeIdx = 0;

  function renderPillar(idx, animate = true) {
    const p = APPROACH_PILLARS[idx];
    if (!p) return;
    activeIdx = idx;

    const apply = () => {
      card.innerHTML = `
        <div class="chamfer-num">${p.code}</div>
        <h3 class="chamfer-title">${p.headline}</h3>
        <p class="chamfer-lead">${p.lead}</p>
        <p class="chamfer-body">${p.body}</p>
        <ul class="chamfer-deliverables">
          ${p.deliverables.map((d) => `<li>${d}</li>`).join('')}
        </ul>
      `;
      card.classList.remove('is-switching');
    };

    if (animate && !reducedMotion) {
      card.classList.add('is-switching');
      setTimeout(apply, 140);
    } else {
      apply();
    }

    tabsWrap.querySelectorAll('.approach-tab').forEach((btn, i) => {
      const selected = i === idx;
      btn.classList.toggle('is-active', selected);
      btn.setAttribute('aria-selected', String(selected));
      btn.setAttribute('tabindex', selected ? '0' : '-1');
    });
  }

  tabsWrap.innerHTML = APPROACH_PILLARS.map(
    (p, idx) => `
      <button
        type="button"
        role="tab"
        class="approach-tab ${idx === 0 ? 'is-active' : ''}"
        aria-selected="${idx === 0}"
        tabindex="${idx === 0 ? '0' : '-1'}"
        data-pillar-idx="${idx}"
      >
        <span class="approach-dot" aria-hidden="true"></span>
        <span class="approach-tab-code">${p.code}</span>
        <span class="approach-tab-label">${p.label}</span>
      </button>
    `
  ).join('');

  tabsWrap.querySelectorAll('.approach-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-pillar-idx'));
      if (idx !== activeIdx) {
        audio.pulseTick();
        renderPillar(idx, true);
      }
    });
    btn.addEventListener('keydown', (e) => {
      let next = -1;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (activeIdx + 1) % APPROACH_PILLARS.length;
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft')
        next = (activeIdx - 1 + APPROACH_PILLARS.length) % APPROACH_PILLARS.length;
      if (next >= 0) {
        e.preventDefault();
        renderPillar(next, true);
        tabsWrap.children[next]?.focus();
      }
    });
  });

  renderPillar(0, false);
}

/* --------------------------------------------------------------------------
   8. Stage 06 Scroll-Scrubbed Fiery Ember Burn Aperture
   -------------------------------------------------------------------------- */
function initConvictionBurn() {
  const section = document.getElementById('conviction');
  const band = document.getElementById('burn-band');
  if (!section || !band || reducedMotion) return;

  function update() {
    const rect = section.getBoundingClientRect();
    const vh = window.innerHeight;
    const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height * 0.45)));
    const scale = 0.86 + Math.sin(progress * Math.PI) * 0.16;
    band.style.setProperty('--burn-scale', scale.toFixed(4));
  }

  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* --------------------------------------------------------------------------
   9. Stage 07 4-Beat Flow Choreography + Real-Time 3D Wireframe/Particle Engine
   -------------------------------------------------------------------------- */
function initFlowStage() {
  const track = document.getElementById('flow-vortex-track');
  const canvas = document.getElementById('flow-vortex-canvas');
  const panel = document.getElementById('flow-panel');
  const selector = document.getElementById('flow-step-selector');
  if (!canvas || !panel || !selector) return;

  const engine = initFlowVortex(canvas);
  let activeIdx = 0;

  function renderStep(idx, animate = true) {
    const step = FLOW_STEPS[idx];
    if (!step) return;
    activeIdx = idx;
    engine.setPhase(step.camera);

    const apply = () => {
      const idxEl = document.getElementById('flow-step-index');
      const echoEl = document.getElementById('flow-step-echo');
      const titleEl = document.getElementById('flow-step-title');
      const descEl = document.getElementById('flow-step-desc');
      if (idxEl) idxEl.textContent = `${step.index} / ${step.total} — ${step.kicker}`;
      if (echoEl) echoEl.textContent = step.japaneseEcho;
      if (titleEl) titleEl.textContent = step.title;
      if (descEl) descEl.textContent = step.description;
      panel.classList.remove('is-switching');
    };

    if (animate && !reducedMotion) {
      panel.classList.add('is-switching');
      setTimeout(apply, 130);
    } else {
      apply();
    }

    selector.querySelectorAll('.flow-step-btn').forEach((btn, i) => {
      const active = i === idx;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  selector.innerHTML = FLOW_STEPS.map(
    (s, i) => `
      <button
        type="button"
        class="flow-step-btn ${i === 0 ? 'is-active' : ''}"
        aria-pressed="${i === 0}"
        data-flow-idx="${i}"
      >
        ${s.index} / ${s.total}
      </button>
    `
  ).join('');

  selector.querySelectorAll('.flow-step-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-flow-idx'));
      if (track && window.innerWidth >= 960) {
        const maxTravel = Math.max(1, track.offsetHeight - window.innerHeight);
        const trackTop = track.getBoundingClientRect().top + window.scrollY;
        const targetTop = trackTop + (idx / (FLOW_STEPS.length - 1)) * maxTravel;
        window.scrollTo({ top: targetTop, behavior: reducedMotion ? 'auto' : 'smooth' });
      }
      if (idx !== activeIdx) {
        audio.accentShift();
        renderStep(idx, true);
      }
    });
  });

  if (track) {
    window.addEventListener(
      'scroll',
      () => {
        if (window.innerWidth < 960) return;
        const rect = track.getBoundingClientRect();
        const maxTravel = Math.max(1, track.offsetHeight - window.innerHeight);
        if (rect.top > 0 || rect.bottom < window.innerHeight * 0.2) return;
        const p = Math.min(1, Math.max(0, -rect.top / maxTravel));
        const idx = Math.min(FLOW_STEPS.length - 1, Math.floor(p * FLOW_STEPS.length * 0.999));
        if (idx !== activeIdx) {
          renderStep(idx, true);
        }
      },
      { passive: true }
    );
  }

  renderStep(0, false);
}

/* --------------------------------------------------------------------------
   10. Scroll Reveals & Count-Up Engineering Benchmarks
   -------------------------------------------------------------------------- */
function initScrollReveals() {
  const nodes = document.querySelectorAll('[data-reveal], .hairline-draw, .metric-frame');
  if (reducedMotion || !('IntersectionObserver' in window)) {
    nodes.forEach((n) => n.classList.add('is-in'));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');

        const counter = entry.target.querySelector('[data-count-to]');
        if (counter && !counter.dataset.counted) {
          counter.dataset.counted = '1';
          animateCounter(counter);
        }
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.16, rootMargin: '0px 0px -5% 0px' }
  );

  nodes.forEach((n) => io.observe(n));
}

function animateCounter(el) {
  const target = parseFloat(el.getAttribute('data-count-to') || '0');
  const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
  const prefix = el.getAttribute('data-prefix') || '';
  const start = performance.now();
  const duration = 1100;

  function step(now) {
    const p = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - p, 3);
    const val = target * eased;
    el.textContent = `${prefix}${val.toFixed(decimals)}`;
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/* --------------------------------------------------------------------------
   11. Modals (Case Study Modal, Project Summons Console & Ink-Flood Menu)
   -------------------------------------------------------------------------- */
function initOverlays() {
  const menuBtn = document.getElementById('menu-toggle-btn');
  const menuOverlay = document.getElementById('menu-overlay');
  const specsToggle = document.getElementById('specs-toggle-btn');
  const specsDrawer = document.getElementById('specs-drawer');

  const caseModal = document.getElementById('case-modal');
  const caseBody = document.getElementById('case-modal-body');
  const caseClose = document.getElementById('case-modal-close');

  const briefModal = document.getElementById('brief-modal');
  const briefClose = document.getElementById('brief-modal-close');

  // Populate Craft Specs drawer inside Menu
  if (specsDrawer) {
    specsDrawer.innerHTML = CRAFT_SPECS.map(
      (s) => `
        <div>
          <p class="spec-item-label">${s.label}</p>
          <p class="spec-item-title">${s.title}</p>
          <p class="spec-item-detail">${s.detail}</p>
        </div>
      `
    ).join('');
  }

  function syncBodyLock() {
    const anyOpen =
      menuOverlay?.classList.contains('is-open') ||
      caseModal?.classList.contains('is-open') ||
      briefModal?.classList.contains('is-open');
    document.body.classList.toggle('modal-open', Boolean(anyOpen));
  }

  function setMenuOpen(open) {
    if (!menuOverlay || !menuBtn) return;
    menuOverlay.classList.toggle('is-open', open);
    menuOverlay.setAttribute('aria-hidden', String(!open));
    menuOverlay.inert = !open;
    menuBtn.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    audio.accentShift();
    syncBodyLock();
    if (open) {
      menuOverlay.querySelector('a')?.focus();
    } else {
      menuBtn.focus();
    }
  }

  menuBtn?.addEventListener('click', () => {
    const isOpen = menuOverlay?.classList.contains('is-open');
    setMenuOpen(!isOpen);
  });

  specsToggle?.addEventListener('click', () => {
    const open = specsDrawer?.classList.toggle('is-open');
    specsToggle.setAttribute('aria-expanded', String(Boolean(open)));
    audio.pulseTick();
  });

  menuOverlay?.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  // Case Study Modal
  function openCaseModal(id) {
    const item = CASE_STUDIES.find((c) => c.id === id);
    if (!item || !caseModal || !caseBody) return;

    caseBody.innerHTML = `
      <p class="work-cat" style="color: var(--crimson-bright); margin-bottom: 0.45rem;">
        VALUE ${item.index} / ${item.total} · ${item.category}
      </p>
      <h2 style="font-family: var(--font-serif); font-size: clamp(1.7rem, 3.2vw, 2.6rem); font-weight: 500; line-height: 1.25;">
        ${item.subtitle}
      </h2>
      <p style="font-family: var(--font-mono); font-size: 0.72rem; letter-spacing: 0.14em; color: var(--text-light-muted); margin-top: 0.5rem;">
        ${item.year} · ${item.role}
      </p>
      <img class="case-modal-hero" src="${item.image}" alt="${item.subtitle}" />
      <div class="case-modal-grid">
        ${item.sections
          .map(
            (s) => `
          <div class="case-modal-block">
            <h4>${s.heading}</h4>
            <p>${s.body}</p>
          </div>
        `
          )
          .join('')}
      </div>
      <div class="case-stack-tags">
        ${item.stack.map((t) => `<span>${t}</span>`).join('')}
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:1rem; align-items:center;">
        <button type="button" class="cta-roll is-crimson" id="case-summon-cta" data-label="COMMISSION SIMILAR BUILD" data-arrow>
          COMMISSION SIMILAR BUILD
        </button>
      </div>
    `;

    hydrateRollingButtons(caseBody);
    document.getElementById('case-summon-cta')?.addEventListener('click', () => {
      closeCaseModal();
      openBriefModal(item.scopePreset);
    });

    caseModal.classList.add('is-open');
    caseModal.setAttribute('aria-hidden', 'false');
    caseModal.inert = false;
    audio.accentShift();
    syncBodyLock();
    caseClose?.focus();
  }

  function closeCaseModal() {
    if (!caseModal) return;
    caseModal.classList.remove('is-open');
    caseModal.setAttribute('aria-hidden', 'true');
    caseModal.inert = true;
    syncBodyLock();
  }

  caseClose?.addEventListener('click', closeCaseModal);
  caseModal?.addEventListener('click', (e) => {
    if (e.target === caseModal) closeCaseModal();
  });

  // Project Summons / Contact Brief Console Modal
  const nameIn = document.getElementById('brief-name');
  const emailIn = document.getElementById('brief-email');
  const scopeIn = document.getElementById('brief-scope');
  const timelineIn = document.getElementById('brief-timeline');
  const goalsIn = document.getElementById('brief-goals');
  const previewEl = document.getElementById('brief-preview');
  const statusEl = document.getElementById('brief-status');
  const copyBtn = document.getElementById('brief-copy-btn');
  const dlBtn = document.getElementById('brief-download-btn');
  const formEl = document.getElementById('brief-form');

  function formatBrief() {
    return [
      'D4RKRYZ STUDIO — PROJECT SUMMONS',
      '========================================',
      `Name:     ${(nameIn?.value || '').trim() || '[Your name]'}`,
      `Email:    ${(emailIn?.value || '').trim() || '[Your email]'}`,
      `Scope:    ${scopeIn?.value || 'Flagship Experience'}`,
      `Timeline: ${timelineIn?.value || 'Flexible / Next 4–8 weeks'}`,
      '----------------------------------------',
      'Project Vision & Goals:',
      (goalsIn?.value || '').trim() || '[Tell us what your brand should command on the web...]',
      '========================================',
      'Client-side only · Zero cookies · Zero server storage'
    ].join('\n');
  }

  function updateBriefPreview() {
    if (previewEl) previewEl.textContent = formatBrief();
  }

  [nameIn, emailIn, scopeIn, timelineIn, goalsIn].forEach((field) => {
    field?.addEventListener('input', updateBriefPreview);
    field?.addEventListener('change', updateBriefPreview);
  });

  function openBriefModal(presetScope) {
    if (!briefModal) return;
    if (menuOverlay?.classList.contains('is-open')) setMenuOpen(false);
    if (presetScope && scopeIn) {
      scopeIn.value = presetScope;
    }
    updateBriefPreview();
    if (statusEl) statusEl.textContent = '';
    briefModal.classList.add('is-open');
    briefModal.setAttribute('aria-hidden', 'false');
    briefModal.inert = false;
    audio.accentShift();
    syncBodyLock();
    nameIn?.focus();
  }

  function closeBriefModal() {
    if (!briefModal) return;
    briefModal.classList.remove('is-open');
    briefModal.setAttribute('aria-hidden', 'true');
    briefModal.inert = true;
    syncBodyLock();
  }

  briefClose?.addEventListener('click', closeBriefModal);
  briefModal?.addEventListener('click', (e) => {
    if (e.target === briefModal) closeBriefModal();
  });

  document.querySelectorAll('[data-open-brief]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      openBriefModal(trigger.getAttribute('data-open-brief') || undefined);
    });
  });

  copyBtn?.addEventListener('click', async () => {
    const text = formatBrief();
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      if (statusEl) statusEl.textContent = 'BRIEF COPIED TO CLIPBOARD — READY TO SEND.';
      audio.pulseTick();
    } catch {
      if (statusEl) statusEl.textContent = 'USE DOWNLOAD BRIEF OR SELECT PREVIEW TEXT.';
    }
  });

  function downloadBrief() {
    const blob = new Blob([formatBrief()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'd4rkryz-project-brief.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    if (statusEl) statusEl.textContent = 'DOWNLOADED D4RKRYZ-PROJECT-BRIEF.TXT LOCALLY.';
    audio.pulseTick();
  }

  dlBtn?.addEventListener('click', downloadBrief);

  formEl?.addEventListener('submit', (e) => {
    e.preventDefault();
    const body = formatBrief();
    const mailto = `mailto:studio@d4rkryz.com?subject=${encodeURIComponent(
      'D4RKRYZ Project Summons'
    )}&body=${encodeURIComponent(body)}`;
    if (mailto.length > 1900) {
      downloadBrief();
      if (statusEl) statusEl.textContent = 'BRIEF SAVED AS .TXT (TOO LONG FOR MAILTO LINK).';
      return;
    }
    if (statusEl) statusEl.textContent = 'OPENING YOUR DEFAULT EMAIL DRAFT...';
    audio.accentShift();
    window.location.href = mailto;
  });

  // Global Escape & Dialog Tab Focus Trap
  window.addEventListener('keydown', (e) => {
    const activeDialog = briefModal?.classList.contains('is-open')
      ? briefModal
      : caseModal?.classList.contains('is-open')
        ? caseModal
        : menuOverlay?.classList.contains('is-open')
          ? menuOverlay
          : null;

    if (!activeDialog) return;

    if (e.key === 'Escape') {
      if (activeDialog === briefModal) closeBriefModal();
      else if (activeDialog === caseModal) closeCaseModal();
      else if (activeDialog === menuOverlay) setMenuOpen(false);
      return;
    }

    if (e.key === 'Tab') {
      const focusables = Array.from(
        activeDialog.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null);

      if (activeDialog === menuOverlay && menuBtn) {
        focusables.unshift(menuBtn);
      }
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const current = document.activeElement;

      if (!current || !focusables.includes(current)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      } else if (e.shiftKey && current === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && current === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  return { openCaseModal, openBriefModal };
}

/* --------------------------------------------------------------------------
   12. Custom Editorial Crosshair Cursor (Desktop Fine Pointer Only)
   -------------------------------------------------------------------------- */
function initCustomCursor() {
  const el = document.getElementById('studio-cursor');
  const ring = el?.querySelector('.studio-cursor-ring');
  const dot = el?.querySelector('.studio-cursor-dot');
  if (!el || !ring || !dot || reducedMotion || !window.matchMedia('(pointer: fine)').matches) return;

  let tx = window.innerWidth * 0.5;
  let ty = window.innerHeight * 0.5;
  let rx = tx;
  let ry = ty;
  let visible = false;
  let rafId = 0;

  function tick() {
    rx += (tx - rx) * 0.18;
    ry += (ty - ry) * 0.18;
    ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
    dot.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;

    if (visible && (Math.abs(tx - rx) > 0.2 || Math.abs(ty - ry) > 0.2)) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = 0;
    }
  }

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      const target = e.target;
      const overText = target instanceof Element && Boolean(target.closest('input, textarea, select'));
      const overInteractive =
        !overText &&
        target instanceof Element &&
        Boolean(target.closest('a, button, [role="tab"], .work-stack'));

      if (!visible) {
        visible = true;
        rx = e.clientX;
        ry = e.clientY;
        document.documentElement.classList.add('has-custom-cursor');
      }
      tx = e.clientX;
      ty = e.clientY;
      el.classList.toggle('is-visible', !overText);
      el.classList.toggle('is-hover', overInteractive);
      if (!rafId) rafId = requestAnimationFrame(tick);
    },
    { passive: true }
  );

  window.addEventListener('pointerdown', () => el.classList.add('is-down'), { passive: true });
  window.addEventListener('pointerup', () => el.classList.remove('is-down'), { passive: true });
  document.documentElement.addEventListener('pointerleave', () => {
    visible = false;
    el.classList.remove('is-visible');
    document.documentElement.classList.remove('has-custom-cursor');
  });
}

/* --------------------------------------------------------------------------
   13. Sound Button Wiring & Boot Sequence
   -------------------------------------------------------------------------- */
function initSoundToggle() {
  const btns = document.querySelectorAll('[data-sound-toggle]');
  btns.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const enabled = await audio.toggle();
      btns.forEach((b) => {
        b.classList.toggle('is-on', enabled);
        b.setAttribute('aria-pressed', String(enabled));
        const label = b.querySelector('[data-sound-label]');
        if (label) label.textContent = enabled ? 'SOUND ON' : 'SOUND OFF';
      });
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const { openCaseModal } = initOverlays();
  initWorksGallery(openCaseModal);
  hydrateRollingButtons();
  initStudioClocks();
  initPolarityObserver();
  initManifestoStage();
  initApproachStage();
  initConvictionBurn();
  initFlowStage();
  initScrollReveals();
  initCustomCursor();
  initSoundToggle();
  initHeroShader(document.getElementById('hero-webgl'));
  initFooterSmoke(document.getElementById('footer-canvas'));
  runPreloader();
});
