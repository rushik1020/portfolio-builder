export type ThemeName = 'Minimal' | 'Futuristic' | 'Creative' | 'Academic';

export interface HobbyInterest {
  id: string;
  label: string;
  description?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  github?: string;
  demo?: string;
}

export interface Research {
  id: string;
  title: string;
  description: string;
  collaborators?: string[];
  link?: string;
}

export interface VisualAsset {
  id: string;
  name: string;
  category: '3D model' | 'Animation' | 'Theme';
  description: string;
  accent: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: string;
  bio: string;
  skills: string[];
  location?: string;
  linkedin?: string;
  website?: string;
  github?: string;
  resumeUrl?: string;
  interests: HobbyInterest[];
  projects: Project[];
  research: Research[];
  publications: string[];
  awards: string[];
  education: string[];
  experience: string[];
  theme: ThemeName;
  createdAt: string;
  lastActiveAt: string;
}

export interface Portfolio {
  id: string;
  userId: string;
  theme: ThemeName;
  headline: string;
  summary: string;
  featuredProjects: Project[];
  visualAssets: VisualAsset[];
  socialLinks: {
    linkedin?: string;
    website?: string;
    github?: string;
  };
}

export interface ChatMessage {
  id: string;
  from: 'assistant' | 'user';
  content: string;
  timestamp: string;
}

export interface ChatResponse {
  reply: string;
  updates?: Partial<UserProfile>;
}
