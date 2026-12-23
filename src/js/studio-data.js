/**
 * D4RKRYZ v8 — 100% Website-Building Focused Studio Data
 * Every showcase, live build layer, process step, and package directly demonstrates
 * how D4RKRYZ designs, animates, and ships high-converting websites.
 */

export const BUILD_LAYERS = [
  {
    id: 'structure',
    code: '01',
    jp: '構造設計',
    label: 'UX & STRUCTURE',
    headline: 'Built to convert in 3 seconds.',
    summary: 'Clear page hierarchy, responsive grids, and unmistakable visual focus.',
    metrics: [
      { k: 'GRID', v: '12-COL FLUID' },
      { k: 'CLARITY', v: '< 3s SCAN' },
      { k: 'MOBILE', v: 'FIRST-CLASS' }
    ],
    previewMode: 'wireframe'
  },
  {
    id: 'design',
    code: '02',
    jp: '意匠と動き',
    label: 'CRAFT & MOTION',
    headline: 'Custom design & 120fps motion.',
    summary: 'Bespoke typography, scroll choreography, and real-time GPU shaders.',
    metrics: [
      { k: 'MOTION', v: '60–120 FPS' },
      { k: 'SYSTEM', v: 'BESPOKE UI' },
      { k: 'TEMPLATES', v: 'ZERO' }
    ],
    previewMode: 'styled'
  },
  {
    id: 'edge',
    code: '03',
    jp: '最速公開',
    label: 'CODE & LAUNCH',
    headline: 'Sub-second global edge speed.',
    summary: 'Hand-coded HTML/CSS/JS on Cloudflare Workers—you own 100% of the repo.',
    metrics: [
      { k: 'LOAD', v: '< 0.8 SEC' },
      { k: 'OWNERSHIP', v: '100% GIT' },
      { k: 'RETAINERS', v: 'NONE' }
    ],
    previewMode: 'live'
  }
];

export const WEBSITE_WORKS = [
  {
    id: 'kuro-storefront',
    index: '01',
    total: '04',
    type: 'E-COMMERCE WEBSITE',
    title: 'KURO ATELIER',
    tagline: 'Luxury storefront engineered for instant checkout.',
    image: './assets/images/work-kuro.jpg',
    backA: './assets/images/editorial-monolith.jpg',
    backB: './assets/images/editorial-halftone.jpg',
    harmonize: false,
    url: 'kuroatelier.jp',
    uiBadge: 'E-COMMERCE FLAGSHIP',
    uiHeadline: 'STILLNESS IN STONE.',
    uiMetric: '0.4s LOAD · +62% CONV',
    stack: ['Custom Storefront', 'Scroll Choreography', 'Cloudflare Edge'],
    packagePreset: 'FULL WEBSITE · $4,400',
    breakdown: [
      { label: 'WHAT WE BUILT', text: 'Bespoke luxury e-commerce site with fluid product storytelling and zero layout shift.' },
      { label: 'ANIMATION CRAFT', text: 'Smooth scroll-linked gallery pacing and tactile hover states across desktop & mobile.' },
      { label: 'PERFORMANCE', text: 'Sub-second global load speed without heavy Shopify or WordPress theme bloat.' }
    ]
  },
  {
    id: 'velox-launch',
    index: '02',
    total: '04',
    type: 'PRODUCT LAUNCH WEBSITE',
    title: 'VELOX STUDIO',
    tagline: 'High-impact launch page built for waitlist momentum.',
    image: './assets/images/work-velox.jpg',
    backA: './assets/images/sumi-katana.jpg',
    backB: './assets/images/work-aether.jpg',
    harmonize: true,
    url: 'velox.design',
    uiBadge: 'PRODUCT REVEAL',
    uiHeadline: 'SILENT VELOCITY.',
    uiMetric: '120 FPS · ZERO VIDEO LAG',
    stack: ['WebGL Hero', 'Interactive Specs', 'Edge Launch'],
    packagePreset: 'CUSTOM FLAGSHIP · $8,500+',
    breakdown: [
      { label: 'WHAT WE BUILT', text: 'Interactive launch flagship designed to turn first-time visitors into waitlist leads.' },
      { label: 'ANIMATION CRAFT', text: 'Custom GLSL lighting shaders and crisp kinetic typography instead of heavy MP4 files.' },
      { label: 'PERFORMANCE', text: 'Instant first paint globally on mobile networks and modern desktop GPUs.' }
    ]
  },
  {
    id: 'aether-web',
    index: '03',
    total: '04',
    type: 'HARDWARE & SAAS WEBSITE',
    title: 'AETHER AUDIO',
    tagline: 'Interactive product showcase with tactile clarity.',
    image: './assets/images/work-aether.jpg',
    backA: './assets/images/editorial-halftone.jpg',
    backB: './assets/images/work-kuro.jpg',
    harmonize: false,
    url: 'aether.audio',
    uiBadge: 'PRODUCT PLATFORM',
    uiHeadline: 'PRECISION HARDWARE.',
    uiMetric: '100 LIGHTHOUSE · MOBILE',
    stack: ['Interactive UI', 'Design System', 'Static Edge'],
    packagePreset: 'FULL WEBSITE · $4,400',
    breakdown: [
      { label: 'WHAT WE BUILT', text: 'Clean product showcase uniting industrial visual polish with direct pre-order flow.' },
      { label: 'ANIMATION CRAFT', text: 'Restrained micro-interactions and responsive component transitions.' },
      { label: 'PERFORMANCE', text: 'Zero framework bloat with complete semantic SEO and keyboard accessibility.' }
    ]
  },
  {
    id: 'nocturne-site',
    index: '04',
    total: '04',
    type: 'BRAND & PORTFOLIO WEBSITE',
    title: 'NOCTURNE STUDIO',
    tagline: 'Editorial architecture site built to command authority.',
    image: './assets/images/work-nocturne.jpg',
    backA: './assets/images/editorial-monolith.jpg',
    backB: './assets/images/sumi-katana.jpg',
    harmonize: true,
    url: 'nocturne.arch',
    uiBadge: 'EDITORIAL FLAGSHIP',
    uiHeadline: 'FORM & SPACE.',
    uiMetric: 'SUB-SECOND · 100% GIT',
    stack: ['Editorial Grid', 'Dual Polarity', 'Zero CMS Tax'],
    packagePreset: 'FULL WEBSITE · $4,400',
    breakdown: [
      { label: 'WHAT WE BUILT', text: 'Gallery-grade agency & archive website built around Swiss grids and negative space.' },
      { label: 'ANIMATION CRAFT', text: 'Fluid page-to-page visual blends and effortless mobile reading choreography.' },
      { label: 'PERFORMANCE', text: 'Deployed globally on Cloudflare Workers with full client repository ownership.' }
    ]
  }
];

