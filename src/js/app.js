/**
 * D4RKRYZ v7 — Neo-Edo Sumi × Katana Cyan Choreography Controller
 * Merges v4's fluid horizontal Emakimono layout, 4-edition aperture manifesto,
 * mist petals, tear-burn conviction, and 3D vortex with Cyan/Violet polarity,
 * Traditional Sumi-e Katana art, Hirajoshi koto audio, Hanko stamp seal,
 * and interactive Desktop/Mobile/CAD/Before-After case modal inspector.
 */

import {
  CASE_STUDIES,
  APPROACH_PILLARS,
  STUDIO_TIERS,
  FLOW_STEPS,
  CRAFT_SPECS
} from './studio-data.js?v=7.0';
import { StudioAudio } from './audio-synth.js?v=7.0';
import { initHeroShader } from './webgl-hero.js?v=7.0';
import { initEmberBurn } from './ember-burn.js?v=7.0';
import { initFlowVortex, initFooterSmoke } from './flow-vortex.js?v=7.0';
import { initApertureReel, initApproachPetals } from './motion-frames.js?v=7.0';
import { initSmoothScroll } from './smooth-scroll.js?v=7.0';

const audio = new StudioAudio();
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;

/* --------------------------------------------------------------------------
   1. Split-Character Micro-Interaction Hydrators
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
    const label = btn.getAttribute('data-label') || 'INSPECT';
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
   2. Split-Curtain Preloader
   -------------------------------------------------------------------------- */
function runPreloader() {
  const preloader = document.getElementById('preloader');
  const pctEl = document.getElementById('preloader-pct');
  if (!preloader || !pctEl) {
    document.body.classList.add('is-revealed');
    return;
  }
  if (reducedMotion) {
    pctEl.textContent = '100%';
    preloader.classList.add('is-done');
    document.body.classList.add('is-revealed');
    return;
  }

  requestAnimationFrame(() => preloader.classList.add('is-active'));
  const duration = 760;
  const start = performance.now();

  function tick(now) {
    const p = Math.min(1, (now - start) / duration);
    pctEl.textContent = `${Math.round((1 - Math.pow(1 - p, 3)) * 100)}%`;
    if (p < 1) {
      requestAnimationFrame(tick);
    } else {
      setTimeout(() => {
        preloader.classList.add('is-done');
        setTimeout(() => document.body.classList.add('is-revealed'), 110);
      }, 120);
    }
  }
  requestAnimationFrame(tick);
}

/* --------------------------------------------------------------------------
   3. Live Traditional Japanese Studio Watch (Tokyo JST + Watch Phase)
   -------------------------------------------------------------------------- */
function initStudioClocks() {
  const timeNodes = document.querySelectorAll('[data-clock-time]');
  const phaseNodes = document.querySelectorAll('[data-clock-phase]');

  function getWatchPhase(hour) {
    if (hour >= 5 && hour < 8) return 'Dawn Watch · 黎明';
    if (hour >= 8 && hour < 12) return 'Morning Clarity · 辰ノ刻';
    if (hour >= 12 && hour < 17) return 'Zenith Peak · 午ノ刻';
    if (hour >= 17 && hour < 21) return 'Twilight Indigo · 暮六ツ';
    return 'Nocturne Craft · 丑三ツ';
  }

  function update() {
    const now = new Date();
    const jstStr = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
      timeZone: 'Asia/Tokyo'
    }).format(now);
    const jstHour = parseInt(jstStr.slice(0, 2), 10) || 0;
    const phase = getWatchPhase(jstHour);
    timeNodes.forEach((el) => { el.textContent = `TOKYO JST ${jstStr}`; });
    phaseNodes.forEach((el) => { el.textContent = phase; });
  }

  update();
  setInterval(update, 1000);
}

/* --------------------------------------------------------------------------
   4. Auto Polarity Sync (HUD + Cursor + Chapter Scrubber Rail)
   -------------------------------------------------------------------------- */
let syncPolarityFn = () => {};

function initPolarityAndChapterRail() {
  const hud = document.getElementById('studio-hud');
  const cursor = document.getElementById('studio-cursor');
  const rail = document.getElementById('chapter-rail');
  const hero = document.getElementById('hero');
  const sections = Array.from(document.querySelectorAll('[data-polarity]'));
  const chapterLinks = Array.from(document.querySelectorAll('.chapter-link'));
  const chapterSections = chapterLinks
    .map((a) => ({ id: a.getAttribute('data-chapter'), el: document.getElementById(a.getAttribute('data-chapter')) }))
    .filter((item) => Boolean(item.el));

  function sync() {
    const probeY = 52;
    let activePolarity = 'dark';
    for (const sec of sections) {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= probeY && rect.bottom > probeY) {
        activePolarity = sec.getAttribute('data-polarity') || 'dark';
        break;
      }
    }
    hud?.setAttribute('data-polarity', activePolarity);
    cursor?.setAttribute('data-polarity', activePolarity);
    rail?.setAttribute('data-polarity', activePolarity);

    if (hero) {
      const heroRect = hero.getBoundingClientRect();
      const inHero = heroRect.bottom > window.innerHeight * 0.45;
      hud?.classList.toggle('is-hidden-brand', inHero);
      rail?.classList.toggle('is-hidden', inHero);
    }

    const midY = window.innerHeight * 0.38;
    let activeId = 'hero';
    for (const ch of chapterSections) {
      if (ch.el.getBoundingClientRect().top <= midY) activeId = ch.id;
    }
    chapterLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('data-chapter') === activeId);
    });
  }

  syncPolarityFn = sync;
  window.addEventListener('scroll', sync, { passive: true });
  window.addEventListener('resize', sync, { passive: true });
  sync();
}

