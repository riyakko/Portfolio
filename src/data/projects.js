/**
 * Featured projects for the interactive scattered card deck.
 * Easily swap links, screenshots (in /public/images/), or copy here.
 */

export const PROJECTS = [
  {
    id: 'tinigbayan',
    cardNumber: '01',
    title: 'TinigBayan',
    category: 'Web & Android App',
    summary: 'Real-time Tagalog & Bisaya translation app for web and Android.',
    role: 'Full-Stack & Mobile Developer · UI Designer',
    year: '2025',
    image: '/images/tinigbayan-preview.svg',
    description:
      'A cross-platform communication tool designed to bridge everyday Tagalog and Bisaya conversations across web and Android with instant translation and clean, accessible typography.',
    problem:
      'Regional language barriers in everyday community, travel, and school conversations often lack fast, locally tuned translation tools that work smoothly on mobile devices.',
    solution:
      'Built a lightweight Web & Android experience with quick speech/text input, clear side-by-side translation cards, saved phrase history, and an uncluttered mobile-first interface.',
    stack: ['React.js', 'Flutter', 'Dart', 'Tailwind CSS', 'Firebase'],
    features: [
      'Real-time bidirectional Tagalog ↔ Bisaya text translation with instant swap.',
      'Clean phrasebook & recent history for quick offline-friendly recall.',
      'Consistent, high-contrast UI tailored for one-handed Android and desktop web use.',
    ],
    liveUrl: '', // Add live URL when deployed
    repoUrl: 'https://github.com/riyakko',
    // Organic scattered pile layout (rotation deg, x/y px offset)
    scatter: { rotate: -11, x: -72, y: 14 },
  },
  {
    id: 'millies-munchies',
    cardNumber: '02',
    title: "Millie's Munchies",
    category: 'Cross-Platform System',
    summary: 'Cross-platform ordering, checkout & inventory management system.',
    role: 'Front-End Developer & Brand Designer',
    year: '2025',
    image: '/images/BRAND LOGO.png',
    imageFit: 'contain',
    description:
      'A cozy-modern bakery platform combining a welcoming customer storefront with structured checkout flows and real-time product & stock tracking.',
    problem:
      'Manual DM ordering led to slow customer responses, missed customizations, and difficulty keeping track of daily baked inventory.',
    solution:
      'Designed and built an inviting storefront with clear menu categorization, guided checkout steps, and structured inventory visibility so customers order effortlessly.',
    stack: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'Figma'],
    features: [
      'Customer-friendly product catalog with clear pricing and mobile-first checkout flow.',
      'Inventory status tracking to prevent overselling limited daily batches.',
      'Cohesive brand identity, logo design, and responsive landing presentation.',
    ],
    liveUrl: 'https://milliesmunchies.xo.je/',
    repoUrl: 'https://github.com/riyakko',
    scatter: { rotate: -3.5, x: -22, y: -12 },
  },
  {
    id: 'parallax',
    cardNumber: '03',
    title: 'Parallax',
    category: 'Interactive Web UI',
    summary: 'Scroll-driven parallax storytelling experience with layered depth motion.',
    role: 'Front-End Developer & UI Designer',
    year: '2025',
    image: '/images/parallax-preview.svg',
    description:
      'An interactive, scroll-choreographed web experience featuring multi-layered depth planes, smooth GPU-composited transitions, and crisp editorial typography.',
    problem:
      'Static marketing and showcase pages often struggle to hold visitor attention or guide the eye smoothly through visual storytelling sections.',
    solution:
      'Built a responsive parallax interface using layered depth speeds, clean typography hierarchy, and smooth scroll-linked transforms that remain lightweight and respect reduced-motion preferences.',
    stack: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Tailwind CSS', 'Vite'],
    features: [
      'Multi-plane depth scrolling with smooth GPU-accelerated transforms.',
      'Responsive layout breakpoints that adapt gracefully on mobile and desktop.',
      'Accessible motion handling that respects prefers-reduced-motion settings.',
    ],
    liveUrl: '', // Add live URL when deployed
    repoUrl: 'https://github.com/riyakko',
    scatter: { rotate: 4.5, x: 28, y: -6 },
  },
  {
    id: 'interactive-3d-web',
    cardNumber: '04',
    title: 'Interactive 3D Web Experiences',
    category: 'Creative Web · 3D',
    summary: 'Interactive React + Three.js scenes, spatial UI, and WebGL experiments.',
    role: 'Creative Front-End Developer',
    year: '2025',
    image: '/images/threejs-preview.svg',
    description:
      'A curated collection of interactive 3D web prototypes exploring lighting, camera choreography, shader materials, and responsive WebGL performance inside React.',
    problem:
      'Many 3D web demos sacrifice usability and frame rate for visual novelty, resulting in sluggish mobile experiences and unclear navigation.',
    solution:
      'Engineered lightweight React + Three.js scenes using instanced geometry, restrained camera controls, and graceful fallbacks for reduced-motion users.',
    stack: ['React.js', 'Three.js', 'Vite', 'Tailwind CSS', 'Vercel'],
    features: [
      'Smooth 60fps interactive WebGL canvases integrated with React state.',
      'Orbit, hover, and scroll-linked camera transitions with clamped performance budgets.',
      'Clean UI overlays and responsive canvas resizing across viewports.',
    ],
    liveUrl: '', // Add live URL when deployed
    repoUrl: 'https://github.com/riyakko',
    scatter: { rotate: 12, x: 76, y: 18 },
  },
];
