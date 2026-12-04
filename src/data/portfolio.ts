export type MatrixCategory = 'All' | 'Full-Stack' | 'Frontend' | '3D & Creative';

export interface HeroHighlightCard {
  id: string;
  tag: string;
  title: string;
  description: string;
  href: string;
}

export interface PhilosophyPillar {
  number: string;
  title: string;
  description: string;
}

export interface FeaturedOverviewMetric {
  value: string;
  label: string;
}

export interface SkillGroup {
  id: string;
  code: string;
  shortLabel: string;
  title: string;
  description: string;
  categories: { label: string; items: string }[];
}

export interface MatrixProject {
  id: string;
  number: string;
  code: string;
  category: Exclude<MatrixCategory, 'All'>;
  title: string;
  tagline: string;
  description: string;
  stack: string;
  repoName: string;
  githubUrl: string;
  liveUrl: string;
  keyFeatures: string[];
  metrics: { label: string; value: string }[];
}

export const RESUME_PDF_PATH = '/assets/aistudio/KJangir25_ed289441.pdf';

export const HERO_HIGHLIGHTS: HeroHighlightCard[] = [
  {
    id: 'internship',
    tag: '01 · Experience',
    title: 'UNI (Unified Mentor)',
    description: 'Web Development Intern (Jan–Jun 2026) building React & Tailwind UIs.',
    href: '#about',
  },
  {
    id: 'education',
    tag: '02 · BCA · 8.21 CGPA',
    title: 'PDUSU · Pilani',
    description: 'Final Year (2024–2027) at Smt. Indramani Mandalia Shiksha Niketan.',
    href: '#about',
  },
  {
    id: 'direct-contact',
    tag: '03 · Direct Line',
    title: '+91 9256171787',
    description: 'Available on WhatsApp, phone, and jangirkumkum884@gmail.com.',
    href: '#contact',
  },
];

export const PHILOSOPHY_PILLARS: PhilosophyPillar[] = [
  {
    number: '01',
    title: 'Web Development Internship',
    description:
      'Web Development Intern at UNI (Unified Mentor, Remote · Jan–Jun 2026) — built responsive React.js & Tailwind CSS UIs, fixed production bugs, and collaborated via Git/GitHub workflows.',
  },
  {
    number: '02',
    title: 'Academic Record (8.21 CGPA)',
    description:
      'Pursuing BCA (2024–2027, 5th Semester) at Smt. Indramani Mandalia Shiksha Niketan, Pilani under PDUSU with an 8.21 CGPA.',
  },
  {
    number: '03',
    title: 'Full-Stack & 3D Execution',
    description:
      'Shipped 5 deployed projects on Vercel & Render spanning AI screening, Flask + Supabase auth, Three.js 3D scenes, and student commerce.',
  },
];

export const OVERVIEW_METRICS: FeaturedOverviewMetric[] = [
  { value: '05', label: 'Live Deployments' },
  { value: '8.21', label: 'BCA CGPA' },
  { value: '6 Mo', label: 'UNI Internship' },
  { value: '2027', label: 'Graduation Year' },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    code: '01',
    shortLabel: '01 · Frontend & Creative UI',
    title: 'Frontend & Creative UI',
    description:
      'Crafting responsive layouts, interactive 3D spatial scenes, and smooth micro-interactions across desktop and mobile viewports.',
    categories: [
      { label: 'Core', items: 'HTML5, CSS3, JavaScript (ES6+), TypeScript' },
      { label: 'Frameworks & Libraries', items: 'React.js, Next.js, React Router' },
      { label: 'Styling', items: 'Tailwind CSS, Responsive Web Design' },
      { label: '3D & Motion', items: 'Three.js, WebGL, Framer Motion' },
    ],
  },
  {
    id: 'backend',
    code: '02',
    shortLabel: '02 · Backend & Database',
    title: 'Backend & Database',
    description:
      'Designing RESTful APIs, relational data schemas, JWT & Google OAuth authentication flows, and real-time backend synchronization.',
    categories: [
      { label: 'Backend', items: 'Node.js, Python, Flask, REST APIs' },
      { label: 'Database & Auth', items: 'SQL, Supabase, JWT Auth, Google OAuth' },
      { label: 'Integrations', items: 'AI Scoring Models, Gmail SMTP Alerts' },
    ],
  },
  {
    id: 'tools',
    code: '03',
    shortLabel: '03 · Tools & Platforms',
    title: 'Tools & Platforms',
    description:
      'Managing structured Git repositories, rapid Vite bundling, and seamless production deployments on Vercel and Render.',
    categories: [
      { label: 'Version Control', items: 'Git, GitHub' },
      { label: 'Deployment & Workflow', items: 'Vercel, Render, Vite, VS Code' },
      { label: 'Languages', items: 'English, Hindi' },
    ],
  },
];

