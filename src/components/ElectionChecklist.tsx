import React, { useState, useEffect } from 'react';
import { CheckSquare, Square, Printer, CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLanguage } from '../context/LanguageContext';
import { useUser } from '../context/UserContext';
import { motion } from 'motion/react';

const TASKS = [
  { id: 't1', title: 'Verify Name in Voter List', description: 'Ensure your name appears on the final electoral roll.' },
  { id: 't2', title: 'Find Voting Booth', description: 'Use the Locator to find your exact polling station.' },
  { id: 't3', title: 'Keep Voter Slip Ready', description: 'Keep the hard copy or digital form of your voter slip.' },
  { id: 't4', title: 'Valid ID Card', description: 'EPIC (Voter ID), Aadhaar, Passport, or PAN card.' },
  { id: 't5', title: 'Review Candidates', description: 'Analyze manifestos and compare candidates before voting.' },
];

export const ElectionChecklist: React.FC = () => {
  const { language } = useLanguage();
  const { addCivicScore } = useUser();
  const [completedTasks, setCompletedTasks] = useState<Set<string>>(new Set());

  const toggleTask = (id: string) => {
    setCompletedTasks(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
        if (next.size === TASKS.length) {
           addCivicScore(25, 'checklist_complete');
        }
      }
      return next;
    });
  };

  const progress = Math.round((completedTasks.size / TASKS.length) * 100);

  return (
    <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 font-sans" id="election-checklist">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
        <div>
          <h2 className="text-3xl font-black text-slate-800 flex items-center gap-3">
            Election Day Checklist
            {progress === 100 && <CheckCircle2 className="w-8 h-8 text-emerald-500" />}
          </h2>
          <p className="text-slate-500 mt-2 font-medium">
            {language === 'English' ? "Make sure you have everything ready before heading to the polls." : "मतदान पर जाने से पहले अपनी तैयारी जांचें"}
          </p>
        </div>
        
        <div className="bg-slate-50 px-6 py-4 rounded-2xl border border-slate-200 text-center min-w-[140px]">
          <div className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-1">Status</div>
          <div className={cn("text-3xl font-black", progress === 100 ? "text-emerald-600" : "text-blue-600")}>
            {progress}%
          </div>
        </div>
      </div>

      <div className="w-full bg-slate-100 h-2 rounded-full mb-8 overflow-hidden">
         <motion.div 
           initial={{ width: 0 }} 
           animate={{ width: `${progress}%` }} 
           className={cn("h-full transition-all duration-500", progress === 100 ? "bg-emerald-500" : "bg-blue-600")}
         />
      </div>

      <div className="space-y-3">
        {TASKS.map(task => {
          const isDone = completedTasks.has(task.id);
          return (
            <div 
              key={task.id} 
              onClick={() => toggleTask(task.id)}
              className={cn(
                "group flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all",
                isDone ? "bg-emerald-50/50 border-emerald-200" : "bg-white border-slate-100 hover:border-slate-300"
              )}
            >
              <div className="flex-shrink-0 relative flex items-center justify-center">
                {isDone ? (
                  <CheckSquare className="w-8 h-8 text-emerald-500" />
                ) : (
                  <Square className="w-8 h-8 text-slate-300 group-hover:text-slate-400" />
                )}
              </div>
              <div>
                <h3 className={cn("font-bold text-lg leading-tight transition-colors", isDone ? "text-emerald-900 line-through opacity-70" : "text-slate-800")}>
                  {task.title}
                </h3>
                <p className={cn("text-sm font-medium transition-colors", isDone ? "text-emerald-700/60" : "text-slate-500")}>
                  {task.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 pt-6 border-t border-slate-100 flex justify-end">
        <button 
          onClick={() => window.print()} 
          className="flex items-center gap-2 text-slate-600 font-bold bg-slate-100 hover:bg-slate-200 px-6 py-3 rounded-xl transition-colors"
        >
          <Printer className="w-5 h-5" />
          Print Checklist
        </button>
      </div>
    </div>
  );
};
