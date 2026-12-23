/**
 * D4RKRYZ v5 — Japanese Cybertech Application Controller
 * Coordinates Katana Preloader, Cyber WebGL Hero, Arctic Blueprint Lab,
 * Interactive Multi-Viewport Armory, Samurai Sword Blade Sweep,
 * Scroll-Scrubbed 3D Cyber-Tsuba Forge, Scopes, Audio, and Terminal Modals.
 */

import {
  ARMORY_WORKS,
  BLUEPRINT_MODES,
  BLADE_PILLARS,
  FORGE_PHASES,
  CYBER_SCOPES
} from './studio-data.js?v=5.2';
import {
  initCyberHeroWebGL,
  initKatanaBladeCanvas,
  initCyberTsubaForge
} from './cyber-shaders.js?v=5.2';
import { initSmoothScroll } from './smooth-scroll.js?v=5.2';
import { StudioAudio } from './audio-synth.js?v=5.2';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;

const audio = new StudioAudio();
const state = {
  blueprintIdx: 0,
  armoryIdx: 0,
  armoryView: 'desktop',
  forgePhase: 0,
  currency: 'USD',
  briefScope: 'KATANA · Full Flagship',
  activeModal: null,
  lastFocused: null
};

/* ==========================================================================
   1. Katana Diagonal Slash Preloader
   ========================================================================== */
function initPreloader() {
  const el = document.getElementById('preloader');
  if (!el) return;
  if (reducedMotion) {
    el.remove();
    return;
  }
  requestAnimationFrame(() => {
    setTimeout(() => el.classList.add('is-slashing'), 140);
    setTimeout(() => el.classList.add('is-done'), 560);
    setTimeout(() => el.remove(), 1320);
  });
}

/* ==========================================================================
   2. Polarity-Aware Cyber Crosshair Cursor
   ========================================================================== */
function initCyberCursor() {
  if (!finePointer || reducedMotion) return;
  const root = document.getElementById('cyber-cursor');
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!root || !dot || !ring) return;

  let tx = -100, ty = -100;
  let rx = -100, ry = -100;
  let rafId = 0;

  function loop() {
    rx += (tx - rx) * 0.22;
    ry += (ty - ry) * 0.22;
    dot.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotate(45deg)`;
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) rotate(45deg)`;
    if (Math.abs(tx - rx) > 0.2 || Math.abs(ty - ry) > 0.2) {
      rafId = requestAnimationFrame(loop);
    } else {
      rafId = 0;
    }
  }

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse' || window.innerWidth < 960) {
        root.classList.remove('is-visible');
        return;
      }
      tx = e.clientX;
      ty = e.clientY;
      root.classList.add('is-visible');
      const interactive = e.target instanceof Element && e.target.closest('a, button, input, textarea, [role="tab"]');
      root.classList.toggle('is-hover', Boolean(interactive));
      const lightStage = e.target instanceof Element && e.target.closest('[data-polarity="light"]');
      root.classList.toggle('is-light', Boolean(lightStage));
      if (!rafId) rafId = requestAnimationFrame(loop);
    },
    { passive: true }
  );

  window.addEventListener('touchstart', () => root.classList.remove('is-visible'), { passive: true });
  document.addEventListener('pointerleave', () => root.classList.remove('is-visible'), { passive: true });
}

/* ==========================================================================
   3. Floating Header Polarity, Active Nav & Scroll Progress
   ========================================================================== */
