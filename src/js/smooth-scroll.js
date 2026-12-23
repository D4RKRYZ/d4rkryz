/**
 * D4RKRYZ — Lightweight Inertial Smooth Wheel Scroll Engine
 * Smooths discrete desktop mouse-wheel notches into silky 60/120fps sub-pixel motion
 * while yielding seamlessly to native touch scrolling, scrollbar dragging, keyboard
 * navigation, and locked modals.
 */

export function initSmoothScroll() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  if (reduced || !finePointer) {
    return {
      scrollTo(y) {
        window.scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
      },
      destroy() {}
    };
  }

  document.documentElement.style.scrollBehavior = 'auto';

  let currentY = window.scrollY;
  let targetY = currentY;
  let rafId = 0;
  let lastNow = performance.now();
  let isAnimating = false;

  function maxScroll() {
    return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  }

  function clamp(v) {
    return Math.max(0, Math.min(maxScroll(), v));
  }

  function stop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    isAnimating = false;
  }

  function tick(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
    lastNow = now;

    // Exponential dt-normalized smoothing (independent of 60Hz / 120Hz / 144Hz display)
    const alpha = 1 - Math.exp(-dt * 11.5);
    currentY += (targetY - currentY) * alpha;

    if (Math.abs(targetY - currentY) < 0.35) {
      currentY = targetY;
      window.scrollTo({ top: currentY, left: 0, behavior: 'instant' });
      stop();
      return;
    }

    window.scrollTo({ top: currentY, left: 0, behavior: 'instant' });
    rafId = requestAnimationFrame(tick);
  }

  function start() {
    if (!rafId) {
      isAnimating = true;
      lastNow = performance.now();
      rafId = requestAnimationFrame(tick);
    }
  }

  const ac = new AbortController();

  window.addEventListener(
    'wheel',
    (e) => {
      // Allow native scrolling inside open modals, overlays, or horizontal/zoom gestures
      if (document.body.classList.contains('modal-open') || e.ctrlKey || e.metaKey) return;
      if (e.target instanceof Element && e.target.closest('.modal-panel, .menu-overlay, pre')) {
        return;
      }

      // Normalize deltaMode (pixels vs lines vs pages)
      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 32;
      else if (e.deltaMode === 2) delta *= window.innerHeight;

      // Trackpad micro-deltas already feel native; gently smooth wheel & trackpad alike
      e.preventDefault();
      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = currentY;
      }
      targetY = clamp(targetY + delta * 0.92);
      start();
    },
    { passive: false, signal: ac.signal }
  );

  // Sync cleanly if user drags scrollbar or uses keyboard PageDown/Home/End
  window.addEventListener(
    'scroll',
    () => {
      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = currentY;
      }
    },
    { passive: true, signal: ac.signal }
  );

  window.addEventListener(
    'keydown',
    (e) => {
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(e.key)) {
        stop();
        currentY = window.scrollY;
        targetY = currentY;
      }
    },
    { passive: true, signal: ac.signal }
  );

  window.addEventListener(
    'pointerdown',
    () => {
      if (isAnimating) {
        stop();
        currentY = window.scrollY;
        targetY = currentY;
      }
    },
    { passive: true, signal: ac.signal }
  );

  // Smooth anchor links with fixed-header breathing offset
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener(
      'click',
      (e) => {
        const href = link.getAttribute('href');
        if (!href || href === '#') return;
        const targetEl = document.querySelector(href);
        if (!targetEl) return;
        e.preventDefault();
        const headerOffset = href === '#hero' || href === '#forge' ? 0 : 88;
        currentY = window.scrollY;
        targetY = clamp(targetEl.getBoundingClientRect().top + window.scrollY - headerOffset);
        start();
      },
      { signal: ac.signal }
    );
  });

  return {
    scrollTo(y) {
      currentY = window.scrollY;
      targetY = clamp(y);
      start();
    },
    destroy() {
      stop();
      ac.abort();
    }
  };
}
