import React, { useState } from 'react';
import { 
  Users, 
  Heart, 
  Eye, 
  ArrowUpRight, 
  TrendingUp, 
  Zap, 
  Rocket,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}

const StatCard = ({ title, value, change, icon: Icon, color }: any) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800"
  >
    <div className="flex justify-between items-start mb-4">
      <div className={cn("p-3 rounded-xl", color)}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <div className="flex items-center gap-1 text-emerald-400 text-sm font-medium">
        <ArrowUpRight className="w-4 h-4" />
        {change}
      </div>
    </div>
    <h3 className="text-zinc-400 text-sm font-medium">{title}</h3>
    <p className="text-2xl font-bold text-white mt-1">{value}</p>
  </motion.div>
);

interface DashboardProps {
  userProfile: any;
}

export const Dashboard: React.FC<DashboardProps> = ({ userProfile }) => {
  const [activeBoost, setActiveBoost] = useState<string | null>(null);
  const [boostProgress, setBoostProgress] = useState(0);

  const boosts = [
    {
      id: 'engagement',
      title: 'Engagement Boost',
      description: 'Increase comment-to-view ratio by 25%',
      icon: Heart,
      color: 'text-pink-500',
      bgColor: 'bg-pink-500/10',
      task: 'Reply to 10 recent comments with a question to keep the conversation going.'
    },
    {
      id: 'reach',
      title: 'Reach Expansion',
      description: 'Push content to new FYP segments',
      icon: Eye,
      color: 'text-cyan-500',
      bgColor: 'bg-cyan-500/10',
      task: 'Collaborate with a creator in a similar niche using the Duet feature.'
    },
    {
      id: 'followers',
      title: 'Follower Magnet',
      description: 'Convert viewers into loyal followers',
      icon: Users,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
      task: 'Create a "Part 1" series and tell viewers to follow for "Part 2".'
    }
  ];

  const handleStartBoost = (boostId: string) => {
    setActiveBoost(boostId);
    setBoostProgress(0);
    
    const interval = setInterval(() => {
      setBoostProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, 50);
  };

  return (
    <div className="p-8 space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-white">Command Center</h2>
          <p className="text-zinc-400">Optimizing growth for <span className="text-cyan-400 font-medium">@{userProfile?.username}</span></p>
        </div>
        <div className="bg-zinc-900 px-4 py-2 rounded-full border border-zinc-800 flex items-center gap-2 text-sm">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-zinc-300">Account Analyzed & Optimized</span>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          title="Account Score" 
          value={`${userProfile?.score || 0}/100`} 
          change="+5%" 
          icon={Zap} 
          color="bg-yellow-500" 
        />
        <StatCard 
          title="Engagement Rate" 
          value={userProfile?.metrics?.engagement || '4.2%'} 
          change="+1.2%" 
          icon={Heart} 
          color="bg-pink-500" 
        />
        <StatCard 
          title="Growth Velocity" 
          value={userProfile?.metrics?.growthRate || '+1.2%'} 
          change="+0.4%" 
          icon={TrendingUp} 
          color="bg-cyan-500" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Boost Center */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800 relative overflow-hidden">
            <div className="flex items-center gap-2 mb-6">
              <Rocket className="w-5 h-5 text-cyan-400" />
              <h3 className="text-lg font-semibold text-white">Growth Boosters</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {boosts.map((boost) => (
                <motion.div 
                  key={boost.id}
                  whileHover={{ scale: 1.02 }}
                  className={cn(
                    "p-4 rounded-2xl border transition-all cursor-pointer relative overflow-hidden",
                    activeBoost === boost.id 
                      ? "border-cyan-500 bg-cyan-500/5" 
                      : "border-zinc-800 bg-zinc-900/50 hover:border-zinc-700"
                  )}
                  onClick={() => handleStartBoost(boost.id)}
                >
                  <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center mb-3", boost.bgColor)}>
                    <boost.icon className={cn("w-5 h-5", boost.color)} />
                  </div>
                  <h4 className="text-white font-medium mb-1">{boost.title}</h4>
                  <p className="text-zinc-500 text-xs mb-4">{boost.description}</p>
                  
                  <button className={cn(
                    "text-xs font-bold py-2 px-4 rounded-lg transition-colors w-full",
                    activeBoost === boost.id 
                      ? "bg-cyan-500 text-white" 
                      : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
                  )}>
                    {activeBoost === boost.id ? 'Boosting...' : 'Activate Boost'}
                  </button>
                </motion.div>
              ))}
            </div>

            {/* Active Boost Overlay */}
            <AnimatePresence>
              {activeBoost && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="mt-8 p-6 rounded-2xl bg-zinc-800/50 border border-zinc-700"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-cyan-500/20">
                        <Zap className="w-5 h-5 text-cyan-400" />
                      </div>
                      <div>
                        <h4 className="text-white font-bold">Active Boost: {boosts.find(b => b.id === activeBoost)?.title}</h4>
                        <p className="text-zinc-400 text-sm">Applying algorithmic pressure...</p>
                      </div>
                    </div>
                    <div className="text-cyan-400 font-mono text-sm">{boostProgress}%</div>
                  </div>
                  
                  <div className="w-full h-2 bg-zinc-900 rounded-full overflow-hidden mb-6">
                    <motion.div 
                      className="h-full bg-cyan-500"
                      initial={{ width: 0 }}
                      animate={{ width: `${boostProgress}%` }}
                    />
                  </div>

                  {boostProgress === 100 && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex gap-3"
                    >
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                      <div>
                        <p className="text-emerald-400 font-bold text-sm">Boost Activated!</p>
                        <p className="text-zinc-300 text-xs mt-1">
                          {boosts.find(b => b.id === activeBoost)?.task}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Analysis Sidebar */}
        <div className="space-y-6">
          <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800">
            <div className="flex items-center gap-2 mb-6">
              <AlertCircle className="w-5 h-5 text-yellow-400" />
              <h3 className="text-lg font-semibold text-white">Critical Fixes</h3>
            </div>
            <div className="space-y-4">
              {userProfile?.suggestions?.map((suggestion: string, i: number) => (
                <div key={i} className="p-3 bg-zinc-800/50 rounded-xl border border-zinc-700/50">
                  <div className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-yellow-500 mt-2 shrink-0" />
                    <p className="text-zinc-300 text-sm">{suggestion}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-cyan-600 to-fuchsia-600 p-6 rounded-3xl text-white relative overflow-hidden shadow-xl shadow-cyan-500/20">
            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-2">Pro Tip</h3>
              <p className="text-white/80 text-sm leading-relaxed">
                The TikTok algorithm favors high "Watch Time". Try adding a curiosity loop at the end of your video to encourage repeat views.
              </p>
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white/10 rounded-full blur-2xl" />
          </div>
        </div>
      </div>
    </div>
  );
};