function initNavigationAndProgress() {
  const header = document.getElementById('site-header');
  const progressBar = document.getElementById('scroll-progress');
  const studioSection = document.getElementById('studio');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = navLinks
    .map((link) => ({ link, el: document.getElementById(link.dataset.section || '') }))
    .filter((item) => item.el);

  function update() {
    const scrollY = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(1, Math.max(0, scrollY / maxScroll));
    if (progressBar) progressBar.style.transform = `scaleX(${pct})`;

    if (header && studioSection) {
      const r = studioSection.getBoundingClientRect();
      header.classList.toggle('is-light', r.top <= 72 && r.bottom >= 72);
    }

    let current = sections[0]?.link;
    const threshold = Math.min(220, window.innerHeight * 0.28);
    for (const s of sections) {
      if (s.el.getBoundingClientRect().top <= threshold) current = s.link;
    }
    navLinks.forEach((l) => l.classList.toggle('is-active', l === current));
  }

  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          update();
          ticking = false;
        });
      }
    },
    { passive: true }
  );
  window.addEventListener('resize', update, { passive: true });
  update();

  // Mobile Menu Drawer
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileClose = document.getElementById('mobile-nav-close');

  function setMobileMenu(open) {
    if (!mobileNav || !mobileBtn) return;
    mobileNav.classList.toggle('is-open', open);
    mobileNav.setAttribute('aria-hidden', String(!open));
    mobileBtn.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('modal-open', open || Boolean(state.activeModal));
  }

  mobileBtn?.addEventListener('click', () => setMobileMenu(true));
  mobileClose?.addEventListener('click', () => setMobileMenu(false));
  mobileNav?.querySelectorAll('a, button').forEach((item) => {
    item.addEventListener('click', () => setMobileMenu(false));
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNav?.classList.contains('is-open')) {
      setMobileMenu(false);
      mobileBtn?.focus();
    }
  });
}

/* ==========================================================================
   4. Hero Katana 3D Hologram Tilt & Opt-In Audio Control
   ========================================================================== */
