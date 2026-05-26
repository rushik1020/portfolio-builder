"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChatMessage, ChatResponse, UserProfile } from '@/lib/models/portfolio';
import { simulateChat } from '@/lib/ai/mock';

interface ChatAssistantProps {
  profile: UserProfile;
  onUpdateProfile: (updater: (draft: UserProfile) => UserProfile) => void;
}

const starterMessages: ChatMessage[] = [
  {
    id: 'assistant-welcome',
    from: 'assistant',
    content: 'Hi! I can help you rewrite your bio, add a project, or tailor your portfolio theme.',
    timestamp: new Date().toISOString()
  }
];

export function ChatAssistant({ profile, onUpdateProfile }: ChatAssistantProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(starterMessages);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async () => {
    const trimmed = input.trim();
    if (!trimmed) {
      return;
    }

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      from: 'user',
      content: trimmed,
      timestamp: new Date().toISOString()
    };

    setMessages((current) => [...current, userMessage]);
    setInput('');
    setIsTyping(true);

    const response: ChatResponse = await simulateChat(trimmed);

    setIsTyping(false);

    if (response.updates) {
      onUpdateProfile((current) => ({ ...current, ...response.updates }));
    }

    setMessages((current) => [
      ...current,
      {
        id: `assistant-${Date.now()}`,
        from: 'assistant',
        content: response.reply,
        timestamp: new Date().toISOString()
      }
    ]);
  };

  return (
    <div className="glass-panel rounded-[26px] p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">AI assistant</p>
          <h3 className="mt-2 text-xl font-semibold text-white">Build portfolio in chat</h3>
        </div>
        <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-200">Live</span>
      </div>

      <div className="mt-4 space-y-3">
        {messages.map((message) => (
          <motion.div
            key={message.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className={`max-w-[90%] rounded-2xl px-4 py-3 text-sm ${
              message.from === 'assistant'
                ? 'bg-white/10 text-slate-100'
                : 'ml-auto bg-fuchsia-500/80 text-white'
            }`}
          >
            {message.content}
          </motion.div>
        ))}

        {isTyping && (
          <div className="max-w-[80%] rounded-2xl bg-white/10 px-4 py-3 text-sm text-slate-200">
            Thinking…
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <input
          aria-label="Chat input"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              handleSend();
            }
          }}
          className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-400"
          placeholder="Add a new project about my internship at X"
        />
        <button
          type="button"
          onClick={handleSend}
          className="rounded-2xl bg-gradient-to-r from-fuchsia-500 to-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:scale-[1.01]"
        >
          Send
        </button>
      </div>

      <p className="mt-3 text-xs text-slate-300">
        Current role: <span className="font-semibold text-white">{profile.role}</span>
      </p>
    </div>
  );
}