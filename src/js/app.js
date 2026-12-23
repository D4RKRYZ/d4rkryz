/**
 * D4RKRYZ v8 — Main Orchestrator
 * Seamless Page Blending · Live Website Blueprint Stage · Pinned Horizontal Emakimono
 * WebGL Samurai Tear-Burn · 3D Tsuba Process Vortex · Zero Unnecessary Gimmicks
 */

import {
  BUILD_LAYERS,
  WEBSITE_WORKS,
  BUILD_STEPS,
  WEBSITE_PACKAGES
} from './studio-data.js?v=8.0';
import { initBlendSeams, initScrollChoreography } from './blend-engine.js?v=8.0';
import { initHeroShader } from './webgl-hero.js?v=8.0';
import { initEmberBurn } from './ember-burn.js?v=8.0';
import { initFlowVortex, initFooterSmoke } from './flow-vortex.js?v=8.0';
import { initApproachPetals } from './motion-frames.js?v=8.0';
import { initSmoothScroll } from './smooth-scroll.js?v=8.0';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const state = {
  blueprintIdx: 0,
  blueprintInteracted: false,
  workIdx: 0,
  processIdx: 0,
  currency: 'USD',
  selectedPkg: 'FULL WEBSITE · $4,400',
  activeWork: WEBSITE_WORKS[0]
};

let toastTimer = 0;
function showToast(msg) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('is-shown');
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el.classList.remove('is-shown'), 2400);
}

/* ==========================================================================
   1. Fast Katana Brush-Stroke Preloader
   ========================================================================== */
function initPreloader() {
  const preloader = $('#preloader');
  const finish = () => {
    document.documentElement.classList.remove('is-loading');
    preloader?.classList.add('is-done');
  };
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.setTimeout(finish, reduced ? 40 : 620);
}

/* ==========================================================================
   2. Adaptive HUD, Chapter Scrubber Rail & Full-Screen Ink-Flood Menu
   ========================================================================== */
