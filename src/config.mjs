// Everything you are likely to edit lives here. Re-render with `npm run render`.
export const USER = 'arshiaabadeh';

export const ABOUT = {
  name: 'Arshiya Abadeh',
  role: 'Full-Stack Web Developer',
  location: 'Sirjan, Iran',
  degree: 'B.Sc. Computer Engineering',
  school: 'Sirjan University of Technology',
  building: ['Full-Stack Web Apps', 'Custom React Platforms', 'AI Automation Pipelines'],
  stack: {
    Frontend: ['TypeScript', 'React', 'Next.js', 'Tailwind', 'Vite'],
    Backend: ['Node.js', 'NestJS', 'PostgreSQL', 'Prisma'],
  },
  environment: ['Linux VPS • Docker • Git', 'AI-Augmented Workflows'],
  status: 'ACTIVE',
};

// Language Universe order until public repos (this one excluded) contain 4+ languages.
// After that the daily sync sorts it by bytes of code and adds percentages.
export const LANGUAGE_FALLBACK = ['TypeScript', 'JavaScript', 'CSS', 'HTML', 'Python', 'SQL', 'PowerShell'];

const dev = (d) => `node_modules/devicon/icons/${d}/${d}-original.svg`;
export const SKILLS = [
  { name: 'JavaScript', color: '#f7cf2e', icon: dev('javascript') },
  { name: 'TypeScript', color: '#3b8eea', icon: dev('typescript') },
  { name: 'React', color: '#3fe0ee', icon: dev('react') },
  { name: 'Next.js', color: '#b9c2d0', icon: dev('nextjs'), invert: true },
  { name: 'Node.js', color: '#5fc24a', icon: dev('nodejs') },
  { name: 'Python', color: '#4b93dd', icon: dev('python') },
  { name: 'Vite', color: '#a05bff', icon: dev('vitejs') },
  { name: 'Tailwind CSS', color: '#27c4dc', icon: dev('tailwindcss') },
  { name: 'PostgreSQL', color: '#4f94d6', icon: dev('postgresql') },
  { name: 'Docker', color: '#2c9bf0', icon: dev('docker'), size: 92 },
  { name: 'Git', color: '#ff5436', icon: dev('git') },
  { name: 'Figma', color: '#a45cff', icon: dev('figma') },
  { name: 'GSAP', color: '#5fdc3c', icon: 'node_modules/simple-icons/icons/greensock.svg', tint: '#88CE02', size: 86 },
  { name: 'Three.js', color: '#c3cad6', icon: dev('threejs'), invert: true },
];

// Self-assessed, 0-1. Two overlaid series on the same axes.
export const RADAR = {
  axes: ['Vite', 'React', 'Figma', 'GSAP', 'Three.js', 'Next.js'],
  series: [
    { color: '#ff4d5e', values: [0.95, 0.5, 0.84, 0.46, 0.84, 0.5] },
    { color: '#37b6ff', values: [0.56, 0.92, 0.5, 0.92, 0.5, 0.92] },
  ],
};

// color: cyan, magenta or violet from the neon palette. scene: dashboard, pipeline or helix.
export const REPOS = [
  { title: 'daneshmand-school-portal', site: 'daneshmand-school.ir', desc: 'School management & accounting platform', stack: 'TS • NestJS • Postgres', color: '#00F5FF', scene: 'dashboard' },
  { title: 'eigenvoid-studio', site: 'automation pipeline', desc: 'Automated AI YouTube video pipeline via Docker & OAuth', stack: 'Docker • Python • APIs', color: '#8F00FF', scene: 'pipeline' },
  { title: 'eldergalaxy-wellness', site: 'eldergalaxy.vercel.app', desc: 'Luxury wellness clinic web platform with 3D scroll animations', stack: 'React • Vite • Motion', color: '#FF007F', scene: 'helix' },
];

// Connect buttons, none yet. To add one: uncomment a line, fill in the label, run
// `npm ci && npm run render`, then uncomment the matching link at the end of README.md.
// Icons: node_modules/simple-icons/icons/<name>.svg
export const LINKS = [
  // { id: 'email', label: 'you@example.com', icon: 'node_modules/simple-icons/icons/gmail.svg', color: '#FF007F' },
  // { id: 'telegram', label: '@your_handle', icon: 'node_modules/simple-icons/icons/telegram.svg', color: '#00F5FF' },
  // { id: 'instagram', label: '@your_handle', icon: 'node_modules/simple-icons/icons/instagram.svg', color: '#8F00FF' },
  // { id: 'linkedin', label: 'your-name', icon: 'assets-src/linkedin.svg', color: '#00F5FF' }, // not in simple-icons: supply your own SVG
];
