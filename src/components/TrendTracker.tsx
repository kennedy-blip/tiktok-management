import React, { useState } from 'react';
import { TrendingUp, Plus, Trash2, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trend } from '../types';

export const TrendTracker: React.FC = () => {
  const [trends, setTrends] = useState<Trend[]>([
    { id: '1', name: 'CapCut 3D Zoom', category: 'Filter', priority: 'High', status: 'To Try' },
    { id: '2', name: 'Wes Anderson Aesthetic', category: 'Topic', priority: 'Medium', status: 'Completed' },
    { id: '3', name: 'Viral Dance Challenge #2', category: 'Challenge', priority: 'High', status: 'To Try' },
  ]);

  const [isAdding, setIsAdding] = useState(false);
  const [newTrend, setNewTrend] = useState({ name: '', category: 'Sound' as Trend['category'], priority: 'Medium' as Trend['priority'] });

  const addTrend = () => {
    if (!newTrend.name) return;
    const trend: Trend = {
      id: Date.now().toString(),
      ...newTrend,
      status: 'To Try',
    };
    setTrends([...trends, trend]);
    setNewTrend({ name: '', category: 'Sound', priority: 'Medium' });
    setIsAdding(false);
  };

  const deleteTrend = (id: string) => {
    setTrends(trends.filter(t => t.id !== id));
  };

  const toggleStatus = (id: string) => {
    setTrends(trends.map(t => t.id === id ? { ...t, status: t.status === 'To Try' ? 'Completed' : 'To Try' } : t));
  };

  const priorityColors = {
    High: 'text-red-400 bg-red-400/10',
    Medium: 'text-yellow-400 bg-yellow-400/10',
    Low: 'text-zinc-400 bg-zinc-400/10',
  };

  return (
    <div className="p-8 space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-white">Trend Tracker</h2>
          <p className="text-zinc-400">Ride the wave. Track and execute trending formats.</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="bg-cyan-500 hover:bg-cyan-400 text-white px-4 py-2 rounded-xl flex items-center gap-2 transition-colors font-medium"
        >
          <Plus className="w-5 h-5" />
          Add Trend
        </button>
      </header>

      {isAdding && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }} 
          animate={{ opacity: 1, y: 0 }}
          className="bg-zinc-900 p-6 rounded-2xl border border-cyan-500/30 space-y-4"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input 
              className="bg-zinc-800 border border-zinc-700 text-white p-3 rounded-xl focus:ring-2 ring-cyan-500 outline-none"
              placeholder="Trend Name"
              value={newTrend.name}
              onChange={e => setNewTrend({...newTrend, name: e.target.value})}
            />
            <select 
              className="bg-zinc-800 border border-zinc-700 text-white p-3 rounded-xl focus:ring-2 ring-cyan-500 outline-none"
              value={newTrend.category}
              onChange={e => setNewTrend({...newTrend, category: e.target.value as Trend['category']})}
            >
              <option value="Sound">Sound</option>
              <option value="Challenge">Challenge</option>
              <option value="Filter">Filter</option>
              <option value="Topic">Topic</option>
            </select>
            <select 
              className="bg-zinc-800 border border-zinc-700 text-white p-3 rounded-xl focus:ring-2 ring-cyan-500 outline-none"
              value={newTrend.priority}
              onChange={e => setNewTrend({...newTrend, priority: e.target.value as Trend['priority']})}
            >
              <option value="High">High Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="Low">Low Priority</option>
            </select>
          </div>
          <div className="flex justify-end gap-3">
            <button onClick={() => setIsAdding(false)} className="text-zinc-400 hover:text-white px-4 py-2">Cancel</button>
            <button onClick={addTrend} className="bg-cyan-500 hover:bg-cyan-400 text-white px-6 py-2 rounded-xl font-medium">Add to List</button>
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {trends.map((trend) => (
            <motion.div 
              key={trend.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 flex flex-col justify-between group"
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <span className={cn("text-xs font-bold px-2 py-1 rounded-md", priorityColors[trend.priority])}>
                    {trend.priority}
                  </span>
                  <button onClick={() => deleteTrend(trend.id)} className="text-zinc-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <h4 className="text-white font-bold text-xl mb-2">{trend.name}</h4>
                <p className="text-zinc-500 text-sm mb-6 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" /> {trend.category}
                </p>
              </div>

              <div className="flex items-center justify-between mt-4">
                <button 
                  onClick={() => toggleStatus(trend.id)}
                  className={cn(
                    "text-xs font-bold px-3 py-1.5 rounded-full transition-all",
                    trend.status === 'Completed' 
                      ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" 
                      : "bg-zinc-800 text-zinc-400 border border-zinc-700 hover:bg-zinc-700"
                  )}
                >
                  {trend.status === 'Completed' ? '✓ Completed' : 'Mark as Done'}
                </button>
                <button className="text-zinc-500 hover:text-cyan-400 transition-colors">
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      
      {trends.length === 0 && (
        <div className="text-center py-20 text-zinc-500">
          <p>No trends tracked. Keep an eye on the 'For You' page and add them here!</p>
        </div>
      )}
    </div>
  );
};

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
