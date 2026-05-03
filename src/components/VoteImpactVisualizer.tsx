import React, { useState } from 'react';
import { motion } from 'motion/react';
import { TrendingUp, Users, AlertTriangle } from 'lucide-react';
import { cn } from '../lib/utils';

export const VoteImpactVisualizer: React.FC = () => {
  const [turnout, setTurnout] = useState(65);
  const [youthSwing, setYouthSwing] = useState(5);

  // Simplified logic for showing how a few votes change margins
  const baseMargin = 1200; 
  const currentMargin = baseMargin - ((turnout - 50) * 100) + (youthSwing * 150);
  const isFlipped = currentMargin < 0;

  return (
    <div className="bg-slate-900 rounded-[32px] p-8 md:p-12 border-b-8 border-indigo-500 shadow-xl text-white font-sans overflow-hidden relative">
      <div className="absolute top-0 right-0 p-32 bg-indigo-500/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
      
      <div className="relative z-10">
        <h2 className="text-3xl font-black mb-2 flex items-center gap-3">
          <TrendingUp className="w-8 h-8 text-indigo-400" />
          Vote Impact Visualizer
        </h2>
        <p className="text-slate-400 font-medium mb-8 max-w-2xl">
          See how a slight increase in voter turnout or a shift in the youth vote can completely flip the outcome in a typical constituency. Even 1,000 votes matter.
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Controls */}
          <div className="space-y-8 bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
            <div>
               <div className="flex justify-between mb-2">
                 <label className="text-sm font-bold text-slate-300 uppercase tracking-widest">Voter Turnout (%)</label>
                 <span className="text-indigo-400 font-black">{turnout}%</span>
               </div>
               <input 
                 type="range" 
                 min="40" max="90" 
                 value={turnout} 
                 onChange={(e) => setTurnout(parseInt(e.target.value))}
                 className="w-full accent-indigo-500"
               />
               <p className="text-xs text-slate-500 mt-2">Historical average is ~67%. Move to see impact.</p>
            </div>

            <div>
               <div className="flex justify-between mb-2">
                 <label className="text-sm font-bold text-slate-300 uppercase tracking-widest">Youth Vote Swing (%)</label>
                 <span className="text-emerald-400 font-black">{youthSwing}%</span>
               </div>
               <input 
                 type="range" 
                 min="-15" max="15" 
                 value={youthSwing} 
                 onChange={(e) => setYouthSwing(parseInt(e.target.value))}
                 className="w-full accent-emerald-500"
               />
               <p className="text-xs text-slate-500 mt-2">Shows how first-time voters influence the margin.</p>
            </div>
          </div>

          {/* Visualization */}
          <div className="flex flex-col justify-center items-center">
            <div className="text-center mb-6">
               <h4 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-2">Simulated Outcome</h4>
               <motion.div 
                 key={isFlipped ? 'flipped' : 'original'}
                 initial={{ scale: 0.8, opacity: 0 }}
                 animate={{ scale: 1, opacity: 1 }}
                 className={cn(
                   "text-5xl font-black",
                   isFlipped ? "text-emerald-400" : "text-blue-400"
                 )}
               >
                 {isFlipped ? "Challenger Wins" : "Incumbent Retains"}
               </motion.div>
               <div className="text-xl font-bold text-slate-500 mt-2">
                 Margin: <span className="text-white">{Math.abs(currentMargin).toLocaleString()} votes</span>
               </div>
            </div>

            {Math.abs(currentMargin) < 500 && (
               <motion.div 
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 className="bg-amber-500/20 text-amber-300 px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 border border-amber-500/30"
               >
                 <AlertTriangle className="w-4 h-4" />
                 Razor-thin margin! Every single vote counts here.
               </motion.div>
            )}
            {Math.abs(currentMargin) >= 500 && (
               <div className="bg-slate-800 text-slate-400 px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2">
                 <Users className="w-4 h-4" />
                 Your community decides the future.
               </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
