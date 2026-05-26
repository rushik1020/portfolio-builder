"use client";

import { useMemo, useState } from 'react';
import { enhanceProfileImage, changeBackground } from '@/lib/ai/mock';
import { ThemeName } from '@/lib/models/portfolio';

interface ProfileImageEditorProps {
  theme: ThemeName;
}

export function ProfileImageEditor({ theme }: ProfileImageEditorProps) {
  const [preview, setPreview] = useState<string>('');
  const [status, setStatus] = useState('Upload a portrait to preview and simulate AI enhancements.');

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result as string);
    reader.readAsDataURL(file);
    setStatus(`Ready to enhance ${file.name}.`);
  };

  const handleEnhance = async () => {
    if (!preview) {
      setStatus('Please upload an image before enhancing.');
      return;
    }

    const file = await fetch(preview).then((response) => response.blob()).then((blob) => new File([blob], 'profile.png', { type: 'image/png' }));
    const result = await enhanceProfileImage(file);
    setStatus(result.label);
  };

  const handleBackground = async () => {
    if (!preview) {
      setStatus('Please upload an image before styling the background.');
      return;
    }

    const file = await fetch(preview).then((response) => response.blob()).then((blob) => new File([blob], 'profile.png', { type: 'image/png' }));
    const result = await changeBackground(file, theme);
    setStatus(result.label);
  };

  const gradient = useMemo(() => {
    if (theme === 'Creative') {
      return 'from-rose-500 to-amber-400';
    }
    if (theme === 'Academic') {
      return 'from-slate-300 to-cyan-400';
    }
    if (theme === 'Futuristic') {
      return 'from-fuchsia-500 to-cyan-400';
    }
    return 'from-violet-500 to-sky-400';
  }, [theme]);

  return (
    <div className="glass-panel rounded-[26px] p-5 sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Image editor</p>
          <h3 className="mt-2 text-xl font-semibold text-white">Profile image controls</h3>
        </div>
        <div className={`rounded-full bg-gradient-to-r px-3 py-1 text-xs font-semibold text-slate-950 ${gradient}`}>
          {theme}
        </div>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[1fr,220px]">
        <div className="rounded-[24px] border border-white/10 bg-slate-950/70 p-4">
          {preview ? (
            <img src={preview} alt="Profile preview" className="h-64 w-full rounded-[20px] object-cover" />
          ) : (
            <div className="flex h-64 items-center justify-center rounded-[20px] border border-dashed border-white/15 text-sm text-slate-300">
              Upload a portrait to begin.
            </div>
          )}
        </div>

        <div className="space-y-3">
          <label className="block rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-slate-200">
            Upload image
            <input type="file" accept="image/*" onChange={handleFileChange} className="mt-2 block text-sm text-slate-300" />
          </label>

          <button
            type="button"
            onClick={handleEnhance}
            className="w-full rounded-2xl border border-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:border-cyan-300"
          >
            Enhance
          </button>
          <button
            type="button"
            onClick={handleBackground}
            className="w-full rounded-2xl bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
          >
            Change background
          </button>
          <p className="text-sm text-slate-300">{status}</p>
        </div>
      </div>
    </div>
  );
}