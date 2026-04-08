import React from 'react';
import { BookOpen, CheckCircle, Lightbulb, Target, TrendingUp } from 'lucide-react';

const STRATEGIES = [
  {
    title: 'The 3-Second Rule',
    icon: Target,
    color: 'text-pink-400',
    content: 'The first 3 seconds of your video determine if the user scrolls or stays. Use a strong visual hook (fast cut, text overlay) and a verbal hook that creates an immediate "curiosity gap".',
    tip: 'Try: "You won\'t believe what happens next..." or "Stop doing [X]!"'
  },
  {
    title: 'Algorithm Engagement',
    icon: TrendingUp,
    color: 'text-cyan-400',
    content: 'TikTok rewards videos that keep users on the platform. Encourage "Save" and "Share" over just "Likes". Ask specific questions in your caption to trigger comments.',
    tip: 'Try: "Tag a friend who needs to see this" or "Save this for your next trip!"'
  },
  {
    title: 'Consistent Nicheing',
    icon: Lightbulb,
    color: 'text-yellow-400',
    content: 'The algorithm needs to know who to show your content to. Stick to one primary niche for 30 days. Use 3-5 relevant hashtags (1 broad, 2 niche, 1 unique).',
    tip: 'Avoid using #FYP or #ForYou; they are too broad to be helpful for categorization.'
  },
  {
    title: 'Audio Strategy',
    icon: BookOpen,
    color: 'text-purple-400',
    content: 'Trending sounds act as a discovery mechanism. Use trending sounds at a low volume (5-10%) even if you have a voiceover. This places your video in the sound\'s discovery feed.',
    tip: 'Find sounds that are "on the rise" (1k - 50k videos) rather than those already at 1M+.'
  }
];

export const StrategyGuide: React.FC = () => {
  return (
    <div className="p-8 space-y-8">
      <header>
        <h2 className="text-3xl font-bold text-white">Growth Strategy Guide</h2>
        <p className="text-zinc-400">Master the TikTok algorithm with these proven frameworks.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {STRATEGIES.map((strat, i) => (
          <div key={i} className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 flex gap-6">
            <div className={cn("p-3 rounded-xl bg-zinc-800 shrink-0", strat.color)}>
              <strat.icon className="w-6 h-6" />
            </div>
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-white">{strat.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                {strat.content}
              </p>
              <div className="flex gap-2 p-3 bg-zinc-800/50 rounded-lg border border-zinc-700/50">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-xs text-zinc-300 italic">{strat.tip}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-br from-cyan-600 to-pink-600 p-8 rounded-3xl text-white text-center space-y-4">
        <h3 className="text-2xl font-bold">Ready to go viral?</h3>
        <p className="text-white/80 max-w-lg mx-auto">
          Combine a strong hook, a trending sound, and a clear call-to-action. 
          Consistency is the only "hack" that actually works long-term.
        </p>
      </div>
    </div>
  );
};

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
