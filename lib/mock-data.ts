import { Portfolio, UserProfile, VisualAsset } from '@/lib/models/portfolio';

export const sampleUsers: UserProfile[] = [
  {
    id: 'user-1',
    name: 'Maya Chen',
    email: 'maya@example.com',
    role: 'AI Product Designer',
    bio: 'I design human-centered AI experiences that turn complex ideas into delightful products.',
    skills: ['Product Design', 'Figma', 'Python', 'Prompt Engineering'],
    location: 'San Francisco, CA',
    linkedin: 'https://linkedin.com/in/mayachen',
    website: 'https://maya.design',
    github: 'https://github.com/mayachen',
    resumeUrl: '/resume/maya.pdf',
    interests: [{ id: 'ai', label: 'AI' }, { id: 'astronomy', label: 'Astronomy' }],
    projects: [
      {
        id: 'project-a',
        title: 'Portfolio Copilot',
        description: 'Built a guided onboarding flow that turns personal data into polished, recruiter-ready stories.',
        techStack: ['Next.js', 'TypeScript', 'Framer Motion']
      }
    ],
    research: [
      {
        id: 'research-a',
        title: 'Adaptive Portfolio Narratives',
        description: 'Studied how AI-assisted previews can improve candidate engagement and clarity.',
        collaborators: ['Research Lab']
      }
    ],
    publications: ['Designing AI Personality Interfaces'],
    awards: ['Product Innovation Award'],
    education: ['M.S. Human-Computer Interaction'],
    experience: ['Lead Design Systems Engineer', 'AI Experience Consultant'],
    theme: 'Futuristic',
    createdAt: '2026-01-08',
    lastActiveAt: '2026-05-24'
  },
  {
    id: 'user-2',
    name: 'Ravi Patel',
    email: 'ravi@example.com',
    role: 'Frontend Engineer',
    bio: 'I build fast, accessible web experiences using modern frameworks and strong visual design.',
    skills: ['React', 'Next.js', 'Accessibility', 'TypeScript'],
    location: 'Austin, TX',
    linkedin: 'https://linkedin.com/in/ravipatel',
    website: 'https://ravipatel.dev',
    github: 'https://github.com/ravipatel',
    resumeUrl: '/resume/ravi.pdf',
    interests: [{ id: 'music', label: 'Music' }, { id: 'gaming', label: 'Gaming' }],
    projects: [
      {
        id: 'project-b',
        title: 'Realtime Storyboard Editor',
        description: 'Created a collaborative UI for editing motion concepts and generating reusable design states.',
        techStack: ['React', 'WebSockets', 'Tailwind']
      }
    ],
    research: [],
    publications: [],
    awards: ['Frontend Excellence'],
    education: ['B.S. Computer Science'],
    experience: ['Senior Frontend Engineer'],
    theme: 'Creative',
    createdAt: '2026-03-12',
    lastActiveAt: '2026-05-20'
  }
];

export const samplePortfolio: Portfolio = {
  id: 'portfolio-demo',
  userId: 'user-1',
  theme: 'Futuristic',
  headline: 'AI-powered portfolio builder for modern creatives and builders.',
  summary: 'Turn your work, interests, and projects into a unified, recruiter-friendly portfolio with guided AI assistance.',
  featuredProjects: sampleUsers[0].projects,
  visualAssets: [
    {
      id: 'asset-1',
      name: 'Orbital Planet',
      category: '3D model',
      description: 'A polished visual accent for futuristic storytelling.',
      accent: 'from-fuchsia-500 to-cyan-400'
    }
  ],
  socialLinks: {
    linkedin: sampleUsers[0].linkedin,
    website: sampleUsers[0].website,
    github: sampleUsers[0].github
  }
};

export const visualAssets: VisualAsset[] = [
  {
    id: 'planet',
    name: '3D Planet',
    category: '3D model',
    description: 'Floating orb with subtle glow and rotation.',
    accent: 'from-fuchsia-500 to-cyan-400'
  },
  {
    id: 'particles',
    name: 'Particle Field',
    category: 'Animation',
    description: 'Soft animated particles for immersive hero sections.',
    accent: 'from-violet-500 to-sky-500'
  },
  {
    id: 'neural',
    name: 'Neural Mesh',
    category: 'Theme',
    description: 'A professional mood board with technical textures.',
    accent: 'from-cyan-500 to-indigo-500'
  }
];
