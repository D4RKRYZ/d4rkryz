/**
 * D4RKRYZ v6 — Ultra-Minimal Japanese Cybertech Studio Data
 * Visual-first copy: crisp headlines, telemetry specs, zero filler prose.
 */

export const ARMORY_WORKS = [
  {
    id: 'kurogane-robotics',
    code: '01',
    client: 'KUROGANE',
    jpTag: '黒鉄ロボティクス',
    category: 'ROBOTICS · WEBGL',
    headline: 'Kyoto bio-actuator flagship & live CAD telemetry.',
    image: './assets/images/work-kurogane.jpg',
    year: '2026',
    urlLabel: 'kurogane.jp',
    uiHeadline: 'PRECISION IN EVERY AXIS.',
    uiBadge: 'SERIES IX · ACTUATOR',
    uiStatA: { label: 'LATENCY', val: '0.4ms' },
    uiStatB: { label: 'TORQUE', val: '184 Nm' },
    stack: ['WebGL', 'CAD Spec', 'Edge HTML'],
    scopePreset: 'KATANA · Flagship',
    dossier: [
      { label: '01 · GOAL', text: 'Flagship robotics launch built for engineers and investors.' },
      { label: '02 · CRAFT', text: 'Chamfered carbon UI, cyan beams, live spec switching.' },
      { label: '03 · SPEED', text: 'Locked 60–120fps static edge build with full Git ownership.' }
    ]
  },
  {
    id: 'raijin-mobility',
    code: '02',
    client: 'RAIJIN',
    jpTag: '雷神モビリティ',
    category: 'HYPERBIKE · LAUNCH',
    headline: 'Obsidian electric hyperbike reveal & instant reserve flow.',
    image: './assets/images/work-raijin.jpg',
    year: '2026',
    urlLabel: 'raijin.moto',
    uiHeadline: 'SILENT VELOCITY.',
    uiBadge: 'MK-IV · HYPERBIKE',
    uiStatA: { label: '0–100', val: '2.1s' },
    uiStatB: { label: 'RANGE', val: '420 km' },
    stack: ['GLSL', 'Kinetic UI', 'CF Edge'],
    scopePreset: 'OVERDRIVE · 3D WebGL',
    dossier: [
      { label: '01 · GOAL', text: 'High-impact electric launch without sluggish video bloat.' },
      { label: '02 · CRAFT', text: 'Dark-tunnel rim light, plasma highlights, tactile specs.' },
      { label: '03 · SPEED', text: 'Sub-second global first paint on desktop and mobile.' }
    ]
  },
  {
    id: 'kaguya-acoustics',
    code: '03',
    client: 'KAGUYA',
    jpTag: 'かぐや音響',
    category: 'SPATIAL · AUDIO',
    headline: 'Milled titanium synth translated into a live web instrument.',
    image: './assets/images/work-kaguya.jpg',
    year: '2026',
    urlLabel: 'kaguya.audio',
    uiHeadline: 'SCULPTED IN GLASS.',
    uiBadge: 'PRISM-01 · SYNTH',
    uiStatA: { label: 'ENGINE', val: '64-BIT' },
    uiStatB: { label: 'RANGE', val: '132 dB' },
    stack: ['Web Audio', 'Prism UI', 'Global CDN'],
    scopePreset: 'KATANA · Flagship',
    dossier: [
      { label: '01 · GOAL', text: 'Make machined titanium & glass feel tactile in-browser.' },
      { label: '02 · CRAFT', text: 'Cyan-violet prism accents and monospace acoustic telemetry.' },
      { label: '03 · SPEED', text: 'Pure native Web Audio API synthesis with zero MP3 bloat.' }
    ]
  }
];