function initHeroInteractions() {
  const card = document.getElementById('hero-katana-card');
  if (card && finePointer && !reducedMotion) {
    card.addEventListener(
      'pointermove',
      (e) => {
        const r = card.getBoundingClientRect();
        const nx = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
        const ny = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
        card.style.transform = `rotateX(${(-ny * 8).toFixed(2)}deg) rotateY(${(nx * 10).toFixed(2)}deg)`;
      },
      { passive: true }
    );
    card.addEventListener('pointerleave', () => {
      card.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  }

  const audioBtn = document.getElementById('audio-toggle');
  const audioState = document.getElementById('audio-state');
  audioBtn?.addEventListener('click', async () => {
    const on = await audio.toggle();
    audioBtn.classList.toggle('is-on', on);
    audioBtn.setAttribute('aria-pressed', String(on));
    if (audioState) audioState.textContent = on ? 'ON' : 'OFF';
  });
}

/* ==========================================================================
   5. Stage 02 — Arctic Cyber-Blueprint Lab (Scroll Scrub + Laser Switcher)
   ========================================================================== */
function initBlueprintLab() {
  const scrubEl = document.getElementById('blueprint-scrub');
  const tabsWrap = document.getElementById('blueprint-modes');
  const laserEl = document.getElementById('blueprint-laser');
  const jpEl = document.getElementById('blueprint-jp');
  const titleEl = document.getElementById('blueprint-title');
  const bodyEl = document.getElementById('blueprint-body');
  const specsEl = document.getElementById('blueprint-specs');
  const section = document.getElementById('studio');

  // Word-by-word scroll illumination
  let wordSpans = [];
  if (scrubEl) {
    const words = (scrubEl.textContent || '').trim().split(/\s+/);
    scrubEl.textContent = '';
    wordSpans = words.map((w) => {
      const span = document.createElement('span');
      span.className = reducedMotion ? 'scrub-word is-lit' : 'scrub-word';
      span.textContent = w;
      scrubEl.appendChild(span);
      return span;
    });

    if (!reducedMotion && section) {
      const updateWords = () => {
        const r = section.getBoundingClientRect();
        const vh = window.innerHeight;
        const progress = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.72)));
        const litCount = Math.ceil(progress * wordSpans.length);
        wordSpans.forEach((s, idx) => s.classList.toggle('is-lit', idx < litCount));
      };
      window.addEventListener('scroll', updateWords, { passive: true });
      updateWords();
    }
  }

  function renderMode(idx, triggerScan = false) {
    state.blueprintIdx = idx;
    const mode = BLUEPRINT_MODES[idx];
    if (!mode) return;

    if (jpEl) jpEl.textContent = mode.jp;
    if (titleEl) titleEl.textContent = mode.title;
    if (bodyEl) bodyEl.textContent = mode.body;
    if (specsEl) {
      specsEl.replaceChildren(
        ...mode.specs.map((spec) => {
          const span = document.createElement('span');
          span.className = 'spec-chip chamfer-sm';
          span.textContent = spec;
          return span;
        })
      );
    }

    tabsWrap?.querySelectorAll('.blueprint__tab').forEach((btn, i) => {
      const active = i === idx;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    if (triggerScan && laserEl && !reducedMotion) {
      laserEl.classList.remove('is-scanning');
      void laserEl.offsetWidth;
      laserEl.classList.add('is-scanning');
      audio.pulseTick();
    }
  }

  if (tabsWrap) {
    tabsWrap.replaceChildren(
      ...BLUEPRINT_MODES.map((m, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.role = 'tab';
        btn.className = 'blueprint__tab chamfer-sm';
        btn.innerHTML = `<span class="tab-code">${m.code}</span> <span>${m.label}</span>`;
        btn.addEventListener('click', () => renderMode(idx, true));
        return btn;
      })
    );
  }

  renderMode(0, false);
}

/* ==========================================================================
   6. Stage 03 — The Armory (Desktop / Mobile / Wireframe Interactive UI)
   ========================================================================== */
function initArmory() {
  const viewport = document.getElementById('armory-viewport');
  const viewBtns = Array.from(document.querySelectorAll('.armory-view-btn'));
  const imgEl = document.getElementById('armory-img');
  const urlEl = document.getElementById('armory-url');
  const badgeEl = document.getElementById('armory-ui-badge');
  const headlineEl = document.getElementById('armory-ui-headline');
  const statALabel = document.getElementById('armory-stat-a-label');
  const statAVal = document.getElementById('armory-stat-a-val');
  const statBLabel = document.getElementById('armory-stat-b-label');
  const statBVal = document.getElementById('armory-stat-b-val');
  const wireStackEl = document.getElementById('armory-stack-wire');
  const compareEl = document.getElementById('armory-compare');
  const compareRange = document.getElementById('compare-range');
  const compareBrand = document.getElementById('compare-brand');
  const listEl = document.getElementById('armory-list');
  const summaryEl = document.getElementById('armory-active-summary');
  const stackEl = document.getElementById('armory-active-stack');
  const openDossierBtn = document.getElementById('armory-open-dossier');
  const buildSimilarBtn = document.getElementById('armory-build-similar');

  compareRange?.addEventListener('input', () => {
    if (compareEl) compareEl.style.setProperty('--compare', `${compareRange.value}%`);
  });

  function setView(view) {
    state.armoryView = view;
    if (viewport) viewport.dataset.view = view;
    viewBtns.forEach((b) => {
      const active = b.dataset.view === view;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    audio.pulseTick();
  }

  viewBtns.forEach((btn) => {
    btn.addEventListener('click', () => setView(btn.dataset.view || 'desktop'));
  });

  function selectWork(idx, chime = false) {
    state.armoryIdx = idx;
    const work = ARMORY_WORKS[idx];
    if (!work) return;

    if (imgEl) {
      imgEl.src = work.image;
      imgEl.alt = `${work.client} — ${work.category}`;
    }
    if (urlEl) urlEl.textContent = `https://${work.urlLabel}`;
    if (badgeEl) badgeEl.textContent = work.uiBadge;
    if (headlineEl) headlineEl.textContent = work.uiHeadline;
    if (compareBrand) compareBrand.textContent = work.client;
    if (statALabel) statALabel.textContent = work.uiStatA.label;
    if (statAVal) statAVal.textContent = work.uiStatA.val;
    if (statBLabel) statBLabel.textContent = work.uiStatB.label;
    if (statBVal) statBVal.textContent = work.uiStatB.val;
    if (summaryEl) summaryEl.textContent = work.summary;

    if (stackEl) {
      stackEl.replaceChildren(
        ...work.stack.map((item) => {
          const pill = document.createElement('span');
          pill.className = 'stack-pill';
          pill.textContent = item;
          return pill;
        })
      );
    }

    if (wireStackEl) {
      wireStackEl.replaceChildren(
        ...work.stack.slice(0, 3).map((item) => {
          const tag = document.createElement('span');
          tag.className = 'wire-tag';
          tag.textContent = item.toUpperCase();
          return tag;
        })
      );
    }

    listEl?.querySelectorAll('.armory-item').forEach((item, i) => {
      const active = i === idx;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-selected', String(active));
    });

    if (chime) audio.accentShift();
  }

  if (listEl) {
    listEl.replaceChildren(
      ...ARMORY_WORKS.map((work, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.role = 'tab';
        btn.className = 'armory-item chamfer-sm';
        btn.innerHTML = `
          <div class="armory-item__top">
            <span class="armory-item__code">${work.code} // ${work.year}</span>
            <span class="armory-item__jp">${work.jpTag}</span>
          </div>
          <div class="armory-item__name">${work.client}</div>
          <div class="armory-item__cat">${work.category}</div>
        `;
        btn.addEventListener('click', () => selectWork(idx, true));
        return btn;
      })
    );
  }

  openDossierBtn?.addEventListener('click', () => openDossierModal(ARMORY_WORKS[state.armoryIdx]));
  buildSimilarBtn?.addEventListener('click', () => {
    const work = ARMORY_WORKS[state.armoryIdx];
    openBriefModal(work?.scopePreset || 'KATANA · Full Flagship', `Inspired by ${work?.client}: `);
  });

  selectWork(0, false);
}

/* ==========================================================================
   7. Stage 04 — Blade Pillars Grid + Interactive Cursor Sheen
   ========================================================================== */
function attachCardSheen(el) {
  if (!finePointer || reducedMotion) return;
  el.addEventListener(
    'pointermove',
    (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    },
    { passive: true }
  );
}

function initBladePillars() {
  const wrap = document.getElementById('blade-pillars');
  if (!wrap) return;
  wrap.replaceChildren(
    ...BLADE_PILLARS.map((p) => {
      const card = document.createElement('article');
      card.className = 'pillar-card chamfer-sm';
      card.innerHTML = `
        <span class="pillar-card__kanji" aria-hidden="true">${p.kanji}</span>
        <div class="pillar-card__code">${p.code} // PRECISION</div>
        <h3 class="pillar-card__title">${p.title}</h3>
        <p class="pillar-card__desc">${p.desc}</p>
      `;
      attachCardSheen(card);
      return card;
    })
  );
}

/* ==========================================================================
   8. Stage 05 — 3D Cyber-Tsuba Forge Protocol (Scroll-Scrubbed 4 Phases)
   ========================================================================== */
function initForgeProtocol(forgeEngine, smoother) {
  const track = document.getElementById('forge-track');
  const codeEl = document.getElementById('forge-step-code');
  const jpEl = document.getElementById('forge-jp');
  const titleEl = document.getElementById('forge-title');
  const descEl = document.getElementById('forge-desc');
  const barsWrap = document.getElementById('forge-progress-bars');
  const prevBtn = document.getElementById('forge-prev');
  const nextBtn = document.getElementById('forge-next');

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function applyPhaseText(idx) {
    const phase = FORGE_PHASES[idx];
    if (!phase) return;
    state.forgePhase = idx;
    if (codeEl) codeEl.textContent = `${phase.code} / ${phase.total}`;
    if (jpEl) jpEl.textContent = phase.jp;
    if (titleEl) titleEl.textContent = phase.title;
    if (descEl) descEl.textContent = phase.desc;

    barsWrap?.querySelectorAll('.forge-bar-btn').forEach((btn, i) => {
      btn.classList.toggle('is-active', i === idx);
      btn.classList.toggle('is-done', i < idx);
      btn.setAttribute('aria-selected', String(i === idx));
    });
  }

  function jumpToPhase(idx) {
    const clamped = Math.max(0, Math.min(FORGE_PHASES.length - 1, idx));
    applyPhaseText(clamped);
    forgeEngine.setPhase(FORGE_PHASES[clamped].camera);
    audio.pulseTick();

    if (track && window.innerWidth >= 960) {
      const top = track.getBoundingClientRect().top + window.scrollY;
      const span = Math.max(1, track.offsetHeight - window.innerHeight);
      const frac = clamped / (FORGE_PHASES.length - 1);
      smoother.scrollTo(top + span * frac);
    }
  }

  if (barsWrap) {
    barsWrap.replaceChildren(
      ...FORGE_PHASES.map((p, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.role = 'tab';
        btn.className = 'forge-bar-btn';
        btn.innerHTML = `<span>${p.code}</span><span class="forge-bar-track"><span class="forge-bar-fill"></span></span>`;
        btn.addEventListener('click', () => jumpToPhase(idx));
        return btn;
      })
    );
  }

  prevBtn?.addEventListener('click', () => jumpToPhase(state.forgePhase - 1));
  nextBtn?.addEventListener('click', () => jumpToPhase(state.forgePhase + 1));

  // Continuous scroll-scrubbed 3D camera interpolation on desktop
  function onScroll() {
    if (!track || window.innerWidth < 960) return;
    const r = track.getBoundingClientRect();
    const span = Math.max(1, track.offsetHeight - window.innerHeight);
    const p = Math.min(1, Math.max(0, -r.top / span));
    const exact = p * (FORGE_PHASES.length - 1);
    const i0 = Math.min(FORGE_PHASES.length - 2, Math.floor(exact));
    const t = exact - i0;
    const c0 = FORGE_PHASES[i0].camera;
    const c1 = FORGE_PHASES[i0 + 1].camera;

    forgeEngine.setPhase({
      rotX: lerp(c0.rotX, c1.rotX, t),
      rotY: lerp(c0.rotY, c1.rotY, t),
      scale: lerp(c0.scale, c1.scale, t),
      speed: lerp(c0.speed, c1.speed, t),
      tilt: lerp(c0.tilt, c1.tilt, t)
    });

    const nearest = Math.round(exact);
    if (nearest !== state.forgePhase) applyPhaseText(nearest);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  applyPhaseText(0);
  forgeEngine.setPhase(FORGE_PHASES[0].camera);
}

/* ==========================================================================
   9. Stage 06 — Transparent Cybertech Scopes + Currency Switcher
   ========================================================================== */
function initScopes() {
  const grid = document.getElementById('scopes-grid');
  const currencyBtns = Array.from(document.querySelectorAll('.currency-btn'));

  function render() {
    if (!grid) return;
    grid.replaceChildren(
      ...CYBER_SCOPES.map((s) => {
        const card = document.createElement('article');
        card.className = `scope-card chamfer${s.featured ? ' scope-card--featured' : ''}`;
        const items = s.deliverables.map((d) => `<li>${d}</li>`).join('');
        card.innerHTML = `
          <div>
            <div class="scope-card__top">
              <span class="scope-card__tag">${s.code} // ${s.tag}</span>
              ${s.featured ? '<span class="scope-card__rec">SIGNATURE</span>' : ''}
            </div>
            <h3 class="scope-card__name">${s.name}</h3>
            <div class="scope-card__price-row">
              <span class="scope-card__price">${s.prices[state.currency]}</span>
              <span class="scope-card__time">${s.timeline}</span>
            </div>
            <p class="scope-card__summary">${s.summary}</p>
            <ul class="scope-card__list">${items}</ul>
          </div>
          <button class="btn ${s.featured ? 'btn--primary' : 'btn--ghost'} chamfer-sm" type="button">
            COMMISSION ${s.name} →
          </button>
        `;
        card.querySelector('button')?.addEventListener('click', () => openBriefModal(s.preset));
        attachCardSheen(card);
        return card;
      })
    );
  }

  currencyBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.currency = btn.dataset.currency || 'USD';
      currencyBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      render();
      audio.pulseTick();
    });
  });

  render();
}

