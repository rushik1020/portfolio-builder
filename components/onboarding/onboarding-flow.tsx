"use client";

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { generateImprovedBio, searchLinkedInProfile, suggestTheme } from '@/lib/ai/mock';
import { ThemeName, UserProfile } from '@/lib/models/portfolio';

const STORAGE_KEY = 'portfolio-builder:profile';

const defaultProfile: UserProfile = {
  id: 'draft-user',
  name: '',
  email: '',
  role: '',
  bio: '',
  skills: [],
  location: '',
  linkedin: '',
  website: '',
  github: '',
  resumeUrl: '',
  interests: [],
  projects: [],
  research: [],
  publications: [],
  awards: [],
  education: [],
  experience: [],
  theme: 'Minimal',
  createdAt: new Date().toISOString(),
  lastActiveAt: new Date().toISOString()
};

const steps = [
  'About you',
  'Skills & interests',
  'Work & highlights',
  'Launch'
];

function isValidLinkedInUrl(value: string) {
  const trimmed = value.trim();
  return /^https?:\/\/(www\.)?linkedin\.com\/.+/i.test(trimmed);
}

function validateStep(step: number, profile: UserProfile) {
  if (step === 0) {
    return Boolean(profile.name && profile.email && profile.role);
  }
  if (step === 1) {
    return profile.skills.length > 0 && isValidLinkedInUrl(profile.linkedin ?? '');
  }
  return true;
}

