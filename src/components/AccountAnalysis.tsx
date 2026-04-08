import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, CheckCircle2, TrendingUp, Users, MessageSquare, Activity } from 'lucide-react';

interface AccountAnalysisProps {
  username: string;
  onComplete: (analysis: any) => void;
}

const AccountAnalysis: React.FC<AccountAnalysisProps> = ({ username, onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState('Connecting to TikTok API...');
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);

  const steps = [
    { label: 'Connecting to TikTok API...', duration: 1000 },
    { label: 'Fetching profile metadata...', duration: 1500 },
    { label: 'Analyzing engagement rates...', duration: 2000 },
    { label: 'Scanning trending audio patterns...', duration: 1500 },
    { label: 'Comparing niche benchmarks...', duration: 2000 },
    { label: 'Generating growth roadmap...', duration: 1200 },
  ];

  useEffect(() => {
    let stepIndex = 0;
    
    const runAnalysis = async () => {
      for (const step of steps) {
        setCurrentStep(step.label);
        
        // Simulate progress for each step
        const stepEndProgress = ((stepIndex + 1) / steps.length) * 100;
        
        await new Promise((resolve) => {
          const interval = setInterval(() => {
            setProgress((prev) => {
              if (prev >= stepEndProgress) {
                clearInterval(interval);
                return prev;
              }
              return prev + 2;
            });
          }, 30);
          
          setTimeout(resolve, step.duration);
        });

        setCompletedSteps(prev => [...prev, step.label]);
        stepIndex++;
      }

      // Mock analysis results
      onComplete({
        username,
        score: 68,
        metrics: {
          engagement: '4.2%',
          consistency: 'Medium',
          growthRate: '+1.2%',
          niche: 'Entertainment/Tech'
        },
        suggestions: [
          'Increase posting frequency to 3x weekly',
          'Use high-contrast hooks in first 2 seconds',
          'Engage with 5 similar accounts daily'
        ]
      });
    };

    runAnalysis();
  }, [username, onComplete]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#010101] text-white p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-lg w-full bg-[#121212] border border-zinc-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden"
      >
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-cyan-500/10 blur-3xl rounded-full" />
        
        <div className="relative z-10">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-zinc-900 border border-zinc-800 mb-4">
              <Search className="w-8 h-8 text-cyan-500 animate-pulse" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Analyzing @{username}</h2>
            <p className="text-zinc-400">Scanning account architecture for growth opportunities...</p>
          </div>

          <div className="space-y-6">
            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-zinc-400 font-medium">Overall Progress</span>
                <span className="text-cyan-400 font-bold">{Math.round(progress)}%</span>
              </div>
              <div className="w-full h-3 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800">
                <motion.div 
                  className="h-full bg-gradient-to-r from-cyan-500 to-fuchsia-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ ease: "linear" }}
                />
              </div>
            </div>

            {/* Step List */}
            <div className="space-y-3">
              <AnimatePresence>
                {steps.map((step) => (
                  <motion.div 
                    key={step.label}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`flex items-center gap-3 text-sm transition-colors ${
                      completedSteps.includes(step.label) 
                        ? 'text-zinc-400' 
                        : currentStep === step.label 
                          ? 'text-white font-medium' 
                          : 'text-zinc-600'
                    }`}
                  >
                    {completedSteps.includes(step.label) ? (
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                    ) : (
                      <div className={`w-4 h-4 rounded-full border ${currentStep === step.label ? 'border-cyan-500 animate-ping' : 'border-zinc-700'}`} />
                    )}
                    {step.label}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-zinc-900/50 border border-zinc-800 flex items-center gap-3">
              <Users className="w-5 h-5 text-cyan-500" />
              <span className="text-xs text-zinc-400">Audience Scan</span>
            </div>
            <div className="p-4 rounded-2xl bg-zinc-900/50 border border-zinc-800 flex items-center gap-3">
              <TrendingUp className="w-5 h-5 text-fuchsia-500" />
              <span className="text-xs text-zinc-400">Trend Match</span>
            </div>
            <div className="p-4 rounded-2xl bg-zinc-900/50 border border-zinc-800 flex items-center gap-3">
              <MessageSquare className="w-5 h-5 text-yellow-500" />
              <span className="text-xs text-zinc-400">Engagement</span>
            </div>
            <div className="p-4 rounded-2xl bg-zinc-900/50 border border-zinc-800 flex items-center gap-3">
              <Activity className="w-5 h-5 text-green-500" />
              <span className="text-xs text-zinc-400">Algo-Fit</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AccountAnalysis;
