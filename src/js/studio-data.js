/**
 * D4RKRYZ — Japanese Cybertech Studio Data
 * 100% Original Flagships, Blueprint Lab Modes, Blade Precision Pillars,
 * 3D Cyber-Tsuba Forge Phases, and Transparent Cybertech Scopes.
 */

export const ARMORY_WORKS = [
  {
    id: 'kurogane-robotics',
    code: '01',
    client: 'KUROGANE ROBOTICS',
    jpTag: '黒鉄ロボティクス',
    category: 'ROBOTICS FLAGSHIP / INTERACTIVE WEBGL',
    headline: 'Precision telemetry interface for next-generation Kyoto cybernetics.',
    summary:
      'Designed and engineered an interactive hardware showcase uniting dark carbon aesthetics, real-time actuator telemetry, and razor-fast technical documentation.',
    image: './assets/images/work-kurogane.jpg',
    year: '2026',
    urlLabel: 'kurogane.jp',
    uiHeadline: 'PRECISION IN EVERY AXIS.',
    uiBadge: 'SERIES IX · BIO-ACTUATOR',
    uiStatA: { label: 'LATENCY', val: '0.4ms' },
    uiStatB: { label: 'TORQUE', val: '184 Nm' },
    stack: ['WebGL Shaders', 'Interactive CAD Spec', 'Edge Static HTML', 'Zero Bloat'],
    scopePreset: 'KATANA · Full Flagship',
    dossier: [
      {
        label: '01 · OBJECTIVE',
        text: 'Position an advanced robotics engineering team with the visual authority of a flagship consumer hardware launch—clear enough for investors, deep enough for engineers.'
      },
      {
        label: '02 · DESIGN SYSTEM',
        text: 'Forged an obsidian-steel design language using chamfered titanium framing, electric cyan focus beams, and interactive viewport switching between visual story and CAD specs.'
      },
      {
        label: '03 · PERFORMANCE',
        text: 'Delivered zero-framework-bloat edge architecture running locked at 60–120fps with full keyboard accessibility and complete repository ownership.'
      }
    ]
  },
  {
    id: 'raijin-mobility',
    code: '02',
    client: 'RAIJIN MOBILITY',
    jpTag: '雷神モビリティ',
    category: 'ELECTRIC HYPERBIKE / LAUNCH EXPERIENCE',
    headline: 'Aerodynamic obsidian steel sliced by electric cyan & violet light.',
    summary:
      'A high-velocity product reveal flagship built for an autonomous electric motorcycle studio—combining interactive spec inspection with effortless reservation flow.',
    image: './assets/images/work-raijin.jpg',
    year: '2026',
    urlLabel: 'raijin.moto',
    uiHeadline: 'SILENT VELOCITY. ZERO DRAG.',
    uiBadge: 'MK-IV · ELECTRIC HYPERBIKE',
    uiStatA: { label: '0–100 KM/H', val: '2.1s' },
    uiStatB: { label: 'RANGE', val: '420 km' },
    stack: ['Kinetic UI', 'Custom GLSL', 'Instant Reservation Flow', 'Cloudflare Edge'],
    scopePreset: 'OVERDRIVE · Custom WebGL',
    dossier: [
      {
        label: '01 · OBJECTIVE',
        text: 'Create an unmistakable digital unveiling that builds collector waitlist momentum without sluggish multi-megabyte video autoplays.'
      },
      {
        label: '02 · DESIGN SYSTEM',
        text: 'Structured around dramatic dark-tunnel rim lighting, sharp angular chamfers, dual-color plasma highlights, and tactile interactive range/performance cards.'
      },
      {
        label: '03 · PERFORMANCE',
        text: 'Sub-second global first paint on mobile and desktop while preserving smooth GPU-accelerated interactions across modern browsers.'
      }
    ]
  },
  {
    id: 'kaguya-acoustics',
    code: '03',
    client: 'KAGUYA ACOUSTICS',
    jpTag: 'かぐや音響',
    category: 'SPATIAL HARDWARE / GENERATIVE WEB AUDIO',
    headline: 'Milled titanium sound synthesis translated into a living web instrument.',
    summary:
      'Crafted an interactive flagship showroom with browser-synthesized Web Audio resonance, optical sapphire refraction motifs, and frictionless direct pre-orders.',
    image: './assets/images/work-kaguya.jpg',
    year: '2026',
    urlLabel: 'kaguya.audio',
    uiHeadline: 'RESONANCE SCULPTED IN GLASS.',
    uiBadge: 'PRISM-01 · SPATIAL SYNTH',
    uiStatA: { label: 'ENGINE', val: '64-BIT' },
    uiStatB: { label: 'DYNAMIC', val: '132 dB' },
    stack: ['Web Audio API', 'Chamfered UI Kit', 'Interactive Spec Matrix', 'Global CDN'],
    scopePreset: 'KATANA · Full Flagship',
    dossier: [
      {
        label: '01 · OBJECTIVE',
        text: 'Let musicians and industrial design collectors feel the precision of machined gunmetal and optical prism glass directly inside the browser.'
      },
      {
        label: '02 · DESIGN SYSTEM',
        text: 'Paired crisp monospace acoustic telemetry with cyan-violet optical glass accents, interactive spec layers, and restrained motion choreography.'
      },
      {
        label: '03 · PERFORMANCE',
        text: 'Zero external audio file overhead—sound synthesis runs natively in the Web Audio API alongside static edge delivery.'
      }
    ]
  }
];

