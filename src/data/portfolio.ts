export type PreviewVariant = 'dashboard' | 'planner' | 'editorial' | 'palette';

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  techStack: string[];
  liveUrl: string;
  repoUrl: string;
  previewVariant: PreviewVariant;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export const DEVELOPER = {
  name: 'Sophie Salcedo',
  role: 'Junior Web Developer & Vibe Coder',
  email: 'sophie.jgsc@gmail.com',
  location: 'Available for remote & hybrid roles',
  githubUrl: 'https://github.com/sophie-alahi',
  linkedinUrl: 'https://linkedin.com/in/',
  web3formsKey: 'YOUR_WEB3FORMS_ACCESS_KEY',
  heroIntro:
    'I craft responsive, accessible interfaces with HTML, CSS, JavaScript, and React. By pairing clean frontend fundamentals with AI-assisted vibe coding, I turn rough ideas into polished web experiences quickly.',
  bio: [
    "I'm a junior web developer who loves the space where thoughtful design meets clean, readable code. Starting with strong fundamentals in semantic HTML, modern CSS, and JavaScript, I focus on building interfaces that feel fast, intuitive, and welcoming on every screen size.",
    'I also embrace AI-assisted vibe coding as a creative accelerator—rapidly prototyping layouts, exploring edge cases, and iterating on interactions while staying hands-on with structure, accessibility, and code quality.',
  ],
};

export const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'pulse-metrics',
    title: 'PulseMetrics Dashboard',
    category: 'React API Dashboard',
    description:
      'A responsive weather and market tracking dashboard powered by live REST API data with automatic error handling and clean loading states. Features reusable React chart cards, search filtering, and instant light/dark theme switching.',
    techStack: ['React', 'JavaScript', 'REST API', 'CSS Modules'],
    liveUrl: 'https://example.com/pulsemetrics-demo',
    repoUrl: 'https://github.com/sophiesalcedo/pulsemetrics-dashboard',
    previewVariant: 'dashboard',
  },
  {
    id: 'focus-flow',
    title: 'FocusFlow Planner',
    category: 'Interactive Web App',
    description:
      'A distraction-free daily task board and habit tracker built for focused study and sprint sessions. Includes keyboard-friendly controls, real-time progress summaries, and automatic persistence using localStorage.',
    techStack: ['React', 'HTML5', 'CSS Grid', 'localStorage'],
    liveUrl: 'https://example.com/focusflow-demo',
    repoUrl: 'https://github.com/sophiesalcedo/focusflow-planner',
    previewVariant: 'planner',
  },
  {
    id: 'archipelago-journal',
    title: 'Archipelago Journal',
    category: 'Responsive Editorial Layout',
    description:
      'A multi-column digital magazine layout crafted with semantic HTML5 landmarks, fluid CSS Grid tracks, and balanced typographic scale. Adapts seamlessly from widescreen monitors down to 360px mobile screens.',
    techStack: ['HTML5', 'CSS Grid', 'Responsive UI', 'Accessibility'],
    liveUrl: 'https://example.com/archipelago-demo',
    repoUrl: 'https://github.com/sophiesalcedo/archipelago-journal',
    previewVariant: 'editorial',
  },
  {
    id: 'palette-lab',
    title: 'PaletteLab Studio',
    category: 'CSS Tool & Vibe Project',
    description:
      'An interactive design token playground for testing accessible foreground-background color pairs and copying ready-to-use CSS variables. Prototyped rapidly through vibe coding, then refined with custom keyboard navigation and contrast checks.',
    techStack: ['JavaScript', 'CSS Variables', 'React', 'Vite'],
    liveUrl: 'https://example.com/palettelab-demo',
    repoUrl: 'https://github.com/sophiesalcedo/palettelab-studio',
    previewVariant: 'palette',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Frontend',
    skills: [
      'HTML5',
      'CSS3 & Modules',
      'JavaScript (ES6+)',
      'React',
      'Responsive Design',
      'CSS Grid & Flexbox',
      'Accessibility (a11y)',
    ],
  },
  {
    category: 'Tools & Workflow',
    skills: [
      'Git & GitHub',
      'GitHub Pages',
      'Vite',
      'VS Code',
      'Chrome DevTools',
      'REST APIs',
      'Figma Basics',
    ],
  },
  {
    category: 'AI & Vibe Coding',
    skills: [
      'Prompt Engineering',
      'Rapid Prototyping',
      'AI-Assisted Debugging',
      'Iterative UI Refinement',
      'Code Review & Refactoring',
    ],
  },
];
