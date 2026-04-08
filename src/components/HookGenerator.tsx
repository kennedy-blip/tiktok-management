import React, { useState } from 'react';
import { Copy, Search, Sparkles, Check } from 'lucide-react';
import { motion } from 'framer-motion';

const HOOK_CATEGORIES = [
  {
    category: 'Controversial',
    hooks: [
      "Stop doing [Common Action] if you want [Result]!",
      "Unpopular opinion: [Controversial Statement]",
      "Why [Popular Tool/Method] is actually a waste of time",
      "Everyone is lying to you about [Topic]",
      "The real reason you're failing at [Topic]"
    ]
  },
  {
    category: 'Educational',
    hooks: [
      "How to [Achieve Result] in [Short Timeframe]",
      "3 tools that feel illegal to know for [Niche]",
      "The secret framework I used to [Achieve Result]",
      "Stop scrolling if you want to learn [Skill]",
      "Everything I wish I knew before starting [Topic]"
    ]
  },
  {
    category: 'Curiosity',
    hooks: [
      "I tried [Method] for 30 days and this happened...",
      "You won't believe what happened when I [Action]",
      "The one thing nobody tells you about [Topic]",
      "This is exactly how [Famous Person] does [Action]",
      "Wait until the end to see the result of [Action]"
    ]
  }
];

export const HookGenerator: React.FC = () => {
  const [search, setSearch] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="p-8 space-y-8">
      <header>
        <h2 className="text-3xl font-bold text-white">Hook Generator</h2>
        <p className="text-zinc-400">Stop the scroll. Use these high-converting patterns to grab attention.</p>
      </header>

      <div className="relative max-w-xl">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
        <input 
          type="text"
          placeholder="Search for a hook type..."
          className="w-full bg-zinc-900 border border-zinc-800 text-white pl-12 pr-4 py-3 rounded-2xl focus:ring-2 ring-cyan-500 outline-none transition-all"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {HOOK_CATEGORIES.map((cat) => (
          <div key={cat.category} className="space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-cyan-400" />
              <h3 className="text-xl font-bold text-white">{cat.category}</h3>
            </div>
            <div className="space-y-3">
              {cat.hooks
                .filter(h => h.toLowerCase().includes(search.toLowerCase()))
                .map((hook, i) => {
                  const id = `${cat.category}-${i}`;
                  return (
                    <motion.div 
                      key={id}
                      whileHover={{ scale: 1.02 }}
                      className="bg-zinc-900 p-4 rounded-xl border border-zinc-800 group relative flex justify-between items-center gap-4"
                    >
                      <p className="text-zinc-300 text-sm leading-relaxed">{hook}</p>
                      <button 
                        onClick={() => copyToClipboard(hook, id)}
                        className="p-2 bg-zinc-800 text-zinc-400 rounded-lg hover:text-white hover:bg-zinc-700 transition-all shrink-0"
                      >
                        {copiedId === id ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </motion.div>
                  );
                })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