export const BLUEPRINT_MODES = [
  {
    id: 'architecture',
    code: '01',
    label: 'ARCHITECTURE',
    jp: '構造設計',
    title: 'Sharp hierarchy before a single shader renders.',
    body: 'Every D4RKRYZ build starts as a precision structural blueprint. We map positioning, conversion flow, and responsive visual geometry so visitors immediately grasp why your brand leads its category.',
    specs: ['Information Architecture', 'Conversion Wireframing', 'Bespoke Token Systems', 'Editorial Copy Strategy']
  },
  {
    id: 'kinetics',
    code: '02',
    label: 'KINETICS & UI',
    jp: '光学モーション',
    title: 'Fluid 60–120fps motion with blade-like restraint.',
    body: 'We pair futuristic Japanese cybertech silhouettes, crisp cyan/violet optical refraction, and inertial smooth scrolling with surgical discipline—every animation earns its place and respects reduced-motion preferences.',
    specs: ['Custom WebGL Shaders', 'Inertial Scroll Physics', 'Micro-Interaction Craft', 'Desktop & Mobile Parity']
  },
  {
    id: 'edge-core',
    code: '03',
    label: 'EDGE CORE',
    jp: '最速エッジ実装',
    title: 'Zero CMS bloat. Global sub-second execution.',
    body: 'We hand-craft portable, dependency-light code deployed straight to Cloudflare Workers global edge assets—giving you ironclad security headers, clean SEO schemas, and 100% ownership of your repository.',
    specs: ['Cloudflare Edge Deploy', 'Core Web Vitals Focus', 'WCAG Keyboard & Focus', '100% Git Ownership']
  }
];

export const BLADE_PILLARS = [
  {
    code: '01',
    kanji: '速',
    title: 'EDGE VELOCITY',
    desc: 'Sub-second global load times engineered on Cloudflare Workers static assets—zero bloated CMS layers.'
  },
  {
    code: '02',
    kanji: '刃',
    title: 'BESPOKE SILHOUETTE',
    desc: 'Custom art direction, angular cybertech geometry, and distinctive typography that never looks like a template.'
  },
  {
    code: '03',
    kanji: '光',
    title: 'REAL-TIME SHADERS',
    desc: 'Hand-written WebGL and Canvas graphics tuned for locked 60–120fps across desktop and mobile GPUs.'
  },
  {
    code: '04',
    kanji: '極',
    title: 'TOTAL OWNERSHIP',
    desc: 'Clean, portable Git repositories delivered straight to your account with zero mandatory studio retainers.'
  }
];

