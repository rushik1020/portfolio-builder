"use client";

import { motion } from 'framer-motion';
import { useMemo } from 'react';
import { ThemeName, UserProfile, VisualAsset } from '@/lib/models/portfolio';

interface PortfolioPreviewProps {
  profile: UserProfile;
  selectedAsset?: VisualAsset | null;
  onUpdateProfile: (updater: (draft: UserProfile) => UserProfile) => void;
}

const themeStyles: Record<ThemeName, { badge: string; panel: string; glow: string }> = {
  Minimal: {
    badge: 'from-slate-200 to-slate-400',
    panel: 'from-slate-900/80 to-slate-950/95',
    glow: 'rgba(59,130,246,0.28)'
  },
  Futuristic: {
    badge: 'from-fuchsia-500 to-cyan-400',
    panel: 'from-fuchsia-950/80 to-slate-950/95',
    glow: 'rgba(244,114,182,0.35)'
  },
  Creative: {
    badge: 'from-rose-500 to-amber-400',
    panel: 'from-amber-950/80 to-slate-950/95',
    glow: 'rgba(251,191,36,0.35)'
  },
  Academic: {
    badge: 'from-emerald-300 to-cyan-400',
    panel: 'from-emerald-950/80 to-slate-950/95',
    glow: 'rgba(52,211,153,0.3)'
  }
};

export function PortfolioPreview({ profile, selectedAsset, onUpdateProfile }: PortfolioPreviewProps) {
  const theme = themeStyles[profile.theme];

  const summary = useMemo(() => {
    return profile.bio || 'A polished, AI-assisted summary is ready for your portfolio.';
  }, [profile.bio]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-[30px] border border-white/10 bg-gradient-to-br ${theme.panel} p-5 sm:p-7 shadow-[0_0_80px_0_rgba(0,0,0,0.35)]`}
      style={{ boxShadow: `0 0 80px ${theme.glow}` }}
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-200">Preview</p>
          <h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">{profile.name || 'Your name'}</h2>
          <p className="mt-2 text-sm text-slate-200 sm:text-base">{profile.role || 'Role / title'}</p>
        </div>
        <div className={`rounded-full bg-gradient-to-r px-4 py-2 text-sm font-semibold text-slate-950 ${theme.badge}`}>
          {profile.theme}
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[1.1fr,0.9fr]">
        <div className="rounded-[24px] border border-white/10 bg-slate-950/55 p-4">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-200">About</p>
          <textarea
            aria-label="Portfolio summary"
            value={summary}
            onChange={(event) => onUpdateProfile((current) => ({ ...current, bio: event.target.value }))}
            className="mt-4 min-h-[180px] w-full rounded-[18px] border border-white/10 bg-transparent px-4 py-3 text-sm text-slate-100 outline-none"
          />
        </div>

        <div className="rounded-[24px] border border-white/10 bg-slate-950/55 p-4">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-200">Selected visual</p>
          <div className="mt-4 rounded-[18px] border border-white/10 bg-slate-950/70 p-4">
            {selectedAsset ? (
              <>
                <div className={`mb-3 h-20 rounded-2xl bg-gradient-to-r ${selectedAsset.accent}`} />
                <p className="font-semibold text-white">{selectedAsset.name}</p>
                <p className="mt-2 text-sm text-slate-300">{selectedAsset.description}</p>
              </>
            ) : (
              <p className="text-sm text-slate-300">Search a visual asset to apply it to the preview.</p>
            )}
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <div className="rounded-[22px] border border-white/10 bg-slate-950/55 p-4">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-200">Skills</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {profile.skills.map((skill) => (
              <span key={skill} className="rounded-full border border-white/10 px-3 py-1 text-sm text-slate-100">
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-[22px] border border-white/10 bg-slate-950/55 p-4">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-200">Projects</p>
          <p className="mt-3 text-sm text-slate-100">{profile.projects.length} project cards prepared</p>
        </div>

        <div className="rounded-[22px] border border-white/10 bg-slate-950/55 p-4">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-200">Links</p>
          <p className="mt-3 text-sm text-slate-100">{profile.linkedin ? 'LinkedIn connected' : 'Add LinkedIn'}</p>
        </div>
      </div>
    </motion.div>
  );
}