export const BUILD_STEPS = [
  {
    index: '01',
    total: '04',
    jp: '戦略と設計',
    title: 'WIREFRAME & STRATEGY',
    desc: 'We map your pages, sharpen your offer, and structure the site to convert.',
    camera: { rotX: 0.34, rotY: 0.22, radiusScale: 0.88, vortexSpeed: 0.65, laserTilt: -0.09 }
  },
  {
    index: '02',
    total: '04',
    jp: 'デザイン設計',
    title: 'CUSTOM VISUAL DESIGN',
    desc: 'Bespoke typography, Japanese editorial poise, and responsive desktop + mobile UI.',
    camera: { rotX: 0.62, rotY: 0.88, radiusScale: 1.0, vortexSpeed: 0.95, laserTilt: 0.04 }
  },
  {
    index: '03',
    total: '04',
    jp: 'アニメーション実装',
    title: 'MOTION & CLEAN CODE',
    desc: 'Hand-coded animations, WebGL shaders, and silky 60–120fps scroll physics.',
    camera: { rotX: 0.84, rotY: 1.55, radiusScale: 1.12, vortexSpeed: 1.3, laserTilt: -0.04 }
  },
  {
    index: '04',
    total: '04',
    jp: '公開と納品',
    title: 'EDGE LAUNCH & HANDOVER',
    desc: 'Live on your domain via Cloudflare edge with 100% GitHub repository ownership.',
    camera: { rotX: 0.48, rotY: 2.35, radiusScale: 1.04, vortexSpeed: 1.05, laserTilt: 0.08 }
  }
];

export const WEBSITE_PACKAGES = [
  {
    id: 'landing',
    code: '01',
    name: 'LANDING PAGE',
    preset: 'LANDING PAGE · $1,850',
    tag: 'FAST LAUNCH',
    timeline: '1–2 WEEKS',
    featured: false,
    prices: { USD: '$1,850', GBP: '£1,490', EUR: '€1,690' },
    deliverables: [
      'Custom single-page website',
      'Bespoke motion & WebGL hero',
      'Desktop + mobile optimization',
      'SEO setup & Cloudflare launch'
    ]
  },
  {
    id: 'flagship',
    code: '02',
    name: 'FULL WEBSITE',
    preset: 'FULL WEBSITE · $4,400',
    tag: 'MOST POPULAR',
    timeline: '3–5 WEEKS',
    featured: true,
    prices: { USD: '$4,400', GBP: '£3,490', EUR: '€3,990' },
    deliverables: [
      'Complete brand flagship website',
      'Custom animations & interactive UI',
      'Horizontal galleries & case modals',
      '100% Git ownership · Zero retainers'
    ]
  },
  {
    id: 'custom',
    code: '03',
    name: 'CUSTOM FLAGSHIP',
    preset: 'CUSTOM FLAGSHIP · $8,500+',
    tag: 'BESPOKE 3D',
    timeline: '5–9 WEEKS',
    featured: false,
    prices: { USD: '$8,500+', GBP: '£6,800+', EUR: '€7,900+' },
    deliverables: [
      'Full visual identity + 3D WebGL',
      'Interactive showcases & web apps',
      'Full redesign & speed migration',
      'Direct senior design-engineering'
    ]
  }
];