function initNavigation() {
  const hud = $('#studio-hud');
  const rail = $('#chapter-rail');
  const menuTrigger = $('#menu-trigger');
  const menuLabel = $('#menu-trigger-label');
  const menuOverlay = $('#menu-overlay');
  const navLinks = $$('.hud-nav a');
  const railDots = $$('.rail-dot');
  const sections = $$('section[data-polarity], footer[data-polarity]');

  function setMenuOpen(open) {
    document.body.classList.toggle('menu-is-open', open);
    menuOverlay?.classList.toggle('is-open', open);
    menuOverlay?.setAttribute('aria-hidden', String(!open));
    menuTrigger?.setAttribute('aria-expanded', String(open));
    menuTrigger?.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    if (menuLabel) menuLabel.textContent = open ? 'CLOSE' : 'MENU';
  }

  menuTrigger?.addEventListener('click', () => {
    setMenuOpen(!document.body.classList.contains('menu-is-open'));
  });

  $$('.menu-link').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.body.classList.contains('menu-is-open')) {
      setMenuOpen(false);
    }
  });

  function syncPolarity() {
    const scrollY = window.scrollY;
    hud?.classList.toggle('is-scrolled', scrollY > 40);

    const probeY = 64;
    let activeSection = sections[0];
    for (const sec of sections) {
      const r = sec.getBoundingClientRect();
      if (r.top <= probeY && r.bottom > probeY) {
        activeSection = sec;
        break;
      }
    }

    const polarity = activeSection?.getAttribute('data-polarity') || 'dark';
    hud?.setAttribute('data-polarity', polarity);
    rail?.setAttribute('data-polarity', polarity);

    const id = activeSection?.id || 'hero';
    navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${id}`));
    railDots.forEach((d) => d.classList.toggle('is-active', d.getAttribute('data-chapter') === id));
  }

  window.addEventListener('scroll', syncPolarity, { passive: true });
  window.addEventListener('resize', syncPolarity, { passive: true });
  syncPolarity();

  return { closeMenu: () => setMenuOpen(false) };
}

/* ==========================================================================
   3. Interactive 3-Stage Website Blueprint Builder (#craft)
   ========================================================================== */
function initBlueprintBuilder() {
  const tabsWrap = $('#blueprint-tabs');
  const stage = $('#blueprint-stage');
  const scan = $('#blueprint-scan');
  const badge = $('#blueprint-badge');
  const headline = $('#blueprint-headline');
  const summary = $('#blueprint-summary');
  const metricsWrap = $('#blueprint-metrics');
  if (!tabsWrap || !stage) return;

  tabsWrap.innerHTML = BUILD_LAYERS.map(
    (layer, i) => `
      <button type="button" class="bp-tab${i === 0 ? ' is-active' : ''}" role="tab" aria-selected="${i === 0}" data-bp-idx="${i}">
        <span class="bp-tab-left">
          <span class="bp-tab-code">${layer.code}</span>
          <span class="bp-tab-label">${layer.label}</span>
        </span>
        <span class="bp-tab-jp">${layer.jp}</span>
      </button>
    `
  ).join('');

  const modeBadges = {
    wireframe: '01 · WIREFRAME',
    styled: '02 · STYLED UI',
    live: '03 · EDGE LIVE · 120 FPS'
  };

  function applyLayer(idx, triggerScan = true) {
    state.blueprintIdx = idx;
    const layer = BUILD_LAYERS[idx];
    if (!layer) return;

    $$('.bp-tab', tabsWrap).forEach((btn, i) => {
      const on = i === idx;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-selected', String(on));
    });

    if (triggerScan && scan) {
      scan.classList.remove('is-scanning');
      void scan.offsetWidth;
      scan.classList.add('is-scanning');
    }

    stage.setAttribute('data-mode', layer.previewMode);
    if (badge) badge.textContent = modeBadges[layer.previewMode] || layer.label;
    if (headline) headline.textContent = layer.headline;
    if (summary) summary.textContent = layer.summary;
    if (metricsWrap) {
      metricsWrap.innerHTML = layer.metrics
        .map(
          (m) => `
          <div class="bp-metric-box">
            <span class="bp-metric-k">${m.k}</span>
            <span class="bp-metric-v">${m.v}</span>
          </div>`
        )
        .join('');
    }
  }

  tabsWrap.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-bp-idx]');
    if (!btn) return;
    state.blueprintInteracted = true;
    applyLayer(Number(btn.getAttribute('data-bp-idx')), true);
  });

  stage.addEventListener('click', () => {
    state.blueprintInteracted = true;
    applyLayer((state.blueprintIdx + 1) % BUILD_LAYERS.length, true);
  });

  // Subtle 3D cursor tilt on desktop
  stage.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || window.innerWidth < 960) return;
    const r = stage.getBoundingClientRect();
    const nx = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
    const ny = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
    stage.style.transform = `rotateX(${(-ny * 7).toFixed(2)}deg) rotateY(${(nx * 9).toFixed(2)}deg)`;
  });

  stage.addEventListener('pointerleave', () => {
    stage.style.transform = '';
  });

  applyLayer(0, false);

  // Gentle auto-progression while visible until user interacts
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let visible = false;
  const io = new IntersectionObserver((entries) => {
    visible = entries[0]?.isIntersecting ?? false;
  }, { threshold: 0.25 });
  io.observe(stage);

  if (!reduced) {
    window.setInterval(() => {
      if (visible && !state.blueprintInteracted && !document.hidden) {
        applyLayer((state.blueprintIdx + 1) % BUILD_LAYERS.length, true);
      }
    }, 3600);
  }
}

/* ==========================================================================
   4. Fluid Pinned Horizontal Emakimono Website Gallery (#works)
   ========================================================================== */
function initWorksGallery(openCaseModal) {
  const rail = $('#works-rail');
  const axis = $('#emakimono-axis');
  const viewport = $('.works-viewport');
  const counter = $('#works-counter');
  const progressFill = $('#works-progress-fill');
  const pillsWrap = $('#works-pills');
  const prevBtn = $('#works-prev');
  const nextBtn = $('#works-next');
  if (!rail || !axis) return;

  axis.innerHTML = WEBSITE_WORKS.map(
    (w, i) => `
      <button type="button" class="work-card" data-work-idx="${i}" data-cursor="VIEW SITE">
        <div class="work-stack">
          <div class="work-back work-back-a" aria-hidden="true">
            <img src="${w.backA}" alt="" loading="lazy" />
          </div>
          <div class="work-back work-back-b" aria-hidden="true">
            <img src="${w.backB}" alt="" loading="lazy" />
          </div>
          <div class="work-frame">
            <div class="work-browser-bar">
              <span class="work-url">${w.url}</span>
              <span class="work-metric">${w.uiMetric}</span>
            </div>
            <div class="work-media">
              <img src="${w.image}" alt="${w.title} website preview" class="${w.harmonize ? 'is-harmonized' : ''}" loading="lazy" />
            </div>
          </div>
        </div>
        <div class="work-meta">
          <div>
            <span class="work-type">${w.index} · ${w.type}</span>
            <h3 class="work-title">${w.title}</h3>
            <p class="work-tagline">${w.tagline}</p>
          </div>
          <span class="work-open-label">INSPECT →</span>
        </div>
      </button>
    `
  ).join('');

  if (pillsWrap) {
    pillsWrap.innerHTML = WEBSITE_WORKS.map(
      (w, i) => `
        <button type="button" class="works-pill${i === 0 ? ' is-active' : ''}" data-jump-work="${i}">
          ${w.index} ${w.title.split(' ')[0]}
        </button>
      `
    ).join('');
  }

  axis.addEventListener('click', (e) => {
    const card = e.target.closest('[data-work-idx]');
    if (!card) return;
    const idx = Number(card.getAttribute('data-work-idx'));
    openCaseModal(WEBSITE_WORKS[idx]);
  });

  function updateIndicators(progress) {
    const clamped = Math.min(1, Math.max(0, progress));
    const idx = Math.min(WEBSITE_WORKS.length - 1, Math.round(clamped * (WEBSITE_WORKS.length - 1)));
    state.workIdx = idx;
    if (counter) counter.textContent = `${WEBSITE_WORKS[idx].index} / ${WEBSITE_WORKS[idx].total}`;
    if (progressFill) progressFill.style.width = `${(25 + clamped * 75).toFixed(1)}%`;
    $$('.works-pill', pillsWrap).forEach((p, i) => p.classList.toggle('is-active', i === idx));
  }

  function jumpToWork(idx) {
    const clampedIdx = Math.max(0, Math.min(WEBSITE_WORKS.length - 1, idx));
    const frac = clampedIdx / Math.max(1, WEBSITE_WORKS.length - 1);

    if (window.innerWidth < 960 && viewport) {
      const card = $$('.work-card', axis)[clampedIdx];
      card?.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
      updateIndicators(frac);
      return;
    }

    const railTop = rail.getBoundingClientRect().top + window.scrollY;
    const maxScroll = Math.max(1, rail.offsetHeight - window.innerHeight);
    window.scrollTo({ top: railTop + maxScroll * frac, behavior: 'smooth' });
  }

  prevBtn?.addEventListener('click', () => jumpToWork(state.workIdx - 1));
  nextBtn?.addEventListener('click', () => jumpToWork(state.workIdx + 1));
  pillsWrap?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-jump-work]');
    if (btn) jumpToWork(Number(btn.getAttribute('data-jump-work')));
  });

  let smoothX = 0;
  let lastX = 0;
  let rafId = 0;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function renderHorizontal() {
    rafId = 0;
    if (window.innerWidth < 960) {
      axis.style.transform = '';
      return;
    }

    const r = rail.getBoundingClientRect();
    const maxScroll = Math.max(1, rail.offsetHeight - window.innerHeight);
    const p = Math.min(1, Math.max(0, -r.top / maxScroll));
    const maxShift = Math.max(0, axis.scrollWidth - window.innerWidth + 120);
    const targetX = -p * maxShift;

    smoothX += (targetX - smoothX) * (reduced ? 1 : 0.16);
    const vel = Math.max(-2.6, Math.min(2.6, (smoothX - lastX) * 0.045));
    lastX = smoothX;

    axis.style.transform = `translate3d(${smoothX.toFixed(1)}px, 0, 0) skewX(${(reduced ? 0 : vel).toFixed(2)}deg)`;
    updateIndicators(p);

    if (Math.abs(targetX - smoothX) > 0.6) {
      rafId = requestAnimationFrame(renderHorizontal);
    }
  }

  const scheduleHorizontal = () => {
    if (!rafId && window.innerWidth >= 960) rafId = requestAnimationFrame(renderHorizontal);
  };

  window.addEventListener('scroll', scheduleHorizontal, { passive: true });
  window.addEventListener('resize', scheduleHorizontal, { passive: true });

  viewport?.addEventListener('scroll', () => {
    if (window.innerWidth >= 960) return;
    const max = Math.max(1, viewport.scrollWidth - viewport.clientWidth);
    updateIndicators(viewport.scrollLeft / max);
  }, { passive: true });

  renderHorizontal();
}

/* ==========================================================================
   5. Animated Engineering Benchmarks (#katana)
   ========================================================================== */
function initBenchmarkCounters() {
  const nodes = $$('[data-counter]');
  if (!nodes.length) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target;
        io.unobserve(el);
        const end = parseFloat(el.getAttribute('data-counter') || '0');
        const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
        const prefix = el.getAttribute('data-prefix') || '';
        const suffix = el.getAttribute('data-suffix') || '';
        if (reduced) {
          el.textContent = `${prefix}${end.toFixed(decimals)}${suffix}`;
          continue;
        }
        const t0 = performance.now();
        const dur = 820;
        const step = (now) => {
          const p = Math.min(1, (now - t0) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = `${prefix}${(end * eased).toFixed(decimals)}${suffix}`;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
    },
    { threshold: 0.3 }
  );

  nodes.forEach((n) => io.observe(n));
}

/* ==========================================================================
   6. Sticky 3D Tsuba & Swirling Sumi-Cyan Process Vortex (#process)
   ========================================================================== */
function initProcessStage(vortexCtrl) {
  const rail = $('#process-rail');
  const navWrap = $('#process-nav');
  const card = $('#process-card');
  const numEl = $('#process-step-num');
  const jpEl = $('#process-step-jp');
  const titleEl = $('#process-step-title');
  const descEl = $('#process-step-desc');
  const barFill = $('#process-progress-fill');
  if (!rail || !navWrap) return;

  navWrap.innerHTML = BUILD_STEPS.map(
    (s, i) => `
      <button type="button" class="process-pill${i === 0 ? ' is-active' : ''}" role="tab" aria-selected="${i === 0}" data-step-idx="${i}">
        <span class="process-pill-code">${s.index}</span>
        <span class="process-pill-title">${s.title}</span>
        <span class="process-pill-jp">${s.jp}</span>
      </button>
    `
  ).join('');

  function setStep(idx, animate = true) {
    if (idx === state.processIdx && animate) return;
    state.processIdx = idx;
    const step = BUILD_STEPS[idx];
    if (!step) return;

    $$('.process-pill', navWrap).forEach((btn, i) => {
      const on = i === idx;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-selected', String(on));
    });

    if (animate && card) {
      card.classList.add('is-switching');
      window.setTimeout(() => card.classList.remove('is-switching'), 160);
    }

    if (numEl) numEl.textContent = `${step.index} / ${step.total}`;
    if (jpEl) jpEl.textContent = step.jp;
    if (titleEl) titleEl.textContent = step.title;
    if (descEl) descEl.textContent = step.desc;
    if (barFill) barFill.style.width = `${((idx + 1) / BUILD_STEPS.length) * 100}%`;
    vortexCtrl?.setPhase(step.camera);
  }

  navWrap.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-step-idx]');
    if (!btn) return;
    const idx = Number(btn.getAttribute('data-step-idx'));
    if (window.innerWidth >= 960) {
      const railTop = rail.getBoundingClientRect().top + window.scrollY;
      const maxScroll = Math.max(1, rail.offsetHeight - window.innerHeight);
      const frac = idx / Math.max(1, BUILD_STEPS.length - 1);
      window.scrollTo({ top: railTop + maxScroll * frac, behavior: 'smooth' });
    }
    setStep(idx, true);
  });

  function syncProcessScroll() {
    if (window.innerWidth < 960) return;
    const r = rail.getBoundingClientRect();
    const maxScroll = Math.max(1, rail.offsetHeight - window.innerHeight);
    if (r.top > window.innerHeight || r.bottom < 0) return;
    const p = Math.min(1, Math.max(0, -r.top / maxScroll));
    const idx = Math.min(BUILD_STEPS.length - 1, Math.floor(p * BUILD_STEPS.length * 0.999));
    setStep(idx, true);
  }

  window.addEventListener('scroll', syncProcessScroll, { passive: true });
  setStep(0, false);
}

/* ==========================================================================
   7. Website Packages & Currency Switcher (#packages)
   ========================================================================== */
function initPackages(openInquiry) {
  const grid = $('#packages-grid');
  const currencyBtns = $$('[data-currency]');
  if (!grid) return;

  function renderPackages() {
    grid.innerHTML = WEBSITE_PACKAGES.map(
      (p) => `
        <article class="pkg-card${p.featured ? ' is-featured' : ''}">
          <div class="pkg-top">
            <span class="pkg-code">${p.code}</span>
            <span class="pkg-tag">${p.tag}</span>
          </div>
          <h3 class="pkg-name">${p.name}</h3>
          <div class="pkg-price-row">
            <span class="pkg-price">${p.prices[state.currency]}</span>
            <span class="pkg-timeline">${p.timeline}</span>
          </div>
          <ul class="pkg-list">
            ${p.deliverables.map((d) => `<li>${d}</li>`).join('')}
          </ul>
          <button type="button" class="btn-primary pkg-cta" data-start-pkg="${p.preset}">
            <span>START THIS BUILD</span>
            <span aria-hidden="true">→</span>
          </button>
        </article>
      `
    ).join('');

    $$('.pkg-card', grid).forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(0)}px`);
        card.style.setProperty('--my', `${(e.clientY - r.top).toFixed(0)}px`);
      });
    });
  }

  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-start-pkg]');
    if (!btn) return;
    openInquiry(btn.getAttribute('data-start-pkg'));
  });

  currencyBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.currency = btn.getAttribute('data-currency') || 'USD';
      currencyBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      renderPackages();
    });
  });

  renderPackages();
}