/* ==========================================================================
   10. Modals (Case Dossier, Brief Terminal, System Telemetry) + Focus Trap
   ========================================================================== */
function getFocusables(container) {
  return Array.from(
    container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')
  );
}

function openModal(modalEl) {
  if (!modalEl) return;
  if (state.activeModal && state.activeModal !== modalEl) {
    state.activeModal.classList.remove('is-open');
    state.activeModal.setAttribute('aria-hidden', 'true');
  }
  state.lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  state.activeModal = modalEl;
  modalEl.classList.add('is-open');
  modalEl.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  const first = getFocusables(modalEl)[0];
  first?.focus();
}

function closeActiveModal() {
  if (!state.activeModal) return;
  state.activeModal.classList.remove('is-open');
  state.activeModal.setAttribute('aria-hidden', 'true');
  state.activeModal = null;
  document.body.classList.remove('modal-open');
  state.lastFocused?.focus();
}

function openDossierModal(work) {
  const modal = document.getElementById('dossier-modal');
  if (!modal || !work) return;
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };
  setText('dossier-code', `${work.code} // ${work.year}`);
  setText('dossier-jp', work.jpTag);
  setText('dossier-client', work.client);
  setText('dossier-category', work.category);
  setText('dossier-headline', work.headline);

  const img = document.getElementById('dossier-img');
  if (img) {
    img.src = work.image;
    img.alt = work.client;
  }

  const stack = document.getElementById('dossier-stack');
  if (stack) {
    stack.replaceChildren(
      ...work.stack.map((s) => {
        const pill = document.createElement('span');
        pill.className = 'stack-pill';
        pill.textContent = s;
        return pill;
      })
    );
  }

  const sections = document.getElementById('dossier-sections');
  if (sections) {
    sections.replaceChildren(
      ...work.dossier.map((d) => {
        const div = document.createElement('div');
        div.className = 'dossier__block chamfer-sm';
        div.innerHTML = `<h4>${d.label}</h4><p>${d.text}</p>`;
        return div;
      })
    );
  }

  const commBtn = document.getElementById('dossier-commission-btn');
  if (commBtn) {
    commBtn.onclick = () => openBriefModal(work.scopePreset, `Interested in a flagship inspired by ${work.client}. `);
  }

  openModal(modal);
  audio.accentShift();
}

