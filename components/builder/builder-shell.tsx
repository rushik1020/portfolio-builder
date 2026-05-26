"use client";

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChatAssistant } from '@/components/chat-assistant/chat-assistant';
import { PortfolioPreview } from '@/components/portfolio-preview/portfolio-preview';
import { ProfileImageEditor } from '@/components/profile-image-editor/profile-image-editor';
import { VisualAssets } from '@/components/visual-assets/visual-assets';
import { generateImprovedBio, summarizeProject, suggestTheme } from '@/lib/ai/mock';
import { ThemeName, UserProfile, VisualAsset } from '@/lib/models/portfolio';

const STORAGE_KEY = 'portfolio-builder:profile';

const defaultProfile: UserProfile = {
  id: 'draft-user',
  name: 'Ava Builder',
  email: 'ava@example.com',
  role: 'AI Product Designer',
  bio: 'I create immersive digital experiences that make products feel intuitive, delightful, and memorable.',
  skills: ['Product Strategy', 'React', 'AI', 'Storytelling'],
  location: 'Remote',
  linkedin: 'https://linkedin.com/in/ava-builder',
  website: 'https://ava.design',
  github: 'https://github.com/ava-builder',
  resumeUrl: '/resume/ava.pdf',
  interests: [{ id: 'ai', label: 'AI' }, { id: 'astronomy', label: 'Astronomy' }],
  projects: [
    {
      id: 'project-1',
      title: 'Launchpad AI',
      description: 'Built a guided portfolio builder that helps founders turn complex offerings into high-conversion narratives.',
      techStack: ['Next.js', 'TypeScript', 'Framer Motion']
    }
  ],
  research: [],
  publications: ['Human-centered AI portfolios'],
  awards: ['Design Excellence'],
  education: ['M.S. Interaction Design'],
  experience: ['Senior Product Designer'],
  theme: 'Futuristic',
  createdAt: new Date().toISOString(),
  lastActiveAt: new Date().toISOString()
};

export function BuilderShell() {
  const [profile, setProfile] = useState<UserProfile>(defaultProfile);
  const [selectedAsset, setSelectedAsset] = useState<VisualAsset | null>(null);
  const [status, setStatus] = useState('Autosaving locally...');

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as UserProfile;
        setProfile({ ...defaultProfile, ...parsed, createdAt: parsed.createdAt || defaultProfile.createdAt });
      } catch {
        setStatus('Unable to restore local draft.');
      }
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    setStatus('Draft saved at ' + new Date().toLocaleTimeString());
  }, [profile]);

  const updateProfile = (updater: (draft: UserProfile) => UserProfile) => {
    setProfile((current) => updater(current));
  };

  const handleImproveBio = async () => {
    const refined = await generateImprovedBio(profile);
    updateProfile((current) => ({ ...current, bio: refined }));
  };

  const handleSuggestTheme = async () => {
    const nextTheme = (await suggestTheme(profile.role, profile.interests.map((item) => item.label))) as ThemeName;
    updateProfile((current) => ({ ...current, theme: nextTheme }));
  };

  const handleSummarizeProject = async () => {
    const project = profile.projects[0];
    if (!project) {
      return;
    }

    const summary = await summarizeProject(project.title, project.description);
    updateProfile((current) => ({
      ...current,
      projects: current.projects.map((entry, index) =>
        index === 0
          ? {
              ...entry,
              description: summary
            }
          : entry
      )
    }));
  };

  const publicUrl = useMemo(() => '/u/user-1', []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Builder workspace</p>
          <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">AI-powered portfolio studio</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
            Refine your content, preview the experience, and apply visual assets while your draft auto-saves.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link href={publicUrl} className="rounded-full border border-white/10 px-4 py-2 text-sm text-white hover:border-cyan-300">
            Open public preview
          </Link>
          <span className="rounded-full bg-white/10 px-4 py-2 text-sm text-slate-200">{status}</span>
        </div>
      </motion.div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1.1fr,0.9fr]">
        <div className="space-y-6">
          <PortfolioPreview profile={profile} selectedAsset={selectedAsset} onUpdateProfile={updateProfile} />
          <VisualAssets onSelect={(asset) => setSelectedAsset(asset)} />
          <ProfileImageEditor theme={profile.theme} />
        </div>

        <div className="space-y-6">
          <div className="glass-panel rounded-[26px] p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Profile editor</p>
                <h2 className="mt-2 text-xl font-semibold text-white">Guided content refinements</h2>
              </div>
              <span className="rounded-full bg-fuchsia-500/20 px-3 py-1 text-xs text-fuchsia-100">{profile.theme}</span>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <label className="text-sm text-slate-200">
                Name
                <input
                  aria-label="Name"
                  value={profile.name}
                  onChange={(event) => updateProfile((current) => ({ ...current, name: event.target.value }))}
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-3 py-2 text-white"
                />
              </label>
              <label className="text-sm text-slate-200">
                Role
                <input
                  aria-label="Role"
                  value={profile.role}
                  onChange={(event) => updateProfile((current) => ({ ...current, role: event.target.value }))}
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-3 py-2 text-white"
                />
              </label>
              <label className="text-sm text-slate-200 sm:col-span-2">
                Email
                <input
                  aria-label="Email"
                  value={profile.email}
                  onChange={(event) => updateProfile((current) => ({ ...current, email: event.target.value }))}
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-3 py-2 text-white"
                />
              </label>
              <label className="text-sm text-slate-200 sm:col-span-2">
                Skills
                <input
                  aria-label="Skills"
                  value={profile.skills.join(', ')}
                  onChange={(event) =>
                    updateProfile((current) => ({
                      ...current,
                      skills: event.target.value
                        .split(',')
                        .map((item) => item.trim())
                        .filter(Boolean)
                    }))
                  }
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-3 py-2 text-white"
                />
              </label>
              <label className="text-sm text-slate-200 sm:col-span-2">
                Location
                <input
                  aria-label="Location"
                  value={profile.location}
                  onChange={(event) => updateProfile((current) => ({ ...current, location: event.target.value }))}
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-3 py-2 text-white"
                />
              </label>
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleImproveBio}
                className="rounded-2xl border border-white/10 px-4 py-2 text-sm text-white transition hover:border-cyan-300"
              >
                Improve bio
              </button>
              <button
                type="button"
                onClick={handleSuggestTheme}
                className="rounded-2xl border border-white/10 px-4 py-2 text-sm text-white transition hover:border-fuchsia-300"
              >
                Suggest theme
              </button>
              <button
                type="button"
                onClick={handleSummarizeProject}
                className="rounded-2xl border border-white/10 px-4 py-2 text-sm text-white transition hover:border-amber-300"
              >
                Summarize project
              </button>
            </div>
          </div>

          <ChatAssistant profile={profile} onUpdateProfile={updateProfile} />
        </div>
      </div>
    </div>
  );
}