/* ==========================================================================
   8. Modals: Website Inspector (#case-modal) & Start Your Website (#inquiry-modal)
   ========================================================================== */
function initModals(navApi) {
  const caseModal = $('#case-modal');
  const inquiryModal = $('#inquiry-modal');
  const compareRange = $('#compare-range');
  const compareBefore = $('#compare-before-layer');
  const compareHandle = $('#compare-handle');
  const pkgPills = $$('#inquiry-packages .pkg-pill');
  const inquiryForm = $('#inquiry-form');
  const inqStatus = $('#inq-status');

  function syncModalBodyLock() {
    const anyOpen = caseModal?.classList.contains('is-open') || inquiryModal?.classList.contains('is-open');
    document.body.classList.toggle('modal-open', Boolean(anyOpen));
  }

  function closeAllModals() {
    [caseModal, inquiryModal].forEach((m) => {
      m?.classList.remove('is-open');
      m?.setAttribute('aria-hidden', 'true');
    });
    syncModalBodyLock();
  }

  function setComparePercent(val) {
    const v = Math.min(95, Math.max(5, Number(val)));
    if (compareBefore) compareBefore.style.clipPath = `inset(0 ${(100 - v).toFixed(1)}% 0 0)`;
    if (compareHandle) compareHandle.style.left = `${v.toFixed(1)}%`;
  }

  compareRange?.addEventListener('input', (e) => setComparePercent(e.target.value));
  setComparePercent(46);

  function setCaseTab(tabName) {
    $$('[data-case-tab]').forEach((t) => t.classList.toggle('is-active', t.getAttribute('data-case-tab') === tabName));
    $$('.case-view', caseModal).forEach((v) => v.classList.toggle('is-active', v.id === `case-view-${tabName}`));
  }

  $$('[data-case-tab]').forEach((btn) => {
    btn.addEventListener('click', () => setCaseTab(btn.getAttribute('data-case-tab')));
  });

  function openCaseModal(work) {
    if (!caseModal || !work) return;
    navApi.closeMenu();
    state.activeWork = work;

    $('#case-modal-type').textContent = work.type;
    $('#case-modal-title').textContent = work.title;
    $('#case-url-desktop').textContent = work.url;
    $('#case-metric-desktop').textContent = work.uiMetric;
    $('#case-badge-desktop').textContent = work.uiBadge;
    $('#case-headline-desktop').textContent = work.uiHeadline;
    $('#case-badge-mobile').textContent = work.uiBadge;
    $('#case-headline-mobile').textContent = work.uiHeadline;
    $('#case-metric-mobile').textContent = work.uiMetric;
    $('#case-tagline').textContent = work.tagline;

    ['#case-img-desktop', '#case-img-mobile', '#case-img-after'].forEach((id) => {
      const img = $(id);
      if (!img) return;
      img.src = work.image;
      img.alt = `${work.title} preview`;
      img.classList.toggle('is-harmonized', Boolean(work.harmonize));
    });

    $('#case-stack').innerHTML = work.stack.map((s) => `<span>${s}</span>`).join('');
    $('#case-breakdown').innerHTML = work.breakdown
      .map((b) => `<div class="case-row"><strong>${b.label}</strong><p>${b.text}</p></div>`)
      .join('');

    setCaseTab('desktop');
    setComparePercent(46);
    if (compareRange) compareRange.value = '46';

    caseModal.classList.add('is-open');
    caseModal.setAttribute('aria-hidden', 'false');
    syncModalBodyLock();
  }

  function selectInquiryPkg(preset) {
    if (!preset) return;
    state.selectedPkg = preset;
    pkgPills.forEach((p) => p.classList.toggle('is-active', p.getAttribute('data-pkg') === preset));
  }

  function openInquiry(preset) {
    if (!inquiryModal) return;
    navApi.closeMenu();
    closeAllModals();
    if (preset) selectInquiryPkg(preset);
    if (inqStatus) inqStatus.textContent = '';
    inquiryModal.classList.add('is-open');
    inquiryModal.setAttribute('aria-hidden', 'false');
    syncModalBodyLock();
    window.setTimeout(() => $('#inq-name')?.focus(), 80);
  }

  $('#case-start-btn')?.addEventListener('click', () => {
    openInquiry(state.activeWork?.packagePreset || state.selectedPkg);
  });

  pkgPills.forEach((pill) => {
    pill.addEventListener('click', () => selectInquiryPkg(pill.getAttribute('data-pkg')));
  });

  $$('[data-open-inquiry]').forEach((btn) => {
    btn.addEventListener('click', () => openInquiry());
  });

  $$('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeAllModals);
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });

  function buildBriefText() {
    const name = ($('#inq-name')?.value || '').trim() || 'Client';
    const email = ($('#inq-email')?.value || '').trim() || '(not provided)';
    const goal = ($('#inq-goal')?.value || '').trim() || 'Custom website build';
    return `D4RKRYZ WEBSITE INQUIRY\nPackage: ${state.selectedPkg}\nName: ${name}\nEmail: ${email}\nGoal: ${goal}`;
  }

  $('#inq-copy')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(buildBriefText());
      if (inqStatus) inqStatus.textContent = 'Brief copied to clipboard.';
      showToast('BRIEF COPIED');
    } catch {
      if (inqStatus) inqStatus.textContent = 'Ready to send via email below.';
    }
  });

  inquiryForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`D4RKRYZ Website Inquiry — ${state.selectedPkg}`);
    const body = encodeURIComponent(buildBriefText());
    window.location.href = `mailto:hello@d4rkryz.studio?subject=${subject}&body=${body}`;
    if (inqStatus) inqStatus.textContent = 'Opening your email draft...';
    showToast('OPENING EMAIL DRAFT');
  });

  $('#copy-email-btn')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('hello@d4rkryz.studio');
      showToast('EMAIL COPIED · hello@d4rkryz.studio');
    } catch {
      window.location.href = 'mailto:hello@d4rkryz.studio';
    }
  });

  return { openCaseModal, openInquiry };
}