function openBriefModal(scopePreset, prefixNote = '') {
  const modal = document.getElementById('brief-modal');
  if (!modal) return;
  if (scopePreset) state.briefScope = scopePreset;
  const notesEl = document.getElementById('brief-notes');
  if (prefixNote && notesEl && !notesEl.value.includes(prefixNote.trim())) {
    notesEl.value = `${prefixNote}${notesEl.value}`.trim();
  }
  syncBriefUI();
  openModal(modal);
  audio.pulseTick();
}

let syncBriefUI = () => {};

function initBriefTerminal() {
  const picker = document.getElementById('brief-scope-cards');
  const nameEl = document.getElementById('brief-name');
  const emailEl = document.getElementById('brief-email');
  const brandEl = document.getElementById('brief-brand');
  const notesEl = document.getElementById('brief-notes');
  const barEl = document.getElementById('brief-readiness-bar');
  const labelEl = document.getElementById('brief-readiness-label');
  const previewEl = document.getElementById('brief-preview');
  const copyBtn = document.getElementById('brief-copy-btn');
  const downloadBtn = document.getElementById('brief-download-btn');
  const mailtoBtn = document.getElementById('brief-mailto-btn');
  const statusEl = document.getElementById('brief-status');

  function buildPayload() {
    const name = nameEl?.value.trim() || '[Pending Name]';
    const email = emailEl?.value.trim() || '[Pending Email]';
    const brand = brandEl?.value.trim() || '[Brand / Stealth]';
    const notes = notesEl?.value.trim() || '[Add project mission & timeline]';
    return [
      '=== D4RKRYZ // CYBERTECH PROJECT BRIEF ===',
      `SCOPE TIER : ${state.briefScope}`,
      `CURRENCY   : ${state.currency}`,
      `CLIENT     : ${name} <${email}>`,
      `BRAND/URL  : ${brand}`,
      '------------------------------------------',
      `MISSION    : ${notes}`,
      '=========================================='
    ].join('\n');
  }

  syncBriefUI = () => {
    picker?.querySelectorAll('.scope-pick-btn').forEach((btn, idx) => {
      const scope = CYBER_SCOPES[idx];
      const span = btn.querySelector('span');
      if (scope && span) span.textContent = `${scope.prices[state.currency]} · ${scope.timeline}`;
      const active = btn.dataset.preset === state.briefScope;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-checked', String(active));
    });

    let score = 25;
    if (nameEl?.value.trim().length > 1) score += 20;
    if (emailEl?.value.includes('@')) score += 25;
    if (notesEl?.value.trim().length > 8) score += 30;
    if (barEl) barEl.style.width = `${score}%`;
    if (labelEl) labelEl.textContent = `${score}%`;

    const payload = buildPayload();
    if (previewEl) previewEl.textContent = payload;
    if (mailtoBtn) {
      const subject = encodeURIComponent(`D4RKRYZ Brief — ${state.briefScope}`);
      const body = encodeURIComponent(payload);
      mailtoBtn.href = `mailto:hello@d4rkryz.studio?subject=${subject}&body=${body}`;
    }
  };

  if (picker) {
    picker.replaceChildren(
      ...CYBER_SCOPES.map((s) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.role = 'radio';
        btn.className = 'scope-pick-btn chamfer-sm';
        btn.dataset.preset = s.preset;
        btn.innerHTML = `<strong>${s.name}</strong><span>${s.prices[state.currency]} · ${s.timeline}</span>`;
        btn.addEventListener('click', () => {
          state.briefScope = s.preset;
          syncBriefUI();
          audio.pulseTick();
        });
        return btn;
      })
    );
  }

  document.querySelectorAll('.chip-btn').forEach((chip) => {
    chip.addEventListener('click', () => {
      const text = chip.dataset.chip || '';
      if (!notesEl || !text) return;
      if (!notesEl.value.includes(text)) {
        notesEl.value = notesEl.value ? `${notesEl.value.trim()} ${text}` : text;
        chip.classList.add('is-active');
        syncBriefUI();
      }
    });
  });

  [nameEl, emailEl, brandEl, notesEl].forEach((input) => input?.addEventListener('input', syncBriefUI));

  copyBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(buildPayload());
      if (statusEl) statusEl.textContent = '✓ BRIEF COPIED TO CLIPBOARD — READY TO SEND.';
      audio.accentShift();
    } catch {
      if (statusEl) statusEl.textContent = 'Select & copy directly from the preview above.';
    }
  });

  downloadBtn?.addEventListener('click', () => {
    const blob = new Blob([buildPayload()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'd4rkryz-project-brief.txt';
    a.click();
    URL.revokeObjectURL(url);
    if (statusEl) statusEl.textContent = '✓ DOWNLOADED d4rkryz-project-brief.txt';
    audio.pulseTick();
  });

  document.querySelectorAll('[data-open-brief]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      openBriefModal(trigger.getAttribute('data-open-brief') || 'KATANA · Full Flagship');
    });
  });

  syncBriefUI();
}

