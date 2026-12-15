// Everything you are likely to edit lives here. Re-render with `npm run render`.
export const USER = 'arshiaabadeh';

export const COMMITS = [
  { refs: [['HEAD -> main,', '#5fe08a'], ['origin/prod', '#f0a04b']], hash: '7a9e14b', msg: 'Launched Daneshmand School Portal (daneshmand-school.ir)' },
  { refs: [['v2.1.0', '#f0a04b']], hash: 'f3c1a90', msg: 'Deployed Kerayeban Transport Platform (kerayeban.vercel.app)' },
  { refs: [['docker/workflow', '#4fb0f5']], hash: '2b5d4e1', msg: 'Automated Eigenvoid Studio Video Production Pipeline' },
  { refs: [['ui/3d-scroll', '#b57bf5']], hash: '9d2a0c4', msg: 'Deployed Eldergalaxy Luxury Wellness Web Platform' },
  { refs: [['release/oss', '#b57bf5']], hash: '1c8b3f2', msg: 'Published full-stack starter templates & boilerplates' },
];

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

// `spark` is a decorative line, not a metric.
export const REPOS = [
  { id: 'daneshmand', title: 'daneshmand-school-portal', stack: 'TS • NestJS • Postgres', color: '#4aa3ff', accent: '#4aa3ff', spark: [0.2, 0.05, 0.42, 0.18, 0.58, 0.34, 0.8] },
  { id: 'kerayeban', title: 'kerayeban-transport', stack: 'React • Node • Tailwind', color: '#3fe0c5', accent: '#46d86c', spark: [0.2, 0.05, 0.4, 0.2, 0.62, 0.42, 0.78] },
  { id: 'eigenvoid', title: 'eigenvoid-studio', stack: 'Docker • Python • APIs', color: '#4fa8ff', accent: '#37c3f0', spark: [0.14, 0.44, 0.05, 0.24, 0.84, 0.36, 0.66] },
  { id: 'eldergalaxy', title: 'eldergalaxy-wellness', stack: 'React • Vite • Motion', color: '#b36bff', accent: '#a558f5', spark: [0.18, 0.05, 0.38, 0.16, 0.5, 0.34, 0.76] },
];

// Add another entry, run `npm run render`, then link assets/connect-<id>.png in
// README.md. Icons: node_modules/simple-icons/icons/<name>.svg
export const LINKS = [
  { id: 'github', label: USER, icon: 'node_modules/simple-icons/icons/github.svg', color: '#8fb4ff' },
];
