"use client";

import { useState } from 'react';
import { searchVisualAssets } from '@/lib/ai/mock';
import { VisualAsset } from '@/lib/models/portfolio';

interface VisualAssetsProps {
  onSelect: (asset: VisualAsset) => void;
}

export function VisualAssets({ onSelect }: VisualAssetsProps) {
  const [query, setQuery] = useState('');
  const [assets, setAssets] = useState<VisualAsset[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    setLoading(true);
    const results = await searchVisualAssets(query || 'portfolio');
    setAssets(results);
    setLoading(false);
  };

  return (
    <div className="glass-panel rounded-[26px] p-5 sm:p-6">
      <div>
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Design library</p>
        <h3 className="mt-2 text-xl font-semibold text-white">Search visual assets</h3>
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <input
          aria-label="Search visual assets"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white"
          placeholder="Try planet, neural, or headphones"
        />
        <button
          type="button"
          onClick={handleSearch}
          className="rounded-2xl bg-gradient-to-r from-fuchsia-500 to-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950"
        >
          Search
        </button>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {loading && <p className="text-sm text-slate-300">Searching the library…</p>}
        {!loading && assets.length === 0 && <p className="text-sm text-slate-300">Try a query to surface themed visuals.</p>}
        {assets.map((asset) => (
          <button
            key={asset.id}
            type="button"
            onClick={() => onSelect(asset)}
            className="rounded-[22px] border border-white/10 bg-slate-950/60 p-4 text-left"
          >
            <div className={`mx-auto mb-4 h-16 rounded-2xl bg-gradient-to-r ${asset.accent}`} />
            <p className="font-semibold text-white">{asset.name}</p>
            <p className="mt-2 text-sm text-slate-300">{asset.description}</p>
            <p className="mt-3 text-xs uppercase tracking-[0.2em] text-cyan-200">{asset.category}</p>
          </button>
        ))}
      </div>
    </div>
  );
}