/* --------------------------------------------------------------------------
   5. Stage 02: 4-Edition Manifesto + Cyan/Indigo Halftone Wipe + 3D Aperture
   -------------------------------------------------------------------------- */
function initManifestoStage(apertureReel) {
  const manifesto = document.getElementById('manifesto');
  const changeBtn = document.getElementById('change-edition-btn');
  const editionName = document.getElementById('edition-name');
  const aperture = document.getElementById('obsidian-aperture');
  const headline = document.getElementById('manifesto-headline');
  const wipeCanvas = document.getElementById('halftone-wipe-canvas');
  if (!manifesto) return;

  const editions = [
    { cls: '', polarity: 'light', label: 'EDITION I / IV — ARCHITECTURAL MONOLITH', dotColor: '#060a14' },
    { cls: 'is-alt', polarity: 'light', label: 'EDITION II / IV — HALFTONE LITHOGRAPH', dotColor: '#008fb3' },
    { cls: 'is-nocturne', polarity: 'dark', label: 'EDITION III / IV — SUMI-E KATANA', dotColor: '#04060c' },
    { cls: 'is-atrium', polarity: 'dark', label: 'EDITION IV / IV — NOCTURNE ATRIUM', dotColor: '#00b8e6' }
  ];
  let editionIdx = 0;

  function playHalftoneWipe(dotColor, onMidpoint) {
    if (!wipeCanvas || reducedMotion) { onMidpoint(); return; }
    const ctx = wipeCanvas.getContext('2d');
    if (!ctx) { onMidpoint(); return; }
    const rect = manifesto.getBoundingClientRect();
    const w = Math.max(1, Math.floor(rect.width));
    const h = Math.max(1, Math.floor(rect.height));
    wipeCanvas.width = w;
    wipeCanvas.height = h;

    const spacing = Math.max(20, Math.round(w / 44));
    const cols = Math.ceil(w / spacing) + 1;
    const rows = Math.ceil(h / spacing) + 1;
    const dur = 640;
    const start = performance.now();
    let swapped = false;

    function frame(now) {
      const p = Math.min(1, (now - start) / dur);
      if (p >= 0.48 && !swapped) { swapped = true; onMidpoint(); }
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = dotColor;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const diag = (c / cols + r / rows) * 0.5;
          const wave = Math.sin(Math.min(1, Math.max(0, p * 1.55 - diag * 0.55)) * Math.PI);
          if (wave <= 0.02) continue;
          ctx.beginPath();
          ctx.arc(c * spacing, r * spacing, wave * spacing * 0.72, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      if (p < 1) requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, w, h);
    }
    requestAnimationFrame(frame);
  }

  changeBtn?.addEventListener('click', () => {
    const nextIdx = (editionIdx + 1) % editions.length;
    const next = editions[nextIdx];
    audio.accentShift();
    playHalftoneWipe(next.dotColor, () => {
      editionIdx = nextIdx;
      manifesto.classList.remove('is-alt', 'is-nocturne', 'is-atrium');
      if (next.cls) manifesto.classList.add(next.cls);
      manifesto.setAttribute('data-polarity', next.polarity);
      if (editionName) editionName.textContent = next.label;
      apertureReel?.pulseScene();
      syncPolarityFn();
    });
  });

  if (aperture && !reducedMotion && finePointer) {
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

  if (headline && !reducedMotion) {
    window.addEventListener(
      'scroll',
      () => {
        const rect = manifesto.getBoundingClientRect();
        const vh = window.innerHeight;
        if (rect.bottom < 0 || rect.top > vh) return;
        const progress = Math.min(1, Math.max(0, (vh * 0.65 - rect.top) / (vh * 1.15)));
        headline.style.setProperty('--split-x', `${Math.max(0, (progress - 0.5) * 44).toFixed(1)}px`);
      },
      { passive: true }
    );
  }
}

/* --------------------------------------------------------------------------
   6. Stage 03: Scroll-Scrubbed Luminous Word Reveal in ABOUT
   -------------------------------------------------------------------------- */
function initAboutWordScrub() {
  const lead = document.getElementById('about-scrub-lead');
  if (!lead) return;
  const words = lead.textContent.trim().split(/\s+/);
  lead.innerHTML = words.map((w) => `<span class="scrub-word">${w}</span>`).join(' ');
  const spans = Array.from(lead.querySelectorAll('.scrub-word'));
  if (reducedMotion) { spans.forEach((s) => s.classList.add('is-lit')); return; }

  function update() {
    const rect = lead.getBoundingClientRect();
    const vh = window.innerHeight;
    const progress = Math.min(1, Math.max(0, (vh * 0.88 - rect.top) / (vh * 0.52)));
    const litCount = Math.round(progress * spans.length);
    spans.forEach((s, i) => s.classList.toggle('is-lit', i < litCount));
  }
  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* --------------------------------------------------------------------------
   7. Stage 04: Velocity-Skewed Horizontal Emakimono Works Gallery
   -------------------------------------------------------------------------- */
function initWorksGallery(openCaseModal, scroller) {
  const track = document.getElementById('works');
  const rail = document.getElementById('works-rail');
  const axis = document.getElementById('emakimono-axis');
  const progressBar = document.getElementById('works-progress-fill');
  const pills = Array.from(document.querySelectorAll('.works-pill'));
  const prevBtn = document.getElementById('works-prev-btn');
  const nextBtn = document.getElementById('works-next-btn');
  if (!track || !rail) return;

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
            <div class="stack-card back-left"><img src="${item.secondaryImage}" alt="" loading="lazy" /></div>
            <div class="stack-card back-right"><img src="${item.tertiaryImage}" alt="" loading="lazy" /></div>
            <div class="stack-card front">
              <div class="stack-chrome" aria-hidden="true">
                <span class="stack-dots"><i></i><i></i><i></i></span>
                <span class="stack-url">${item.urlLabel}</span>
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
            <button type="button" class="view-more" data-label="INSPECT BUILD" data-open-case="${item.id}">
              <span class="view-more-line" aria-hidden="true"></span>
              <span class="view-more-chars">INSPECT BUILD</span>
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

  if (finePointer && !reducedMotion) {
    rail.querySelectorAll('.work-stack').forEach((stack) => {
      const front = stack.querySelector('.stack-card.front');
      stack.addEventListener(
        'pointermove',
        (e) => {
          if (!front) return;
          const r = stack.getBoundingClientRect();
          front.style.setProperty('--mx', `${(((e.clientX - r.left) / Math.max(1, r.width)) * 100).toFixed(1)}%`);
          front.style.setProperty('--my', `${(((e.clientY - r.top) / Math.max(1, r.height)) * 100).toFixed(1)}%`);
        },
        { passive: true }
      );
    });
  }

  const slides = Array.from(rail.querySelectorAll('.work-slide'));
  let currentSlideIdx = 0;
  let targetP = 0, smoothP = 0, smoothSkew = 0;
  let worksRaf = 0;
  let lastWorksNow = performance.now();

  function jumpToSlide(idx) {
    const clamped = Math.max(0, Math.min(CASE_STUDIES.length - 1, idx));
    audio.pulseTick();
    if (window.innerWidth < 960) {
      rail.children[clamped]?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
      return;
    }
    const maxTravel = Math.max(1, track.offsetHeight - window.innerHeight);
    const trackTop = track.getBoundingClientRect().top + window.scrollY;
    scroller.scrollTo(trackTop + (clamped / (CASE_STUDIES.length - 1)) * maxTravel);
  }

  function applyWorksFrame(p, skewDeg) {
    const maxShift = Math.max(0, rail.scrollWidth - window.innerWidth);
    rail.style.setProperty('--works-tx', `${(-p * maxShift).toFixed(2)}px`);
    rail.style.setProperty('--works-skew', `${skewDeg.toFixed(2)}deg`);
    rail.style.setProperty('--works-bg-tx', `${(p * 110).toFixed(1)}px`);
    if (axis) axis.style.setProperty('--roller-y', `${(p * -190).toFixed(1)}px`);
    if (progressBar) progressBar.style.setProperty('--works-progress', Math.max(0.04, p).toFixed(4));

    const slidePos = p * (CASE_STUDIES.length - 1);
    for (let i = 0; i < slides.length; i++) {
      const focus = 1 - Math.min(1, Math.abs(slidePos - i));
      slides[i].style.setProperty('--slide-fan', `${(focus * 3.8).toFixed(2)}deg`);
      slides[i].style.setProperty('--slide-spread', `${(focus * 2.8).toFixed(2)}%`);
    }

    const nextIdx = Math.min(CASE_STUDIES.length - 1, Math.round(slidePos));
    if (nextIdx !== currentSlideIdx) {
      currentSlideIdx = nextIdx;
      pills.forEach((pill, i) => {
        pill.classList.toggle('is-active', i === currentSlideIdx);
        pill.setAttribute('aria-pressed', String(i === currentSlideIdx));
      });
    }
  }

  function tickWorks(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastWorksNow) / 1000));
    lastWorksNow = now;
    if (window.innerWidth < 960) {
      rail.style.removeProperty('--works-tx');
      rail.style.removeProperty('--works-skew');
      worksRaf = 0;
      return;
    }
    const damp = reducedMotion ? 1 : 1 - Math.exp(-dt * 9.5);
    const prevP = smoothP;
    smoothP += (targetP - smoothP) * damp;
    const targetSkew = reducedMotion ? 0 : Math.max(-1.5, Math.min(1.5, -((smoothP - prevP) / dt) * 4.2));
    smoothSkew += (targetSkew - smoothSkew) * (1 - Math.exp(-dt * 11));
    applyWorksFrame(smoothP, smoothSkew);

    if (Math.abs(targetP - smoothP) > 0.00025 || Math.abs(smoothSkew) > 0.03) {
      worksRaf = requestAnimationFrame(tickWorks);
    } else {
      smoothP = targetP;
      smoothSkew = 0;
      applyWorksFrame(smoothP, 0);
      worksRaf = 0;
    }
  }

  function updateHorizontalScroll() {
    if (window.innerWidth < 960) {
      rail.style.removeProperty('--works-tx');
      rail.style.removeProperty('--works-skew');
      return;
    }
    const rect = track.getBoundingClientRect();
    const maxTravel = Math.max(1, track.offsetHeight - window.innerHeight);
    targetP = Math.min(1, Math.max(0, -rect.top / maxTravel));
    if (!worksRaf) { lastWorksNow = performance.now(); worksRaf = requestAnimationFrame(tickWorks); }
  }

  pills.forEach((pill, idx) => pill.addEventListener('click', () => jumpToSlide(idx)));
  prevBtn?.addEventListener('click', () => jumpToSlide(currentSlideIdx - 1));
  nextBtn?.addEventListener('click', () => jumpToSlide(currentSlideIdx + 1));
  window.addEventListener('scroll', updateHorizontalScroll, { passive: true });
  window.addEventListener('resize', updateHorizontalScroll, { passive: true });
  updateHorizontalScroll();
}

