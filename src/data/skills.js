export const SKILL_CATEGORIES = [
  'All',
  'Frontend',
  'Backend & Data',
  'Mobile',
  'Tools',
];

export const CAPABILITY_GROUPS = [
  {
    id: 'frontend',
    category: 'Frontend',
    description: 'Responsive interfaces, design systems, and crisp motion.',
    skills: [
      { name: 'React', level: 'Primary' },
      { name: 'Tailwind CSS', level: 'Primary' },
      { name: 'JavaScript (ES6+)', level: 'Core' },
      { name: 'HTML5 & CSS3', level: 'Core' },
      { name: 'Bootstrap', level: 'Core' },
      { name: 'Responsive UI', level: 'Core' },
    ],
  },
  {
    id: 'backend',
    category: 'Backend & Data',
    description: 'Structured APIs, authentication, and relational schemas.',
    skills: [
      { name: 'PHP', level: 'Core' },
      { name: 'MySQL', level: 'Core' },
      { name: 'Node.js', level: 'Growing' },
      { name: 'REST APIs', level: 'Core' },
      { name: 'SQLite', level: 'Core' },
      { name: 'CRUD Architecture', level: 'Core' },
    ],
  },
  {
    id: 'mobile',
    category: 'Mobile',
    description: 'Mobile-first layouts and native Android foundations.',
    skills: [
      { name: 'Java (Certiport)', level: 'Certified' },
      { name: 'Android XML', level: 'Core' },
      { name: 'Mobile-First UX', level: 'Primary' },
      { name: 'PWA Patterns', level: 'Growing' },
    ],
  },
  {
    id: 'tools',
    category: 'Tools',
    description: 'Design-to-code workflow, versioning, and prototyping.',
    skills: [
      { name: 'Figma', level: 'Primary' },
      { name: 'Git & GitHub', level: 'Core' },
      { name: 'Vite', level: 'Core' },
      { name: 'VS Code', level: 'Core' },
      { name: 'Canva', level: 'Certified' },
    ],
  },
];
