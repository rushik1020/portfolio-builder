import { VisualAsset } from '@/lib/models/portfolio';

export const hobbyVisualMap: Record<string, { label: string; asset: VisualAsset }> = {
  astronomy: {
    label: 'Orbiting planet',
    asset: {
      id: 'orbiting-planet',
      name: 'Orbiting Planet',
      category: '3D model',
      description: 'A glowing celestial orb with subtle motion.',
      accent: 'from-cyan-400 to-fuchsia-500'
    }
  },
  music: {
    label: 'Equalizer glow',
    asset: {
      id: 'equalizer-glow',
      name: 'Equalizer Glow',
      category: 'Animation',
      description: 'Animated bars to emphasize creative or audio-oriented profiles.',
      accent: 'from-amber-400 to-rose-500'
    }
  },
  ai: {
    label: 'Neural grid',
    asset: {
      id: 'neural-grid',
      name: 'Neural Grid',
      category: 'Theme',
      description: 'A technical, futuristic visual treatment for AI-focused work.',
      accent: 'from-violet-500 to-cyan-400'
    }
  },
  photography: {
    label: 'Camera lens',
    asset: {
      id: 'camera-lens',
      name: 'Camera Lens',
      category: '3D model',
      description: 'A clean and cinematic visual accent for photography portfolios.',
      accent: 'from-slate-300 to-fuchsia-400'
    }
  },
  gaming: {
    label: 'Controller pulse',
    asset: {
      id: 'controller-pulse',
      name: 'Controller Pulse',
      category: 'Animation',
      description: 'A responsive geometric motion inspired by gaming interfaces.',
      accent: 'from-emerald-400 to-cyan-500'
    }
  }
};

export function getVisualAssetForInterest(interests: string[]) {
  const interest = interests.find((item) => item.toLowerCase() in hobbyVisualMap);
  return interest ? hobbyVisualMap[interest.toLowerCase()] : null;
}