export const FORGE_PHASES = [
  {
    code: '01',
    total: '04',
    jp: '戦略と設計',
    title: 'RECON & ARCHITECTURE',
    desc: 'We dissect your market, sharpen your core proposition, and blueprint the exact page hierarchy and conversion triggers needed to stand apart.',
    camera: { rotX: 0.35, rotY: 0.25, scale: 0.88, speed: 0.65, tilt: -0.07 }
  },
  {
    code: '02',
    total: '04',
    jp: '視覚と体験',
    title: 'CYBER-UI & MOTION SYSTEM',
    desc: 'We forge your bespoke visual identity—color polarity, typographic rhythm, chamfered component geometry, and interactive prototype choreography.',
    camera: { rotX: 0.62, rotY: 1.0, scale: 1.0, speed: 0.95, tilt: 0.04 }
  },
  {
    code: '03',
    total: '04',
    jp: '実装と最適化',
    title: 'SHADER & EDGE ENGINEERING',
    desc: 'Every WebGL shader, inertial scroll curve, responsive breakpoint, and semantic SEO block is hand-coded and stress-tested for effortless smoothness.',
    camera: { rotX: 0.84, rotY: 1.75, scale: 1.1, speed: 1.25, tilt: -0.04 }
  },
  {
    code: '04',
    total: '04',
    jp: '公開と拡張',
    title: 'LAUNCH & EVOLUTION',
    desc: 'We deploy globally to Cloudflare edge, hand over your clean GitHub repository, and stay available whenever you are ready to expand new flagships.',
    camera: { rotX: 0.48, rotY: 2.55, scale: 1.02, speed: 0.9, tilt: 0.06 }
  }
];

export const CYBER_SCOPES = [
  {
    id: 'strike',
    code: '01',
    name: 'STRIKE',
    preset: 'STRIKE · Launch Page',
    tag: 'HIGH-VELOCITY LAUNCH',
    timeline: '1–2 WEEKS',
    featured: false,
    prices: { USD: '$1,850', GBP: '£1,490', EUR: '€1,690' },
    summary: 'A razor-sharp single-page flagship designed to turn cold traffic into immediate enquiries.',
    deliverables: [
      'Bespoke Cybertech art direction & type scale',
      'Custom WebGL or interactive Canvas centerpiece',
      'Inertial smooth motion + mobile optimization',
      'SEO metadata & Cloudflare Workers edge deploy'
    ]
  },
  {
    id: 'katana',
    code: '02',
    name: 'KATANA',
    preset: 'KATANA · Full Flagship',
    tag: 'SIGNATURE FLAGSHIP',
    timeline: '3–5 WEEKS',
    featured: true,
    prices: { USD: '$4,400', GBP: '£3,490', EUR: '€3,990' },
    summary: 'Our complete multi-section or multi-route brand flagship engineered to dominate your niche.',
    deliverables: [
      'Dual-polarity visual system & interactive Armory UI',
      'Custom GLSL shaders + 3D wireframe choreography',
      'Interactive case-study dossiers & Project Brief console',
      '100% clean GitHub repo ownership · Zero retainers'
    ]
  },
  {
    id: 'overdrive',
    code: '03',
    name: 'OVERDRIVE',
    preset: 'OVERDRIVE · Custom WebGL',
    tag: 'BESPOKE ARCHITECTURE',
    timeline: '5–9 WEEKS',
    featured: false,
    prices: { USD: '$8,500+', GBP: '£6,800+', EUR: '€7,900+' },
    summary: 'Category-defining spatial web flagships with bespoke 3D scenes, custom audio, or full redesigns.',
    deliverables: [
      'End-to-end brand identity + real-time 3D WebGL worlds',
      'Generative Web Audio synthesis & custom micro-UX',
      'Complete migration, redirects & performance tuning',
      'Direct senior design-engineering partnership'
    ]
  }
];
