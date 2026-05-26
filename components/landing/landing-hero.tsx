"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Hero3DScene } from '@/components/three-d/hero-scene';

export function LandingHero() {
  return (
    <div className="grid gap-8 lg:grid-cols-[1.05fr,0.95fr] lg:items-center">
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Digital Portfolio Builder</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Build an AI-powered digital portfolio that feels alive.
        </h1>
        <p className="mt-4 max-w-2xl text-base text-slate-200 sm:text-lg">
          Create a modern, recruiter-ready portfolio with guided onboarding, 3D visuals, and AI-powered refinements in one elegant workflow.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/onboarding" className="rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950">
            Get started
          </Link>
          <Link href="/builder" className="rounded-full border border-white/10 px-5 py-3 text-sm font-semibold text-white">
            Build my portfolio
          </Link>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {['Fast onboarding', 'AI-assisted content', 'Interactive previews'].map((item) => (
            <div key={item} className="rounded-[22px] border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-100">
              {item}
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}>
        <Hero3DScene />
      </motion.div>
    </div>
  );
}