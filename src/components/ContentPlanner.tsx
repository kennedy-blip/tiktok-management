import React, { useState } from 'react';
import { Plus, Calendar as CalendarIcon, Clock, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ContentPlan } from '../types';

export const ContentPlanner: React.FC = () => {
  const [plans, setPlans] = useState<ContentPlan[]>([
    { 
      id: '1', 
      title: '3 Secrets to Growth', 
      status: 'Editing', 
      date: '2024-05-20', 
      hook: 'Stop doing this if you want to grow!', 
      hashtags: ['#growth', '#tips'] 
    },
    { 
      id: '2', 
      title: 'Day in the Life', 
      status: 'Planned', 
      date: '2024-05-21', 
      hook: 'How I manage my time as a creator', 
      hashtags: ['#vlog', '#productivity'] 
    },
  ]);

  const [isAdding, setIsAdding] = useState(false);
  const [newPlan, setNewPlan] = useState({ title: '', hook: '', date: '', hashtags: '' });

  const addPlan = () => {
    if (!newPlan.title) return;
    const plan: ContentPlan = {
      id: Date.now().toString(),
      title: newPlan.title,
      status: 'Planned',
      date: newPlan.date || new Date().toISOString().split('T')[0],
      hook: newPlan.hook,
      hashtags: newPlan.hashtags.split(',').map(t => t.trim()),
    };
    setPlans([...plans, plan]);
    setNewPlan({ title: '', hook: '', date: '', hashtags: '' });
    setIsAdding(false);
  };

  const deletePlan = (id: string) => {
    setPlans(plans.filter(p => p.id !== id));
  };

  const updateStatus = (id: string, status: ContentPlan['status']) => {
    setPlans(plans.map(p => p.id === id ? { ...p, status } : p));
  };

  return (
    <div className="p-8 space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-white">Content Planner</h2>
          <p className="text-zinc-400">Plan and organize your viral content strategy.</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="bg-cyan-500 hover:bg-cyan-400 text-white px-4 py-2 rounded-xl flex items-center gap-2 transition-colors font-medium"
        >
          <Plus className="w-5 h-5" />
          Add Video
        </button>
      </header>

      {isAdding && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }} 
          animate={{ opacity: 1, y: 0 }}
          className="bg-zinc-900 p-6 rounded-2xl border border-cyan-500/30 space-y-4"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input 
              className="bg-zinc-800 border border-zinc-700 text-white p-3 rounded-xl focus:ring-2 ring-cyan-500 outline-none"
              placeholder="Video Title"
              value={newPlan.title}
              onChange={e => setNewPlan({...newPlan, title: e.target.value})}
            />
            <input 
              className="bg-zinc-800 border border-zinc-700 text-white p-3 rounded-xl focus:ring-2 ring-cyan-500 outline-none"
              type="date"
              value={newPlan.date}
              onChange={e => setNewPlan({...newPlan, date: e.target.value})}
            />
            <input 
              className="bg-zinc-800 border border-zinc-700 text-white p-3 rounded-xl focus:ring-2 ring-cyan-500 outline-none"
              placeholder="Strong Hook (First 3 seconds)"
              value={newPlan.hook}
              onChange={e => setNewPlan({...newPlan, hook: e.target.value})}
            />
            <input 
              className="bg-zinc-800 border border-zinc-700 text-white p-3 rounded-xl focus:ring-2 ring-cyan-500 outline-none"
              placeholder="Hashtags (comma separated)"
              value={newPlan.hashtags}
              onChange={e => setNewPlan({...newPlan, hashtags: e.target.value})}
            />
          </div>
          <div className="flex justify-end gap-3">
            <button onClick={() => setIsAdding(false)} className="text-zinc-400 hover:text-white px-4 py-2">Cancel</button>
            <button onClick={addPlan} className="bg-cyan-500 hover:bg-cyan-400 text-white px-6 py-2 rounded-xl font-medium">Save Plan</button>
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-1 gap-4">
        <AnimatePresence>
          {plans.map((plan) => (
            <motion.div 
              key={plan.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="bg-zinc-900 p-5 rounded-2xl border border-zinc-800 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="flex gap-4 items-center">
                <div className="p-3 bg-zinc-800 rounded-xl text-cyan-400">
                  <CalendarIcon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-lg">{plan.title}</h4>
                  <div className="flex items-center gap-3 text-zinc-400 text-sm mt-1">
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {plan.date}</span>
                    <span className="text-zinc-600">•</span>
                    <span className="italic">"{plan.hook}"</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <select 
                  value={plan.status} 
                  onChange={(e) => updateStatus(plan.id, e.target.value as ContentPlan['status'])}
                  className="bg-zinc-800 text-zinc-300 text-sm border border-zinc-700 rounded-lg px-3 py-1 focus:ring-2 ring-cyan-500 outline-none"
                >
                  <option value="Planned">Planned</option>
                  <option value="Filming">Filming</option>
                  <option value="Editing">Editing</option>
                  <option value="Posted">Posted</option>
                </select>
                <button 
                  onClick={() => deletePlan(plan.id)}
                  className="p-2 text-zinc-500 hover:text-red-400 transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {plans.length === 0 && (
          <div className="text-center py-20 text-zinc-500">
            <p>No content planned yet. Start by adding your first viral video idea!</p>
          </div>
        )}
      </div>
    </div>
  );
};