function initSystemTelemetryModal() {
  const modal = document.getElementById('specs-modal');
  const openBtn = document.getElementById('open-specs-btn');
  const fpsEl = document.getElementById('specs-fps');
  const webglEl = document.getElementById('specs-webgl');
  const dprEl = document.getElementById('specs-dpr');
  const vpEl = document.getElementById('specs-viewport');

  let fpsRaf = 0;
  let frames = 0;
  let lastMark = performance.now();

  function measureFps(now) {
    frames++;
    if (now - lastMark >= 500) {
      const fps = Math.round((frames * 1000) / (now - lastMark));
      if (fpsEl) fpsEl.textContent = `${fps} FPS`;
      frames = 0;
      lastMark = now;
    }
    if (state.activeModal === modal) {
      fpsRaf = requestAnimationFrame(measureFps);
    } else {
      fpsRaf = 0;
    }
  }

  openBtn?.addEventListener('click', () => {
    const testGl = document.createElement('canvas').getContext('webgl');
    if (webglEl) webglEl.textContent = testGl ? 'WEBGL GLSL ACTIVE' : '2D FALLBACK';
    if (dprEl) dprEl.textContent = `${(window.devicePixelRatio || 1).toFixed(2)}x (CAP 1.25x)`;
    if (vpEl) vpEl.textContent = `${window.innerWidth} × ${window.innerHeight}`;
    openModal(modal);
    frames = 0;
    lastMark = performance.now();
    if (!fpsRaf) fpsRaf = requestAnimationFrame(measureFps);
  });
}