/* --------------------------------------------------------------------------
   8. Stage 05: Approach Disciplines with Self-Drawing Indigo-Cyan Blueprints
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
        <div class="chamfer-blueprint">${p.blueprintSvg}</div>
        <h3 class="chamfer-title">${p.headline}</h3>
        <p class="chamfer-lead">${p.lead}</p>
        <ul class="chamfer-deliverables">
          ${p.deliverables.map((d) => `<li>${d}</li>`).join('')}
        </ul>
      `;
      card.classList.remove('is-switching');
    };

    if (animate && !reducedMotion) {
      card.classList.add('is-switching');
      setTimeout(apply, 120);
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
      <button type="button" role="tab" class="approach-tab ${idx === 0 ? 'is-active' : ''}" aria-selected="${idx === 0}" tabindex="${idx === 0 ? '0' : '-1'}" data-pillar-idx="${idx}">
        <span class="approach-dot" aria-hidden="true"></span>
        <span class="approach-tab-code">${p.code}</span>
        <span class="approach-tab-label">${p.label}</span>
      </button>
    `
  ).join('');

  tabsWrap.querySelectorAll('.approach-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-pillar-idx'));
      if (idx !== activeIdx) { audio.pulseTick(); renderPillar(idx, true); }
    });
  });
  renderPillar(0, false);
}

/* --------------------------------------------------------------------------
   9. Stage 06: Transparent Scopes + Currency Switcher
   -------------------------------------------------------------------------- */
