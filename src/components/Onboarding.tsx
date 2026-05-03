import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useUser, UserPersona } from '../context/UserContext';
import { Users, GraduationCap, Plane, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';

export const Onboarding: React.FC = () => {
  const { persona, setPersona, hasSeenOnboarding, completeOnboarding } = useUser();

  if (hasSeenOnboarding) return null;

  const personas: { type: UserPersona; icon: any; desc: string }[] = [
    { type: 'General', icon: Users, desc: 'Setup a standard voting experience' },
    { type: 'First-Time Voter', icon: GraduationCap, desc: 'Extra guidance & interactive tutorials for beginners' },
    { type: 'Senior Citizen', icon: Sparkles, desc: 'High contrast & simplified assistance' },
    { type: 'NRI', icon: Plane, desc: 'Overseas voting rules & postal ballot info' },
  ];

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm"
      >
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 20, opacity: 0 }}
          className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full relative max-h-[90vh] md:max-h-[80vh] flex flex-col overflow-hidden"
          role="dialog"
          aria-labelledby="onboarding-title"
        >
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-indigo-600 z-10" />
          
          <div className="p-6 sm:p-8 overflow-y-auto flex-1 mt-2">
            <h2 id="onboarding-title" className="text-3xl font-black text-slate-800 mb-2">Welcome to CivicGuide</h2>
          <p className="text-slate-600 mb-8 font-medium">To give you the most accurate help, how would you describe yourself?</p>
          
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            {personas.map((p) => {
              const Icon = p.icon;
              const isActive = persona === p.type;
              return (
                <button
                  key={p.type}
                  onClick={() => setPersona(p.type)}
                  className={cn(
                    "flex items-start p-4 border-2 rounded-2xl text-left transition-all",
                    isActive 
                      ? "border-blue-600 bg-blue-50 ring-4 ring-blue-600/20" 
                      : "border-slate-200 hover:border-blue-300 hover:bg-slate-50"
                  )}
                  aria-pressed={isActive}
                >
                  <div className={cn(
                    "p-3 rounded-full mr-4 transition-colors",
                    isActive ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-500"
                  )}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className={cn("font-bold text-lg mb-1", isActive ? "text-blue-900" : "text-slate-700")}>
                      {p.type}
                    </div>
                    <div className="text-sm text-slate-500 leading-tight">
                      {p.desc}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col-reverse sm:flex-row justify-between items-stretch sm:items-center gap-4 pt-4 border-t border-slate-100">
            <button
              onClick={() => {
                localStorage.clear();
                window.location.reload();
              }}
              className="text-slate-500 hover:text-red-600 hover:bg-red-50 font-bold py-3 px-6 rounded-xl transition-all"
            >
              Clear Past Data
            </button>
            <button
              onClick={completeOnboarding}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl transition-all active:scale-95 shadow-lg shadow-blue-600/20 w-full sm:w-auto text-center"
            >
              Start Exploring
            </button>
          </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