export const MATRIX_PROJECTS: MatrixProject[] = [
  {
    id: 'hirelens-ai',
    number: '01',
    code: '01 · hirelens-ai',
    category: 'Full-Stack',
    title: 'HireLens AI',
    tagline: 'AI-Powered Recruitment & Resume Screening Platform',
    description:
      'An intelligent recruitment platform engineered to automate resume parsing, candidate skill extraction, and AI-powered candidate scoring against job requirements.',
    stack: 'React.js · JavaScript (ES6+) · Python · Node.js · Tailwind CSS',
    repoName: 'hirelens-ai',
    githubUrl: 'https://github.com/Kjangir25/hirelens-ai',
    liveUrl: 'https://hirelens-ai-plum.vercel.app/',
    keyFeatures: [
      'Automated resume parsing to extract candidate skills, experience, and key credentials.',
      'Integrated AI scoring models to rank candidates against job requirements.',
      'Clean, responsive dashboard reducing manual screening effort for recruiters.',
    ],
    metrics: [
      { label: 'Position', value: '01 / 05' },
      { label: 'Focus', value: 'AI Scoring' },
      { label: 'Deploy', value: 'Vercel' },
    ],
  },
  {
    id: 'taskflow',
    number: '02',
    code: '02 · TaskFlow',
    category: 'Full-Stack',
    title: 'TaskFlow',
    tagline: 'Full-Stack Task Management & Productivity App',
    description:
      'Full-stack task management app combining Google OAuth sign-in, Flask REST APIs with JWT authentication, Supabase persistence, and Gmail SMTP deadline reminders.',
    stack: 'Next.js · TypeScript · Python · Flask · Supabase · Google OAuth',
    repoName: 'TaskFlow',
    githubUrl: 'https://github.com/Kjangir25/TaskFlow',
    liveUrl: 'https://task-flow-ruddy-one.vercel.app/',
    keyFeatures: [
      'Secure Google Sign-In (OAuth) with JWT-authenticated Flask APIs and Supabase persistence.',
      'Full CRUD workflow for task creation, assignment, priority levels, and due dates.',
      'Automated Gmail SMTP notifications for task reminders and deadline updates.',
    ],
    metrics: [
      { label: 'Position', value: '02 / 05' },
      { label: 'Backend', value: 'Flask + JWT' },
      { label: 'Deploy', value: 'Vercel' },
    ],
  },
  {
    id: 'litho-studio',
    number: '03',
    code: '03 · litho-studio',
    category: '3D & Creative',
    title: 'Litho Studio',
    tagline: 'Cinematic Architecture & 3D Spatial Web Experience',
    description:
      'An interactive, visually rich showcase website focused on modern architecture and spatial design. Built with WebGL and smooth motion choreography for a gallery-like experience.',
    stack: 'React.js · Three.js · WebGL · Framer Motion · JavaScript',
    repoName: 'litho-studio',
    githubUrl: 'https://github.com/Kjangir25/litho-studio',
    liveUrl: 'https://litho-studio.vercel.app/',
    keyFeatures: [
      'Interactive 3D architectural scenes and spatial transitions rendered in the browser.',
      'Fluid scroll-based animations and micro-interactions using Framer Motion.',
      'High-performance rendering optimized for modern web browsers.',
    ],
    metrics: [
      { label: 'Position', value: '03 / 05' },
      { label: 'Engine', value: 'Three.js / WebGL' },
      { label: 'Deploy', value: 'Vercel' },
    ],
  },
  {
    id: 'velmora',
    number: '04',
    code: '04 · Velmora',
    category: '3D & Creative',
    title: 'Velmora',
    tagline: 'Interactive Fantasy Realm & Animated Concept Showcase',
    description:
      'An immersive, fantasy-themed frontend concept website featuring an animated night valley, glowing botanical elements, and interactive realm cards.',
    stack: 'JavaScript · HTML5 · CSS3 · Tailwind CSS · UI/UX Animation',
    repoName: 'Velmora',
    githubUrl: 'https://github.com/Kjangir25/Velmora',
    liveUrl: 'https://velmora-wine-iota.vercel.app/',
    keyFeatures: [
      'Custom ambient lighting effects, glowing animations, and atmospheric dark UI.',
      'Interactive flip-on-hover cards revealing different fantasy realms and details.',
      'Fully responsive layout adapting complex visual effects smoothly across screen sizes.',
    ],
    metrics: [
      { label: 'Position', value: '04 / 05' },
      { label: 'Focus', value: 'Creative UI' },
      { label: 'Deploy', value: 'Vercel' },
    ],
  },
  {
    id: 'campuskart',
    number: '05',
    code: '05 · CampusKart',
    category: 'Frontend',
    title: 'CampusKart',
    tagline: 'Peer-to-Peer Student Marketplace Web Application',
    description:
      'Student-focused marketplace platform built with React, Vite, React Router, and Tailwind CSS for buying and selling second-hand books, electronics, and daily essentials.',
    stack: 'React.js · Vite · React Router · Tailwind CSS · JavaScript',
    repoName: 'CampusKart',
    githubUrl: 'https://github.com/Kjangir25/CampusKart',
    liveUrl: 'https://campuskart-offical.vercel.app/',
    keyFeatures: [
      'Easy product listing creation with categories, pricing, and item condition details.',
      'Real-time product filtering and category search tailored for campus communities.',
      'Mobile-first responsive interface deployed via Vercel for fast load times.',
    ],
    metrics: [
      { label: 'Position', value: '05 / 05' },
      { label: 'Router', value: 'React Router' },
      { label: 'Deploy', value: 'Vercel' },
    ],
  },
];