function initStudioTiers(openBriefModal) {
  const grid = document.getElementById('tiers-grid');
  const currencyBtns = Array.from(document.querySelectorAll('[data-currency]'));
  if (!grid) return;
  let activeCurrency = 'USD';

  function render() {
    grid.innerHTML = STUDIO_TIERS.map(
      (tier) => `
        <article class="tier-card ${tier.featured ? 'is-featured' : ''}">
          <div>
            <div class="tier-head">
              <span>${tier.code} · ${tier.timeline}</span>
              <span class="tier-badge">${tier.tag}</span>
            </div>
            <h3 class="tier-name">${tier.name}</h3>
            <div class="tier-price-row">
              <span class="tier-from">FROM</span>
              <span class="tier-price">${tier.prices[activeCurrency]}</span>
            </div>
            <ul class="tier-list">
              ${tier.deliverables.map((d) => `<li>${d}</li>`).join('')}
            </ul>
          </div>
          <div>
            <button type="button" class="cta-roll ${tier.featured ? 'is-crimson' : 'on-dark'}" style="width:100%;" data-tier-commission="${tier.preset}" data-label="SELECT ${tier.name}" data-arrow>
              SELECT ${tier.name}
            </button>
          </div>
        </article>
      `
    ).join('');

    hydrateRollingButtons(grid);
    grid.querySelectorAll('[data-tier-commission]').forEach((btn) => {
      btn.addEventListener('click', () => openBriefModal(btn.getAttribute('data-tier-commission')));
    });

    if (finePointer && !reducedMotion) {
      grid.querySelectorAll('.tier-card').forEach((card) => {
        card.addEventListener('pointermove', (e) => {
          const r = card.getBoundingClientRect();
          card.style.setProperty('--mx', `${(((e.clientX - r.left) / Math.max(1, r.width)) * 100).toFixed(1)}%`);
          card.style.setProperty('--my', `${(((e.clientY - r.top) / Math.max(1, r.height)) * 100).toFixed(1)}%`);
        }, { passive: true });
      });
    }
  }

  currencyBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const code = btn.getAttribute('data-currency');
      if (!code || code === activeCurrency) return;
      activeCurrency = code;
      audio.pulseTick();
      currencyBtns.forEach((b) => {
        const active = b.getAttribute('data-currency') === activeCurrency;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      render();
    });
  });
  render();
}

