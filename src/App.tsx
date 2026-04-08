import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { ContentPlanner } from './components/ContentPlanner';
import { TrendTracker } from './components/TrendTracker';
import { HookGenerator } from './components/HookGenerator';
import { StrategyGuide } from './components/StrategyGuide';
import AccountOnboarding from './components/AccountOnboarding';
import AccountAnalysis from './components/AccountAnalysis';
import { motion, AnimatePresence } from 'framer-motion';

type AppState = 'onboarding' | 'analyzing' | 'main';

function App() {
  const [appState, setAppState] = useState<AppState>('onboarding');
  const [userProfile, setUserProfile] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('dashboard');

  const handleConnect = (username: string) => {
    setUserProfile({ username });
    setAppState('analyzing');
  };

  const handleAnalysisComplete = (analysis: any) => {
    setUserProfile(analysis);
    setAppState('main');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard userProfile={userProfile} />;
      case 'planner':
        return <ContentPlanner />;
      case 'trends':
        return <TrendTracker />;
      case 'hooks':
        return <HookGenerator />;
      case 'guide':
        return <StrategyGuide />;
      default:
        return <Dashboard userProfile={userProfile} />;
    }
  };

  if (appState === 'onboarding') {
    return <AccountOnboarding onConnect={handleConnect} />;
  }

  if (appState === 'analyzing') {
    return <AccountAnalysis username={userProfile?.username} onComplete={handleAnalysisComplete} />;
  }

  return (
    <div className="flex h-screen bg-[#09090b] text-zinc-100 font-sans selection:bg-cyan-500/30">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 overflow-y-auto relative">
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="h-full"
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Background decorative elements */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-pink-500/10 blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none" />
    </div>
  );
}

export default App;
