import { ChatResponse, ThemeName, UserProfile } from '@/lib/models/portfolio';

const starterThemes: ThemeName[] = ['Minimal', 'Futuristic', 'Creative', 'Academic'];

export async function generateImprovedBio(userInput: Partial<UserProfile>) {
  await new Promise((resolve) => setTimeout(resolve, 350));

  const role = userInput.role ?? 'professional';
  const bio = userInput.bio ?? 'A thoughtful builder creating memorable digital experiences.';

  return `Refined for ${role}: ${bio} This version emphasizes clarity, impact, and a confident, recruiter-friendly tone.`;
}

export async function summarizeProject(projectTitle: string, description: string) {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return `${projectTitle}: ${description.slice(0, 140)}${description.length > 140 ? '…' : ''}`;
}

export async function suggestTheme(role: string, interests: string[]) {
  await new Promise((resolve) => setTimeout(resolve, 200));

  if (interests.some((item) => /ai|ml|research|science/i.test(item))) {
    return 'Futuristic';
  }

  if (role.toLowerCase().includes('design') || interests.includes('Art')) {
    return 'Creative';
  }

  if (role.toLowerCase().includes('research') || role.toLowerCase().includes('academia')) {
    return 'Academic';
  }

  return starterThemes[Math.floor(Math.random() * starterThemes.length)];
}

export async function generateCompletion(prompt: string) {
  await new Promise((resolve) => setTimeout(resolve, 250));
  return `AI suggestion: ${prompt.trim() || 'Add a polished summary, highlight outcomes, and surface links.'}`;
}

export async function simulateChat(message: string): Promise<ChatResponse> {
  await new Promise((resolve) => setTimeout(resolve, 500));

  const lower = message.toLowerCase();

  if (lower.includes('rewrite my bio')) {
    return {
      reply: 'I can help with that. I’ve prepared a more polished, recruiter-focused bio that highlights your strengths and outcomes.',
      updates: {
        bio: 'I design thoughtful digital products that blend strategy, storytelling, and technical execution. I help teams turn ambitious ideas into elegant, measurable experiences.'
      }
    };
  }

  if (lower.includes('new project')) {
    return {
      reply: 'Added a draft project card and linked it into your portfolio preview. You can edit the title, summary, and tech stack anytime.',
      updates: {
        projects: [
          {
            id: `project-${Date.now()}`,
            title: 'New project draft',
            description: 'A collaborative portfolio project with strong visuals, clear impact, and measurable outcomes.',
            techStack: ['Next.js', 'TypeScript', 'AI']
          }
        ]
      }
    };
  }

  return {
    reply: 'I’ve updated the portfolio draft based on your request. If you want, I can also tighten the tone or suggest a better layout.'
  };
}

export async function enhanceProfileImage(_imageFile: File) {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return { status: 'enhanced', label: 'Enhanced Image' };
}

export async function changeBackground(_imageFile: File, theme: ThemeName) {
  await new Promise((resolve) => setTimeout(resolve, 250));
  return { status: 'styled', label: `Changed background for ${theme}` };
}

export async function searchVisualAssets(query: string) {
  await new Promise((resolve) => setTimeout(resolve, 250));

  const mockResults = [
    {
      id: 'planet',
      name: 'Orbital Planet',
      category: '3D model' as const,
      description: 'A luminous planetary orb that works well for futuristic portfolios.',
      accent: 'from-fuchsia-500 to-cyan-400'
    },
    {
      id: 'headphones',
      name: 'Studio Headphones',
      category: 'Animation' as const,
      description: 'A playful audio-inspired scene for creative and music-focused profiles.',
      accent: 'from-rose-500 to-orange-400'
    },
    {
      id: 'neural',
      name: 'Neural Grid',
      category: 'Theme' as const,
      description: 'A technical visual theme with subtle motion and geometric overlays.',
      accent: 'from-cyan-500 to-indigo-500'
    }
  ];

  return mockResults.filter((asset) => asset.name.toLowerCase().includes(query.toLowerCase()) || asset.description.toLowerCase().includes(query.toLowerCase()));
}

export async function searchLinkedInProfile(url: string) {
  await new Promise((resolve) => setTimeout(resolve, 450));

  const linkedinUrl = url.trim();
  const role = linkedinUrl.includes('google') ? 'Software Engineer' : 'Product Designer';

  return {
    role,
    bio: 'A thoughtful builder who turns research, product thinking, and strong execution into memorable digital experiences.',
    skills: ['TypeScript', 'React', 'Next.js', 'Design Systems', 'AI'],
    interests: ['AI', 'Astronomy', 'Music'],
    projects: [
      {
        id: 'linkedin-project-1',
        title: 'Career Story Builder',
        description: 'Designed a guided workflow that transforms profile data into an interactive portfolio experience.',
        techStack: ['Next.js', 'TypeScript', 'Framer Motion']
      }
    ],
    research: [
      {
        id: 'linkedin-research-1',
        title: 'Portfolio narratives for technical talent',
        description: 'Mapped how recruiters scan portfolio content and what signal-to-noise improves conversion.',
        collaborators: ['Product Insights']
      }
    ],
    publications: ['Designing standout digital portfolios'],
    awards: ['Early adopter of AI-assisted presentation workflows'],
    experience: ['Current role: ' + role, 'Previously: Senior Product Designer', 'Previously: UX Engineer']
  };
}
