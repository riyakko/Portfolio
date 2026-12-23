/**
 * Featured portfolio projects.
 * Swap in your final URLs, screenshots (in /public/images/), and architecture notes here.
 *
 * Categories supported by the FilterBar:
 * - 'All'
 * - 'Web & Mobile'
 * - 'Full-Stack'
 * - 'Freelance/UI'
 */

export const PROJECT_CATEGORIES = [
  'All',
  'Web & Mobile',
  'Full-Stack',
  'Freelance/UI',
];

export const PROJECTS = [
  {
    id: 'tinigbayan',
    title: 'TinigBayan',
    summary: 'Civic reporting & community feedback platform built for transparent local triage.',
    categories: ['Web & Mobile', 'Full-Stack'],
    primaryCategory: 'Web & Mobile',
    tags: ['React', 'Tailwind CSS', 'REST API'],
    stack: ['React', 'Tailwind CSS', 'Node.js', 'MySQL', 'REST API'],
    role: 'Full-Stack Developer & Product Designer',
    impact: 'Streamlines resident reporting and status transparency without manual follow-ups.',
    year: '2025',
    image: '/images/tinigbayan-preview.svg',
    architecture:
      'Modular client-server architecture separating citizen submission flows from barangay/LGU moderation queues. Designed with optimistic UI updates, structured ticket states, and mobile-first form validation for low-bandwidth access.',
    highlights: [
      'Guided multi-step incident submission with photo evidence and category tagging.',
      'Real-time status timeline so residents can track resolution progress without follow-up calls.',
      'Role-based moderation dashboard with priority filtering and audit logs.',
    ],
    liveUrl: '', // Add your deployed TinigBayan URL when ready
    repoUrl: 'https://github.com/riyakko',
  },
  {
    id: 'millies-munchies',
    title: "Millie's Munchies",
    summary: 'Cozy-modern bakery storefront and streamlined product ordering platform.',
    categories: ['Freelance/UI', 'Full-Stack'],
    primaryCategory: 'Freelance/UI',
    tags: ['JavaScript', 'UI Design', 'Storefront'],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI', 'Brand System'],
    role: 'Front-End Developer & Brand Designer',
    impact: 'Gave a local bakery a cohesive digital storefront for browsing and direct orders.',
    year: '2025',
    image: '/images/BRAND LOGO.png',
    imageFit: 'contain',
    architecture:
      'Lightweight storefront engineered for fast first-contentful paint and zero-friction mobile browsing. Combines a cohesive visual identity with clear menu hierarchy and direct inquiry/order triggers.',
    highlights: [
      'Crafted brand logo, typography hierarchy, and cohesive social media collateral.',
      'Structured product showcase with clear pricing and mobile-friendly call-to-action flows.',
      'Elevated the bakery’s online credibility for organic customer discovery.',
    ],
    liveUrl: 'https://milliesmunchies.xo.je/',
    repoUrl: 'https://github.com/riyakko',
  },
  {
    id: 'dine-prime',
    title: 'Dine Prime',
    summary: 'Modern restaurant reservation and digital dining experience for mobile and web.',
    categories: ['Web & Mobile', 'Freelance/UI'],
    primaryCategory: 'Web & Mobile',
    tags: ['React', 'UI/UX', 'Mobile-First'],
    stack: ['React', 'Tailwind CSS', 'Figma', 'Firebase / REST'],
    role: 'UI/UX Designer & Front-End Developer',
    impact: 'Cuts table booking down to a focused 3-step mobile flow with instant menu browsing.',
    year: '2025',
    image: '/images/dine-prime-preview.svg',
    architecture:
      'Component-driven reservation flow built around instant availability checks, curated menu previews, and clean state transitions between browsing, party selection, and booking confirmation.',
    highlights: [
      'Streamlined 3-step table booking flow minimizing form fatigue on mobile screens.',
      'Filterable digital menu with dietary tags and high-contrast typography.',
      'Reusable design tokens and interactive Figma prototype aligned 1:1 with code.',
    ],
    liveUrl: '', // Add your deployed Dine Prime URL when ready
    repoUrl: 'https://github.com/riyakko',
  },
  {
    id: 'cargoconnect',
    title: 'CargoConnect',
    summary: 'Logistics service platform with shipment booking, tracking, and manifest views.',
    categories: ['Full-Stack', 'Freelance/UI'],
    primaryCategory: 'Full-Stack',
    tags: ['PHP', 'MySQL', 'Bootstrap'],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'PHP', 'MySQL'],
    role: 'Front-End Developer & System Designer',
    impact: 'Established a credible online presence and centralized shipment booking workflows.',
    year: '2024',
    image: '/images/CARGO CONNECT.png',
    architecture:
      'Server-rendered PHP and MySQL application pairing a conversion-focused marketing front end with operational modules for shipment booking, manifest records, and status tracking.',
    highlights: [
      'Built responsive service showcase and lead-capture inquiry flow.',
      'Structured relational database schema for bookings, manifests, and shipment updates.',
      'Delivered a credible digital presence for a growing logistics operation.',
    ],
    liveUrl: 'http://cargoconnect.atwebpages.com/',
    repoUrl: 'https://github.com/riyakko',
  },
  {
    id: 'iskonek',
    title: 'ISKOnek',
    summary: 'Centralized student records, authentication, and enrollment management system.',
    categories: ['Full-Stack'],
    primaryCategory: 'Full-Stack',
    tags: ['PHP', 'MySQL', 'CRUD'],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'MySQL'],
    role: 'Full-Stack Developer',
    impact: 'Centralized student records and replaced manual enrollment tracking steps.',
    year: '2024',
    image: '/images/ISKONEK.png',
    architecture:
      'Full-stack MVC-inspired web application with session-based authentication, normalized MySQL tables for student profiles and enrollment records, and a unified administrative dashboard.',
    highlights: [
      'Replaced repetitive manual record tracking with validated CRUD workflows.',
      'Implemented role-aware login authentication and student self-service views.',
      'Designed clean tabular layouts for fast scanning of enrollment data.',
    ],
    liveUrl: '',
    repoUrl: 'https://github.com/riyakko',
  },
  {
    id: 'growbit',
    title: 'GrowBit',
    summary: 'Habit tracking and goal-setting app with visual progress dashboards.',
    categories: ['Web & Mobile'],
    primaryCategory: 'Web & Mobile',
    tags: ['Java', 'XML', 'MySQL'],
    stack: ['Java', 'XML', 'PHP', 'MySQL'],
    role: 'Lead Developer',
    impact: 'Turned daily habit logs into clear streak visuals and actionable profile goals.',
    year: '2024',
    image: '/images/GROWBIT.jpg',
    architecture:
      'Android/Java client paired with a PHP & MySQL persistence layer. Organizes daily check-ins, streak calculations, and profile goals into clear, low-friction visual summaries.',
    highlights: [
      'Led team task breakdown, UI implementation, and backend integration.',
      'Built user profile management and daily habit streak tracking.',
      'Translated raw completion logs into motivating progress visualizations.',
    ],
    liveUrl: '',
    repoUrl: 'https://github.com/riyakko',
  },
];