/* --------------------------------------------------------------------------
   10. Stage 08: 4-Beat Flow + Sticky 3D Tsuba/Orbital Particle Vortex
   -------------------------------------------------------------------------- */
function initFlowStage(scroller) {
  const track = document.getElementById('flow-vortex-track');
  const canvas = document.getElementById('flow-vortex-canvas');
  const panel = document.getElementById('flow-panel');
  const selector = document.getElementById('flow-step-selector');
  if (!canvas || !panel || !selector) return;

  const engine = initFlowVortex(canvas);
  let activeIdx = 0;

  function renderStep(idx, animate = true, syncCamera = true) {
    const step = FLOW_STEPS[idx];
    if (!step) return;
    activeIdx = idx;
    if (syncCamera) engine.setPhase(step.camera);

    const apply = () => {
      const idxEl = document.getElementById('flow-step-index');
      const echoEl = document.getElementById('flow-step-echo');
      const titleEl = document.getElementById('flow-step-title');
      const descEl = document.getElementById('flow-step-desc');
      if (idxEl) idxEl.textContent = `${step.index} / ${step.total} · ${step.kicker}`;
      if (echoEl) echoEl.textContent = step.japaneseEcho;
      if (titleEl) titleEl.textContent = step.title;
      if (descEl) descEl.textContent = step.description;
      panel.classList.remove('is-switching');
    };

    if (animate && !reducedMotion) { panel.classList.add('is-switching'); setTimeout(apply, 120); }
    else apply();

    selector.querySelectorAll('.flow-step-btn').forEach((btn, i) => {
      const active = i === idx;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  selector.innerHTML = FLOW_STEPS.map(
    (s, i) => `<button type="button" class="flow-step-btn ${i === 0 ? 'is-active' : ''}" aria-pressed="${i === 0}" data-flow-idx="${i}">${s.index} / ${s.total}</button>`
  ).join('');

  selector.querySelectorAll('.flow-step-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-flow-idx'));
      if (track && window.innerWidth >= 960) {
        const maxTravel = Math.max(1, track.offsetHeight - window.innerHeight);
        scroller.scrollTo(track.getBoundingClientRect().top + window.scrollY + (idx / (FLOW_STEPS.length - 1)) * maxTravel);
      }
      if (idx !== activeIdx) { audio.accentShift(); renderStep(idx, true); }
    });
  });

  if (track) {
    window.addEventListener('scroll', () => {
      if (window.innerWidth < 960) return;
      const rect = track.getBoundingClientRect();
      const maxTravel = Math.max(1, track.offsetHeight - window.innerHeight);
      if (rect.top > 0 || rect.bottom < window.innerHeight * 0.2) return;
      const p = Math.min(1, Math.max(0, -rect.top / maxTravel));
      const phaseFloat = p * (FLOW_STEPS.length - 1);
      const i0 = Math.floor(phaseFloat);
      const i1 = Math.min(FLOW_STEPS.length - 1, i0 + 1);
      const frac = phaseFloat - i0;
      const c0 = FLOW_STEPS[i0].camera;
      const c1 = FLOW_STEPS[i1].camera;
      engine.setPhase({
        rotX: c0.rotX + (c1.rotX - c0.rotX) * frac,
        rotY: c0.rotY + (c1.rotY - c0.rotY) * frac,
        radiusScale: c0.radiusScale + (c1.radiusScale - c0.radiusScale) * frac,
        vortexSpeed: c0.vortexSpeed + (c1.vortexSpeed - c0.vortexSpeed) * frac,
        laserTilt: c0.laserTilt + (c1.laserTilt - c0.laserTilt) * frac
      });
      const idx = Math.min(FLOW_STEPS.length - 1, Math.round(phaseFloat));
      if (idx !== activeIdx) renderStep(idx, true, false);
    }, { passive: true });
  }
  renderStep(0, false);
}

/* --------------------------------------------------------------------------
   11. Magnetic Pull, Interactive Hanko Stamp Seal & Eager Scroll Reveals
   -------------------------------------------------------------------------- */
function initMagneticAndHanko() {
  if (finePointer && !reducedMotion) {
    document.querySelectorAll('[data-magnetic]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const tx = Math.max(-14, Math.min(14, (e.clientX - (r.left + r.width * 0.5)) * 0.22));
        const ty = Math.max(-12, Math.min(12, (e.clientY - (r.top + r.height * 0.5)) * 0.22));
        el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
      }, { passive: true });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
  }

  document.querySelectorAll('[data-hanko-stamp]').forEach((seal) => {
    seal.addEventListener('click', () => {
      seal.classList.remove('is-stamped');
      void seal.offsetWidth;
      seal.classList.add('is-stamped');
      audio.kotoChord();
    });
  });
}

