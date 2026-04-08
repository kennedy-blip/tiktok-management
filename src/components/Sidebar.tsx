import React from 'react';
import { 
  LayoutDashboard, 
  Calendar, 
  TrendingUp, 
  Sparkles, 
  BookOpen, 
  Settings 
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type NavItem = {
  id: string;
  label: string;
  icon: React.ElementType;
};

export const navigationItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'planner', label: 'Content Planner', icon: Calendar },
  { id: 'trends', label: 'Trend Tracker', icon: TrendingUp },
  { id: 'hooks', label: 'Hook Generator', icon: Sparkles },
  { id: 'guide', label: 'Growth Guide', icon: BookOpen },
];

interface SidebarProps {
  activeTab: string;
  setActiveTab: (id: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  return (
    <aside className="w-64 h-screen bg-[#121212] text-white flex flex-col border-r border-zinc-800">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-gradient-to-tr from-pink-500 to-cyan-400 rounded-lg" />
        <h1 className="font-bold text-xl tracking-tight">TikTok<span className="text-cyan-400">Grow</span></h1>
      </div>
      
      <nav className="flex-1 px-4 space-y-2 mt-4">
        {navigationItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
              activeTab === item.id 
                ? "bg-gradient-to-r from-pink-600/20 to-cyan-600/20 text-cyan-400 ring-1 ring-cyan-400/30" 
                : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
            )}
          >
            <item.icon className={cn(
              "w-5 h-5 transition-colors",
              activeTab === item.id ? "text-cyan-400" : "group-hover:text-white"
            )} />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-zinc-800">
        <button className="w-full flex items-center gap-3 px-4 py-3 text-zinc-400 hover:text-white transition-colors rounded-xl hover:bg-zinc-800">
          <Settings className="w-5 h-5" />
          <span className="font-medium">Settings</span>
        </button>
      </div>
    </aside>
  );
};