/* ==========================================================================
   9. Eager Reveals, Magnetic Buttons & Desktop Crosshair Cursor
   ========================================================================== */
function initRevealsAndPointer() {
  const reveals = $$('.reveal');
  const markVisible = () => {
    const vh = window.innerHeight || 900;
    for (const el of reveals) {
      if (el.classList.contains('is-in')) continue;
      if (el.getBoundingClientRect().top < vh + 110) el.classList.add('is-in');
    }
  };

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      }
    },
    { threshold: 0.02, rootMargin: '0px 0px 140px 0px' }
  );
  reveals.forEach((el) => io.observe(el));
  window.addEventListener('scroll', markVisible, { passive: true });
  markVisible();

  // Desktop magnetic buttons
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!finePointer || reduced) return;

  $$('.magnetic').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.16;
      btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });
    btn.addEventListener('pointerleave', () => {
      btn.style.transform = '';
    });
  });

  // Desktop crosshair cursor
  const cursor = $('#studio-cursor');
  const label = $('#cursor-label');
  if (!cursor) return;

  let tx = -100;
  let ty = -100;
  let cx = -100;
  let cy = -100;
  let started = false;

  const tick = () => {
    cx += (tx - cx) * 0.22;
    cy += (ty - cy) * 0.22;
    cursor.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
    requestAnimationFrame(tick);
  };

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    tx = e.clientX;
    ty = e.clientY;
    if (!started) {
      started = true;
      cx = tx;
      cy = ty;
      cursor.classList.add('is-visible');
      requestAnimationFrame(tick);
    }
    const target = e.target.closest('[data-cursor]');
    const tag = target?.getAttribute('data-cursor') || '';
    cursor.classList.toggle('has-label', Boolean(tag));
    if (label) label.textContent = tag;
  }, { passive: true });

  document.addEventListener('pointerleave', () => cursor.classList.remove('is-visible'));
  document.addEventListener('pointerenter', () => {
    if (started) cursor.classList.add('is-visible');
  });
}

/* ==========================================================================
   BOOT
   ========================================================================== */
function boot() {
  initPreloader();
  initSmoothScroll();

  const navApi = initNavigation();
  const modals = initModals(navApi);

  initHeroShader($('#hero-webgl'));
  initApproachPetals($('#craft-petals-canvas'));
  initEmberBurn($('#ember-webgl'), $('#katana'));
  const vortexCtrl = initFlowVortex($('#flow-vortex-canvas'));
  initFooterSmoke($('#footer-canvas'));

  initBlendSeams();
  initScrollChoreography();
  initBlueprintBuilder();
  initWorksGallery(modals.openCaseModal);
  initBenchmarkCounters();
  initProcessStage(vortexCtrl);
  initPackages(modals.openInquiry);
  initRevealsAndPointer();
}

boot();
