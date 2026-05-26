"use client";

import { motion } from 'framer-motion';
import { Hero3DScene } from '@/components/three-d/hero-scene';
import { UserProfile } from '@/lib/models/portfolio';
import { getVisualAssetForInterest } from '@/lib/mappings/hobbies';

interface PublicPortfolioShellProps {
  user: UserProfile;
}

export function PublicPortfolioShell({ user }: PublicPortfolioShellProps) {
  const matchedVisual = getVisualAssetForInterest(user.interests.map((item) => item.label));

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[1.1fr,0.9fr] lg:items-center">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Public portfolio</p>
          <h1 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">{user.name}</h1>
          <p className="mt-3 text-lg text-slate-200">{user.role}</p>
          <p className="mt-4 max-w-2xl text-sm text-slate-300 sm:text-base">{user.bio}</p>

          <div className="mt-6 flex flex-wrap gap-3">
            {user.linkedin && <a href={user.linkedin} className="rounded-full border border-white/10 px-4 py-2 text-sm text-white">LinkedIn</a>}
            {user.github && <a href={user.github} className="rounded-full border border-white/10 px-4 py-2 text-sm text-white">GitHub</a>}
            {user.website && <a href={user.website} className="rounded-full border border-white/10 px-4 py-2 text-sm text-white">Website</a>}
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="glass-panel rounded-[24px] p-5">
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-200">Skills</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {user.skills.map((skill) => (
                  <span key={skill} className="rounded-full border border-white/10 px-3 py-1 text-sm text-slate-100">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="glass-panel rounded-[24px] p-5">
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-200">Visual accent</p>
              <p className="mt-3 text-sm text-slate-100">{matchedVisual?.label ?? 'Minimal scene'}</p>
              <p className="mt-2 text-sm text-slate-300">A tailored visual layer is applied to the portfolio experience.</p>
            </div>
          </div>
        </motion.div>

        <div>
          <Hero3DScene />
        </div>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        <div className="glass-panel rounded-[24px] p-5">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-200">Projects</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-100">
            {user.projects.map((project) => (
              <li key={project.id}>• {project.title}</li>
            ))}
          </ul>
        </div>
        <div className="glass-panel rounded-[24px] p-5">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-200">Research</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-100">
            {user.research.map((item) => (
              <li key={item.id}>• {item.title}</li>
            ))}
          </ul>
        </div>
        <div className="glass-panel rounded-[24px] p-5">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-200">Contact</p>
          <p className="mt-3 text-sm text-slate-100">Email: {user.email}</p>
          <p className="mt-2 text-sm text-slate-100">Location: {user.location}</p>
        </div>
      </div>
    </main>
  );
}