function initModalShells() {
  document.querySelectorAll('.modal').forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeActiveModal();
    });
    modal.querySelectorAll('[data-modal-close]').forEach((btn) => {
      btn.addEventListener('click', closeActiveModal);
    });
  });

  window.addEventListener('keydown', (e) => {
    if (!state.activeModal) return;
    if (e.key === 'Escape') {
      closeActiveModal();
      return;
    }
    if (e.key === 'Tab') {
      const list = getFocusables(state.activeModal);
      if (!list.length) return;
      const first = list[0];
      const last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}

/* ==========================================================================
   11. Dual Tokyo JST + UTC Clocks & Scroll Reveal Observer
   ========================================================================== */
function initClocksAndReveals() {
  const tokyoEl = document.getElementById('clock-tokyo');
  const utcEl = document.getElementById('clock-utc');

  function updateClocks() {
    const now = new Date();
    const fmt = (tz) =>
      new Intl.DateTimeFormat('en-GB', {
        timeZone: tz,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      }).format(now);
    if (tokyoEl) tokyoEl.textContent = fmt('Asia/Tokyo');
    if (utcEl) utcEl.textContent = fmt('UTC');
  }
  updateClocks();
  setInterval(updateClocks, 1000);

  const reveals = Array.from(document.querySelectorAll('.reveal'));
  if (reducedMotion || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-in'));
    return;
  }

  const revealVisible = () => {
    const vh = window.innerHeight || 900;
    for (const el of reveals) {
      if (el.classList.contains('is-in')) continue;
      const r = el.getBoundingClientRect();
      if (r.top <= vh + 140) el.classList.add('is-in');
    }
  };

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.02, rootMargin: '0px 0px 140px 0px' }
  );
  reveals.forEach((el) => io.observe(el));
  window.addEventListener('scroll', revealVisible, { passive: true });
  revealVisible();
}

/* ==========================================================================
   Boot Sequence
   ========================================================================== */
initPreloader();
const smoother = initSmoothScroll();
initCyberHeroWebGL(document.getElementById('hero-webgl'));
initKatanaBladeCanvas(document.getElementById('katana-blade-canvas'), document.getElementById('blade'));
const forgeEngine = initCyberTsubaForge(document.getElementById('tsuba-forge-canvas'));

initCyberCursor();
initNavigationAndProgress();
initHeroInteractions();
initBlueprintLab();
initArmory();
initBladePillars();
initForgeProtocol(forgeEngine, smoother);
initScopes();
initBriefTerminal();
initSystemTelemetryModal();
initModalShells();
initClocksAndReveals();