export const BLUEPRINT_MODES = [
  {
    id: 'architecture',
    code: '01',
    label: 'ARCHITECTURE',
    jp: '構造設計',
    title: 'Sharp hierarchy first.',
    body: 'Positioning, grids, and instant clarity before a single shader renders.',
    specs: ['12-Col CAD Grid', 'Custom Type', 'Conversion Flow']
  },
  {
    id: 'kinetics',
    code: '02',
    label: 'KINETICS',
    jp: '光学モーション',
    title: 'Locked 120fps motion.',
    body: 'Custom GLSL shaders and inertial scroll physics with surgical restraint.',
    specs: ['Custom WebGL', 'Inertial Scroll', 'Reduced-Motion Ready']
  },
  {
    id: 'edge-core',
    code: '03',
    label: 'EDGE CORE',
    jp: '最速エッジ',
    title: 'Zero CMS bloat.',
    body: 'Hand-coded static edge builds deployed globally with 100% Git ownership.',
    specs: ['Cloudflare Edge', 'Sub-Second Paint', '100% Owned Repo']
  }
];

export const BLADE_PILLARS = [
  { code: '01', kanji: '速', title: 'EDGE VELOCITY', desc: 'Sub-second global Cloudflare builds.' },
  { code: '02', kanji: '刃', title: 'PURE SILHOUETTE', desc: 'Zero templates. Bespoke art direction.' },
  { code: '03', kanji: '光', title: 'LIVE SHADERS', desc: 'Locked 60–120fps GPU motion.' },
  { code: '04', kanji: '極', title: 'FULL OWNERSHIP', desc: 'Clean Git repo. Zero retainers.' }
];

export const FORGE_PHASES = [
  {
    code: '01',
    total: '04',
    jp: '戦略設計',
    title: 'ARCHITECTURE',
    desc: 'Sharp positioning, grid geometry, and conversion blueprint.',
    camera: { rotX: 0.35, rotY: 0.25, scale: 0.88, speed: 0.65, tilt: -0.07 }
  },
  {
    code: '02',
    total: '04',
    jp: '視覚体験',
    title: 'CYBER-UI & MOTION',
    desc: 'Bespoke polarity, chamfered systems, and interactive choreography.',
    camera: { rotX: 0.62, rotY: 1.0, scale: 1.0, speed: 0.95, tilt: 0.04 }
  },
  {
    code: '03',
    total: '04',
    jp: '高速実装',
    title: 'SHADER ENGINE',
    desc: 'Hand-coded WebGL, inertial scrolling, and mobile polish.',
    camera: { rotX: 0.84, rotY: 1.75, scale: 1.1, speed: 1.25, tilt: -0.04 }
  },
  {
    code: '04',
    total: '04',
    jp: '世界公開',
    title: 'EDGE LAUNCH',
    desc: 'Global Cloudflare deployment with complete GitHub handover.',
    camera: { rotX: 0.48, rotY: 2.55, scale: 1.02, speed: 0.9, tilt: 0.06 }
  }
];

export const CYBER_SCOPES = [
  {
    id: 'strike',
    code: '01',
    name: 'STRIKE',
    preset: 'STRIKE · Launch',
    tag: 'LAUNCH PAGE',
    timeline: '1–2 WEEKS',
    featured: false,
    prices: { USD: '$1,850', GBP: '£1,490', EUR: '€1,690' },
    deliverables: [
      'Single-page cybertech flagship',
      'Custom WebGL / Canvas hero',
      'Inertial scroll + mobile tuning',
      'Cloudflare edge deployment'
    ]
  },
  {
    id: 'katana',
    code: '02',
    name: 'KATANA',
    preset: 'KATANA · Flagship',
    tag: 'FULL FLAGSHIP',
    timeline: '3–5 WEEKS',
    featured: true,
    prices: { USD: '$4,400', GBP: '£3,490', EUR: '€3,990' },
    deliverables: [
      'Complete multi-stage flagship',
      'Interactive Armory & 3D scenes',
      'Custom GLSL + Web Audio synth',
      '100% GitHub repo ownership'
    ]
  },
  {
    id: 'overdrive',
    code: '03',
    name: 'OVERDRIVE',
    preset: 'OVERDRIVE · 3D WebGL',
    tag: 'BESPOKE 3D',
    timeline: '5–9 WEEKS',
    featured: false,
    prices: { USD: '$8,500+', GBP: '£6,800+', EUR: '€7,900+' },
    deliverables: [
      'Full identity + spatial 3D world',
      'Bespoke shaders & micro-UX',
      'Zero-downtime edge migration',
      'Direct senior build partner'
    ]
  }
];