function initScrollReveals() {
  const nodes = Array.from(document.querySelectorAll('[data-reveal], .hairline-draw, .metric-frame'));
  if (reducedMotion || !('IntersectionObserver' in window)) {
    nodes.forEach((n) => n.classList.add('is-in'));
    return;
  }

  function revealNode(el) {
    el.classList.add('is-in');
    const counter = el.querySelector('[data-count-to]');
    if (counter && !counter.dataset.counted) {
      counter.dataset.counted = '1';
      animateCounter(counter);
    }
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        revealNode(entry.target);
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.04, rootMargin: '0px 0px 140px 0px' }
  );
  nodes.forEach((n) => io.observe(n));

  const sweep = () => {
    const vh = window.innerHeight || 900;
    for (const n of nodes) {
      if (!n.classList.contains('is-in') && n.getBoundingClientRect().top <= vh + 140) {
        revealNode(n);
        io.unobserve(n);
      }
    }
  };
  window.addEventListener('scroll', sweep, { passive: true });
  sweep();
}

function animateCounter(el) {
  const target = parseFloat(el.getAttribute('data-count-to') || '0');
  const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
  const prefix = el.getAttribute('data-prefix') || '';
  const start = performance.now();
  function step(now) {
    const p = Math.min(1, (now - start) / 1000);
    el.textContent = `${prefix}${(target * (1 - Math.pow(1 - p, 3))).toFixed(decimals)}`;
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/* --------------------------------------------------------------------------
   12. Overlays, Interactive Case Modal Inspector & Project Brief Console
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

  if (specsDrawer) {
    specsDrawer.innerHTML = CRAFT_SPECS.map(
      (s) => `<div><p class="spec-item-label">${s.label}</p><p class="spec-item-title">${s.title}</p><p class="spec-item-detail">${s.detail}</p></div>`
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
    document.body.classList.toggle('menu-is-open', open);
    audio.accentShift();
    syncBodyLock();
    if (open) menuOverlay.querySelector('a')?.focus();
    else menuBtn.focus();
  }

  menuBtn?.addEventListener('click', () => setMenuOpen(!menuOverlay?.classList.contains('is-open')));
  specsToggle?.addEventListener('click', () => {
    const open = specsDrawer?.classList.toggle('is-open');
    specsToggle.setAttribute('aria-expanded', String(Boolean(open)));
    audio.pulseTick();
  });
  menuOverlay?.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  function openCaseModal(id) {
    const item = CASE_STUDIES.find((c) => c.id === id);
    if (!item || !caseModal || !caseBody) return;

    caseBody.innerHTML = `
      <p class="work-cat" style="color: var(--cyan); margin-bottom: 0.4rem;">
        ${item.index} / ${item.total} · ${item.category}
      </p>
      <h2 style="font-family: var(--font-serif); font-size: clamp(1.6rem, 3vw, 2.4rem); font-weight: 500; line-height: 1.2;">
        ${item.subtitle}
      </h2>

      <div class="case-inspector-bar">
        <span style="font-family: var(--font-mono); font-size: 0.66rem; letter-spacing: 0.14em; color: var(--text-light-muted);">
          LIVE INTERACTIVE INSPECTOR
        </span>
        <div class="case-mode-tabs" role="group" aria-label="Case inspection mode">
          <button type="button" class="case-mode-btn is-active" data-case-mode="desktop">DESKTOP UI</button>
          <button type="button" class="case-mode-btn" data-case-mode="mobile">MOBILE UI</button>
          <button type="button" class="case-mode-btn" data-case-mode="cad">CAD SPEC</button>
          <button type="button" class="case-mode-btn" data-case-mode="compare">BEFORE / AFTER</button>
        </div>
      </div>

      <div id="case-stage-shell" class="case-stage-shell" data-mode="desktop">
        <div class="case-device-frame">
          <div class="case-chrome">
            <span>https://${item.urlLabel}</span>
            <span>EDGE · 200 OK</span>
          </div>
          <div class="case-preview-box">
            <img class="case-preview-img" src="${item.image}" alt="${item.subtitle}" data-harmonize="${item.harmonize}" />

            <div class="case-ui-hud">
              <span class="case-ui-tag">${item.uiTag}</span>
              <div class="case-ui-foot">
                <span class="case-ui-title">${item.uiHeadline}</span>
                <span class="case-ui-metric">${item.uiMetric}</span>
              </div>
            </div>

            <div class="case-cad-layer" aria-hidden="true">
              <div class="case-cad-row">
                <span class="case-cad-chip">12-COL GRID</span>
                <span class="case-cad-chip">120 FPS</span>
              </div>
              <div class="case-cad-row">
                ${item.stack.map((t) => `<span class="case-cad-chip">${t.toUpperCase()}</span>`).join('')}
              </div>
            </div>

            <div id="case-compare-layer" class="case-compare-layer">
              <div class="case-before-side" aria-hidden="true">
                <span style="font-size: 0.68rem; font-weight: 700;">${item.subtitle.split('—')[0].trim()}</span>
                <div class="case-before-box">
                  <small>BEFORE // TEMPLATE</small>
                  <h5>Welcome to Our Website</h5>
                  <p>Generic layout · Slow CMS · Zero edge identity.</p>
                </div>
                <span style="font-family: var(--font-mono); font-size: 0.58rem; color: #991b1b;">LCP 4.8s · BLOAT</span>
              </div>
              <div class="case-compare-bar" aria-hidden="true"><span class="case-compare-knob">⇆</span></div>
              <input id="case-compare-input" class="case-compare-input" type="range" min="12" max="88" value="50" aria-label="Drag to compare before template and D4RKRYZ build" />
            </div>
          </div>
        </div>
      </div>

      <div class="case-modal-grid">
        ${item.sections.map((s) => `<div class="case-modal-block"><h4>${s.heading}</h4><p>${s.body}</p></div>`).join('')}
      </div>
      <div class="case-stack-tags">${item.stack.map((t) => `<span>${t}</span>`).join('')}</div>
      <div style="display:flex; flex-wrap:wrap; gap:1rem; align-items:center;">
        <button type="button" class="cta-roll is-crimson" id="case-summon-cta" data-label="BUILD SIMILAR" data-arrow>
          BUILD SIMILAR
        </button>
      </div>
    `;

    hydrateRollingButtons(caseBody);

    const shell = document.getElementById('case-stage-shell');
    const modeBtns = caseBody.querySelectorAll('[data-case-mode]');
    modeBtns.forEach((b) => {
      b.addEventListener('click', () => {
        const mode = b.getAttribute('data-case-mode') || 'desktop';
        if (shell) shell.setAttribute('data-mode', mode);
        modeBtns.forEach((x) => x.classList.toggle('is-active', x === b));
        audio.pulseTick();
      });
    });

    const cmpLayer = document.getElementById('case-compare-layer');
    const cmpInput = document.getElementById('case-compare-input');
    cmpInput?.addEventListener('input', () => {
      if (cmpLayer) cmpLayer.style.setProperty('--cmp', `${cmpInput.value}%`);
    });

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
  caseModal?.addEventListener('click', (e) => { if (e.target === caseModal) closeCaseModal(); });

  // Brief Console
  const nameIn = document.getElementById('brief-name');
  const emailIn = document.getElementById('brief-email');
  const scopeIn = document.getElementById('brief-scope');
  const goalsIn = document.getElementById('brief-goals');
  const previewEl = document.getElementById('brief-preview');
  const statusEl = document.getElementById('brief-status');
  const copyBtn = document.getElementById('brief-copy-btn');
  const dlBtn = document.getElementById('brief-download-btn');
  const formEl = document.getElementById('brief-form');
  const readinessPct = document.getElementById('brief-readiness-pct');
  const readinessFill = document.getElementById('brief-readiness-fill');
  const scopeChoices = Array.from(document.querySelectorAll('.scope-choice'));

  function selectScopeCard(val) {
    if (scopeIn) scopeIn.value = val;
    scopeChoices.forEach((btn) => {
      const sel = btn.getAttribute('data-scope-val') === val;
      btn.classList.toggle('is-selected', sel);
      btn.setAttribute('aria-pressed', String(sel));
    });
    updateBriefPreview();
  }

  scopeChoices.forEach((btn) => {
    btn.addEventListener('click', () => {
      audio.pulseTick();
      selectScopeCard(btn.getAttribute('data-scope-val') || 'KATANA · Flagship Site');
    });
  });

  document.querySelectorAll('[data-prompt]').forEach((chip) => {
    chip.addEventListener('click', () => {
      if (!goalsIn) return;
      const snippet = chip.getAttribute('data-prompt') || '';
      goalsIn.value = (goalsIn.value.trim() ? `${goalsIn.value.trim()} ` : '') + snippet;
      goalsIn.focus();
      audio.pulseTick();
      updateBriefPreview();
    });
  });

  function formatBrief() {
    return [
      'D4RKRYZ // PROJECT BRIEF',
      '================================',
      `Name:  ${(nameIn?.value || '').trim() || '[Pending]'}`,
      `Email: ${(emailIn?.value || '').trim() || '[Pending]'}`,
      `Scope: ${scopeIn?.value || 'KATANA · Flagship Site'}`,
      '--------------------------------',
      (goalsIn?.value || '').trim() || '[Add vision & timeline]',
      '================================'
    ].join('\n');
  }

  function updateBriefPreview() {
    if (previewEl) previewEl.textContent = formatBrief();
    const score =
      1 +
      ((nameIn?.value || '').trim().length > 0 ? 1 : 0) +
      (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((emailIn?.value || '').trim()) ? 1 : 0) +
      ((goalsIn?.value || '').trim().length > 6 ? 1 : 0);
    const pct = Math.round((score / 4) * 100);
    if (readinessPct) readinessPct.textContent = `${pct}%`;
    if (readinessFill) readinessFill.style.width = `${pct}%`;
  }

  [nameIn, emailIn, goalsIn].forEach((f) => {
    f?.addEventListener('input', updateBriefPreview);
    f?.addEventListener('change', updateBriefPreview);
  });

  function openBriefModal(presetScope) {
    if (!briefModal) return;
    if (menuOverlay?.classList.contains('is-open')) setMenuOpen(false);
    if (presetScope) selectScopeCard(presetScope);
    else updateBriefPreview();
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
  briefModal?.addEventListener('click', (e) => { if (e.target === briefModal) closeBriefModal(); });

  document.querySelectorAll('[data-open-brief]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      openBriefModal(trigger.getAttribute('data-open-brief') || undefined);
    });
  });

  copyBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(formatBrief());
      if (statusEl) statusEl.textContent = 'BRIEF COPIED TO CLIPBOARD.';
      audio.pulseTick();
    } catch {
      if (statusEl) statusEl.textContent = 'SELECT & COPY FROM PREVIEW.';
    }
  });

  function downloadBrief() {
    const blob = new Blob([formatBrief()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'd4rkryz-brief.txt';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    if (statusEl) statusEl.textContent = 'SAVED D4RKRYZ-BRIEF.TXT';
    audio.pulseTick();
  }
  dlBtn?.addEventListener('click', downloadBrief);

  formEl?.addEventListener('submit', (e) => {
    e.preventDefault();
    const mailto = `mailto:studio@d4rkryz.com?subject=${encodeURIComponent('D4RKRYZ Build Brief')}&body=${encodeURIComponent(formatBrief())}`;
    if (statusEl) statusEl.textContent = 'OPENING EMAIL DRAFT...';
    audio.kotoChord();
    window.location.href = mailto;
  });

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
    }
  });

  return { openCaseModal, openBriefModal };
}

/* --------------------------------------------------------------------------
   13. Desktop-Only Crosshair Cursor & Japanese Koto Sound Toggle
   -------------------------------------------------------------------------- */
function initCustomCursor() {
  const el = document.getElementById('studio-cursor');
  const ring = el?.querySelector('.studio-cursor-ring');
  const dot = el?.querySelector('.studio-cursor-dot');
  if (!el || !ring || !dot || reducedMotion || !finePointer) return;

  let tx = window.innerWidth * 0.5, ty = window.innerHeight * 0.5;
  let rx = tx, ry = ty;
  let visible = false, rafId = 0;

  function tick() {
    rx += (tx - rx) * 0.18;
    ry += (ty - ry) * 0.18;
    ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
    dot.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
    if (visible && (Math.abs(tx - rx) > 0.2 || Math.abs(ty - ry) > 0.2)) rafId = requestAnimationFrame(tick);
    else rafId = 0;
  }

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || window.innerWidth < 960) {
      el.classList.remove('is-visible');
      return;
    }
    const target = e.target;
    const overText = target instanceof Element && Boolean(target.closest('input, textarea, select'));
    const overInteractive = !overText && target instanceof Element && Boolean(target.closest('a, button, [role="tab"], .work-stack, .tier-card'));
    if (!visible) {
      visible = true;
      rx = e.clientX; ry = e.clientY;
      document.documentElement.classList.add('has-custom-cursor');
    }
    tx = e.clientX; ty = e.clientY;
    el.classList.toggle('is-visible', !overText);
    el.classList.toggle('is-hover', overInteractive);
    if (!rafId) rafId = requestAnimationFrame(tick);
  }, { passive: true });

  window.addEventListener('touchstart', () => el.classList.remove('is-visible'), { passive: true });
  document.documentElement.addEventListener('pointerleave', () => {
    visible = false;
    el.classList.remove('is-visible');
    document.documentElement.classList.remove('has-custom-cursor');
  });
}