export function OnboardingFlow() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile>(defaultProfile);
  const [skillsInput, setSkillsInput] = useState('');
  const [hobbiesInput, setHobbiesInput] = useState('');
  const [currentStep, setCurrentStep] = useState(0);
  const [status, setStatus] = useState('Autosaving locally...');
  const [isLinkedInLoading, setIsLinkedInLoading] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as UserProfile;
        setProfile({ ...defaultProfile, ...parsed });
        setSkillsInput(parsed.skills?.join(', ') ?? '');
        setHobbiesInput(parsed.interests?.map((item) => item.label).join(', ') ?? '');
      } catch {
        setStatus('Unable to restore previous draft.');
      }
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    setStatus(`Saved at ${new Date().toLocaleTimeString()}`);
  }, [profile]);

  const progress = useMemo(() => ((currentStep + 1) / steps.length) * 100, [currentStep]);

  const handleNext = () => {
    if (!validateStep(currentStep, profile)) {
      setStatus('Please complete the required fields before continuing.');
      return;
    }

    setCurrentStep((value) => Math.min(value + 1, steps.length - 1));
  };

  const handleBack = () => setCurrentStep((value) => Math.max(value - 1, 0));

  const handleBioSuggestion = async () => {
    const suggestion = await generateImprovedBio(profile);
    setProfile((current) => ({ ...current, bio: suggestion }));
  };

  const handleThemeSuggestion = async () => {
    const nextTheme = (await suggestTheme(profile.role, profile.interests.map((item) => item.label))) as ThemeName;
    setProfile((current) => ({ ...current, theme: nextTheme }));
  };

  const syncInterests = (value: string) => {
    setHobbiesInput(value);
    setProfile((current) => ({
      ...current,
      interests: value
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean)
        .map((label, index) => ({ id: `interest-${index}-${label}`, label }))
    }));
  };

  const handleLinkedInSearch = async () => {
    if (!isValidLinkedInUrl(profile.linkedin ?? '')) {
      setStatus('Please enter a valid LinkedIn URL before importing profile data.');
      return;
    }

    setIsLinkedInLoading(true);
    setStatus('Searching LinkedIn profile...');

    try {
      const enriched = await searchLinkedInProfile(profile.linkedin ?? '');

      setProfile((current) => ({
        ...current,
        role: enriched.role || current.role,
        bio: enriched.bio || current.bio,
        skills: enriched.skills.length > 0 ? enriched.skills : current.skills,
        projects: enriched.projects.length > 0 ? enriched.projects : current.projects,
        research: enriched.research.length > 0 ? enriched.research : current.research,
        publications: enriched.publications.length > 0 ? enriched.publications : current.publications,
        awards: enriched.awards.length > 0 ? enriched.awards : current.awards,
        experience: enriched.experience.length > 0 ? enriched.experience : current.experience,
        interests: enriched.interests.length > 0
          ? enriched.interests.map((label, index) => ({ id: `interest-${index}-${label}`, label }))
          : current.interests
      }));

      setHobbiesInput(enriched.interests.join(', '));
      setStatus('LinkedIn profile synced.');
    } catch {
      setStatus('Unable to fetch LinkedIn profile right now.');
    } finally {
      setIsLinkedInLoading(false);
    }
  };

  const updateList = (field: 'projects' | 'research' | 'publications' | 'awards' | 'education' | 'experience', value: string) => {
    setProfile((current) => ({
      ...current,
      [field]: value
        .split('\n')
        .map((item) => item.trim())
        .filter(Boolean)
    } as UserProfile));
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Onboarding</p>
        <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">Build your portfolio in a few guided steps</h1>
        <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
          The form auto-saves locally, suggests improved copy, and prepares the portfolio preview for your next step.
        </p>
      </motion.div>

      <div className="mt-8 glass-panel rounded-[28px] p-5 sm:p-7">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-slate-300">Step {currentStep + 1} of {steps.length}</p>
            <h2 className="mt-1 text-xl font-semibold text-white">{steps[currentStep]}</h2>
          </div>
          <div className="w-full sm:max-w-xs">
            <div className="h-2 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-400" style={{ width: `${progress}%` }} />
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {currentStep === 0 && (
            <>
              <label className="text-sm text-slate-200">
                <span className="text-red-400">*</span> Name
                <input
                  aria-label="Name"
                  value={profile.name}
                  onChange={(event) => setProfile((current) => ({ ...current, name: event.target.value }))}
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white"
                />
              </label>
              <label className="text-sm text-slate-200">
                <span className="text-red-400">*</span> Email
                <input
                  type="email"
                  aria-label="Email"
                  value={profile.email}
                  onChange={(event) => setProfile((current) => ({ ...current, email: event.target.value }))}
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white"
                />
              </label>
              <label className="text-sm text-slate-200">
                <span className="text-red-400">*</span> Role / title
                <input
                  aria-label="Role"
                  value={profile.role}
                  onChange={(event) => setProfile((current) => ({ ...current, role: event.target.value }))}
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white"
                />
              </label>
              <label className="text-sm text-slate-200">
                Location
                <input
                  aria-label="Location"
                  value={profile.location}
                  onChange={(event) => setProfile((current) => ({ ...current, location: event.target.value }))}
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white"
                />
              </label>
              <label className="text-sm text-slate-200 lg:col-span-2">
                Short bio <span className="text-slate-400">(optional)</span>
                <textarea
                  aria-label="Short bio"
                  value={profile.bio}
                  onChange={(event) => setProfile((current) => ({ ...current, bio: event.target.value }))}
                  className="mt-2 min-h-[120px] w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white"
                />
              </label>
              <div className="lg:col-span-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleBioSuggestion}
                  className="rounded-full border border-white/10 px-4 py-2 text-sm text-white transition hover:border-cyan-300"
                >
                  Generate a better bio
                </button>
                <button
                  type="button"
                  onClick={handleThemeSuggestion}
                  className="rounded-full border border-white/10 px-4 py-2 text-sm text-white transition hover:border-fuchsia-300"
                >
                  Suggest a visual theme
                </button>
              </div>
            </>
          )}

          {currentStep === 1 && (
            <>
              <label className="text-sm text-slate-200 lg:col-span-2">
                <span className="text-red-400">*</span> Skills (comma-separated)
                <input
                  aria-label="Skills"
                  value={skillsInput}
                  onChange={(event) => {
                    const nextValue = event.target.value;
                    setSkillsInput(nextValue);
                    setProfile((current) => ({
                      ...current,
                      skills: nextValue
                        .split(',')
                        .map((item) => item.trim())
                        .filter(Boolean)
                    }));
                  }}
                  placeholder="React, TypeScript, AI"
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white"
                />
              </label>
              <label className="text-sm text-slate-200 lg:col-span-2">
                Interests and hobbies
                <input
                  aria-label="Interests and hobbies"
                  value={hobbiesInput}
                  onChange={(event) => syncInterests(event.target.value)}
                  placeholder="Astronomy, Music, Gaming"
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white"
                />
              </label>
              <label className="text-sm text-slate-200 lg:col-span-2">
                <span className="text-red-400">*</span> LinkedIn URL
                <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                  <input
                    aria-label="LinkedIn URL"
                    value={profile.linkedin}
                    onChange={(event) => setProfile((current) => ({ ...current, linkedin: event.target.value }))}
                    onBlur={handleLinkedInSearch}
                    placeholder="https://www.linkedin.com/in/your-profile"
                    className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white"
                  />
                  <button
                    type="button"
                    onClick={handleLinkedInSearch}
                    disabled={isLinkedInLoading}
                    className="rounded-full border border-cyan-300 px-4 py-2 text-sm font-semibold text-cyan-100 transition hover:border-cyan-200 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isLinkedInLoading ? 'Loading...' : 'Import from LinkedIn'}
                  </button>
                </div>
              </label>
              <label className="text-sm text-slate-200">
                Website URL <span className="text-slate-400">(optional)</span>
                <input
                  aria-label="Website URL"
                  value={profile.website}
                  onChange={(event) => setProfile((current) => ({ ...current, website: event.target.value }))}
                  placeholder="Optional"
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white"
                />
              </label>
              <label className="text-sm text-slate-200">
                GitHub URL <span className="text-slate-400">(optional)</span>
                <input
                  aria-label="GitHub URL"
                  value={profile.github}
                  onChange={(event) => setProfile((current) => ({ ...current, github: event.target.value }))}
                  placeholder="Optional"
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white"
                />
              </label>
            </>
          )}

          {currentStep === 2 && (
            <>
              <label className="text-sm text-slate-200 lg:col-span-2">
                Projects (one per line)
                <textarea
                  aria-label="Projects"
                  value={profile.projects.map((project) => project.title).join('\n')}
                  onChange={(event) =>
                    setProfile((current) => ({
                      ...current,
                      projects: event.target.value
                        .split('\n')
                        .map((item) => item.trim())
                        .filter(Boolean)
                        .map((title) => ({
                          id: `project-${title.toLowerCase().replace(/\s+/g, '-')}`,
                          title,
                          description: `AI-generated summary for ${title}`,
                          techStack: ['Next.js']
                        }))
                    }))
                  }
                  className="mt-2 min-h-[120px] w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white"
                />
              </label>
              <label className="text-sm text-slate-200 lg:col-span-2">
                Research highlights (one per line)
                <textarea
                  aria-label="Research"
                  value={profile.research.map((item) => item.title).join('\n')}
                  onChange={(event) =>
                    setProfile((current) => ({
                      ...current,
                      research: event.target.value
                        .split('\n')
                        .map((item) => item.trim())
                        .filter(Boolean)
                        .map((title) => ({ id: `research-${title.toLowerCase().replace(/\s+/g, '-')}`, title, description: title }))
                    }))
                  }
                  className="mt-2 min-h-[100px] w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white"
                />
              </label>
              <label className="text-sm text-slate-200">
                Publications
                <textarea
                  aria-label="Publications"
                  value={profile.publications.join('\n')}
                  onChange={(event) => updateList('publications', event.target.value)}
                  className="mt-2 min-h-[100px] w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white"
                />
              </label>
              <label className="text-sm text-slate-200">
                Awards
                <textarea
                  aria-label="Awards"
                  value={profile.awards.join('\n')}
                  onChange={(event) => updateList('awards', event.target.value)}
                  className="mt-2 min-h-[100px] w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white"
                />
              </label>
            </>
          )}

          {currentStep === 3 && (
            <div className="lg:col-span-2">
              <div className="rounded-[24px] border border-white/10 bg-slate-950/70 p-5">
                <p className="text-lg font-semibold text-white">Ready to launch</p>
                <p className="mt-2 text-sm text-slate-300">
                  Your draft is prepared and saved. You can open the builder workspace, refine the preview, and share your public portfolio URL.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => router.push('/builder')}
                    className="rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950"
                  >
                    Open builder
                  </button>
                  <button
                    type="button"
                    onClick={() => router.push('/u/user-1')}
                    className="rounded-full border border-white/10 px-5 py-3 text-sm text-white"
                  >
                    Preview public page
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-6 flex flex-wrap justify-between gap-3">
          <button
            type="button"
            onClick={handleBack}
            disabled={currentStep === 0}
            className="rounded-full border border-white/10 px-5 py-2 text-sm text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            Back
          </button>
          <div className="flex items-center gap-3">
            <p className="text-sm text-slate-300">{status}</p>
            {currentStep < steps.length - 1 ? (
              <button
                type="button"
                onClick={handleNext}
                className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-slate-950"
              >
                Continue
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}