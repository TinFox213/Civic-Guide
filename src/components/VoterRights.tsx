import React, { useState } from 'react';
import { Shield, BookOpen, UserX, ThumbsDown, Info, Scale } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'motion/react';

const RIGHTS = [
  {
    id: 'know',
    title: 'Right to Know',
    icon: <BookOpen className="w-6 h-6" />,
    description: 'Voters have the right to know the full background of candidates, including their educational qualifications, assets, and criminal records (if any).'
  },
  {
    id: 'nota',
    title: 'NOTA (None of the Above)',
    icon: <ThumbsDown className="w-6 h-6" />,
    description: 'If a voter feels no candidate is suitable, they can exercise their right to reject all candidates in the constituency by pressing NOTA on the EVM.'
  },
  {
    id: 'tendered',
    title: 'Tendered Vote',
    icon: <UserX className="w-6 h-6" />,
    description: 'If someone has already voted in your name, you can still cast your vote using a "Tendered Ballot Paper" after proving your identity to the Presiding Officer.'
  },
  {
    id: 'disabled',
    title: 'Voting Aids for PwD',
    icon: <Scale className="w-6 h-6" />,
    description: 'Persons with Disabilities (PwD) have the right to accessible polling stations, wheelchair ramps, Braille EVMs, and companion assistance for casting votes.'
  }
];

export const VoterRights: React.FC = () => {
  const { language } = useLanguage();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 font-sans" id="voter-rights">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-black text-slate-800 flex items-center justify-center gap-3">
          Know Your Rights
          <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full uppercase tracking-wider">Essential</span>
        </h2>
        <p className="text-slate-500 mt-2 font-medium">
          {language === 'English' ? "Understand your constitutional rights as an active citizen." : "सक्रिय नागरिक के रूप में अपने अधिकारों को समझें"}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {RIGHTS.map((right) => (
          <motion.div
            key={right.id}
            layout
            onClick={() => setExpandedId(expandedId === right.id ? null : right.id)}
            className={cn(
              "p-6 rounded-2xl border-2 cursor-pointer transition-all",
              expandedId === right.id ? "bg-purple-50 border-purple-300" : "bg-white border-slate-100 hover:border-purple-200"
            )}
          >
            <div className="flex items-start gap-4">
              <div className={cn("p-3 rounded-xl", expandedId === right.id ? "bg-purple-200 text-purple-800" : "bg-slate-100 text-slate-600")}>
                {right.icon}
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg text-slate-800 leading-tight mb-1">{right.title}</h3>
                {expandedId !== right.id && (
                   <p className="text-sm text-slate-400 font-medium">Click to learn more</p>
                )}
                {expandedId === right.id && (
                   <motion.div
                     initial={{ opacity: 0, height: 0 }}
                     animate={{ opacity: 1, height: 'auto' }}
                     className="mt-3 text-slate-600 text-sm font-medium leading-relaxed bg-white p-4 rounded-xl border border-purple-100 shadow-sm"
                   >
                     {right.description}
                   </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-8 bg-slate-900 rounded-2xl p-6 text-white flex items-center gap-4">
         <Shield className="w-10 h-10 text-emerald-400 flex-shrink-0" />
         <div>
            <h4 className="font-black text-lg">Your vote is secret and secure</h4>
            <p className="text-slate-400 text-sm">Under the Conduct of Elections Rules, no one can force you to reveal who you voted for.</p>
         </div>
      </div>
    </div>
  );
};