function initSoundToggle() {
  const btns = document.querySelectorAll('[data-sound-toggle]');
  btns.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const enabled = await audio.toggle();
      btns.forEach((b) => {
        b.classList.toggle('is-on', enabled);
        b.setAttribute('aria-pressed', String(enabled));
        const st = b.querySelector('[data-sound-state]');
        if (st) st.textContent = enabled ? 'ON' : 'OFF';
      });
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const scroller = initSmoothScroll();
  const { openCaseModal, openBriefModal } = initOverlays();
  const apertureReel = initApertureReel(document.getElementById('aperture-reel-canvas'));
  initWorksGallery(openCaseModal, scroller);
  initStudioTiers(openBriefModal);
  hydrateRollingButtons();
  initStudioClocks();
  initPolarityAndChapterRail();
  initManifestoStage(apertureReel);
  initAboutWordScrub();
  initApproachStage();
  initFlowStage(scroller);
  initMagneticAndHanko();
  initScrollReveals();
  initCustomCursor();
  initSoundToggle();
  initApproachPetals(document.getElementById('approach-petals-canvas'));
  initHeroShader(document.getElementById('hero-webgl'));
  initEmberBurn(document.getElementById('ember-webgl'), document.getElementById('conviction'));
  initFooterSmoke(document.getElementById('footer-canvas'));
  runPreloader();
});
