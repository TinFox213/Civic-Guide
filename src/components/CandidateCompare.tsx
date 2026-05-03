import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, CheckCircle2, XCircle, ArrowRight, Scale } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLanguage } from '../context/LanguageContext';
import { useUser } from '../context/UserContext';

const CANDIDATES = [
  {
    id: 'c1',
    name: 'Aisha Rahman',
    party: 'Progressive Alliance',
    experience: '12 years in Public Policy',
    stance: {
      education: 'Increase funding for primary schools by 15%',
      infrastructure: 'Extend metro line to suburban areas',
      healthcare: 'Build 3 new community clinics',
      environment: 'Transition city fleet to EV by 2030',
    }
  },
  {
    id: 'c2',
    name: 'Rajendra Singh',
    party: 'Development Front',
    experience: 'Former City Mayor (2 Terms)',
    stance: {
      education: 'Focus on vocational training programs',
      infrastructure: 'Build new highway overpasses',
      healthcare: 'Subsidize private healthcare insurance',
      environment: 'Incentivize local recycling businesses',
    }
  },
  {
    id: 'c3',
    name: 'Meera Desai',
    party: 'Independent',
    experience: 'Environmental Activist & Lawyer',
    stance: {
      education: 'Free public college tuition for low-income students',
      infrastructure: 'Prioritize protected bike lanes and pedestrian zones',
      healthcare: 'Universal mental health coverage',
      environment: 'Strict bans on single-use plastics',
    }
  }
];

const TOPICS = ['education', 'infrastructure', 'healthcare', 'environment'] as const;

export const CandidateCompare: React.FC = () => {
  const { language } = useLanguage();
  const { addCivicScore } = useUser();
  const [selectedCandidates, setSelectedCandidates] = useState<string[]>(['c1', 'c2']);
  const [hasCompared, setHasCompared] = useState(false);

  const toggleCandidate = (id: string) => {
    setSelectedCandidates(prev => {
      if (prev.includes(id)) {
         return prev.filter(c => c !== id);
      } else {
         if (prev.length >= 2) {
            return [prev[1], id];
         }
         return [...prev, id];
      }
    });
  };

  const selectedData = selectedCandidates.map(id => CANDIDATES.find(c => c.id === id)!).filter(Boolean);

  const handleScoreAssignment = () => {
    if (!hasCompared && selectedCandidates.length === 2) {
      addCivicScore(15, 'compared_candidates');
      setHasCompared(true);
    }
  };

  return (
    <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 font-sans" id="candidate-compare" onMouseEnter={handleScoreAssignment}>
      <div className="text-center mb-10">
        <h2 className="text-3xl font-black text-slate-800 flex items-center justify-center gap-3">
          Candidate Stance Comparator
          <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full uppercase tracking-wider">Unbiased</span>
        </h2>
        <p className="text-slate-500 mt-2 font-medium">
          {language === 'English' ? "Select two candidates to compare their key policies side-by-side." : "दो उम्मीदवारों की नीतियों की तुलना करें"}
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-3 mb-8">
        {CANDIDATES.map(candidate => {
           const isSelected = selectedCandidates.includes(candidate.id);
           return (
             <button
               key={candidate.id}
               onClick={() => toggleCandidate(candidate.id)}
               className={cn(
                 "px-4 py-2 rounded-xl text-sm font-bold border-2 transition-all",
                 isSelected ? "border-slate-900 bg-slate-900 text-white" : "border-slate-200 bg-white text-slate-600 hover:border-slate-400"
               )}
             >
               {candidate.name}
             </button>
           );
        })}
      </div>

      {selectedData.length === 2 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-2 border-slate-200 rounded-2xl overflow-hidden">
          {selectedData.map((candidate, idx) => (
             <div key={candidate.id} className={cn("p-6", idx === 0 ? "bg-slate-50 border-b-2 md:border-b-0 md:border-r-2 border-slate-200" : "bg-white")}>
                <div className="flex items-center gap-4 mb-6">
                   <div className={cn("w-12 h-12 rounded-full flex items-center justify-center text-white font-black text-lg", idx === 0 ? "bg-blue-600" : "bg-amber-500")}>
                      {candidate.name.charAt(0)}
                   </div>
                   <div>
                      <h3 className="font-black text-xl text-slate-900 leading-tight">{candidate.name}</h3>
                      <p className="text-xs font-bold uppercase tracking-widest text-slate-500">{candidate.party}</p>
                   </div>
                </div>

                <div className="space-y-6">
                   {TOPICS.map(topic => (
                      <div key={topic}>
                         <div className="flex items-center gap-2 mb-2">
                           <Scale className="w-4 h-4 text-slate-400" />
                           <h4 className="text-sm font-black uppercase tracking-wider text-slate-700">{topic}</h4>
                         </div>
                         <p className="text-base text-slate-600 font-medium bg-white p-4 rounded-xl border border-slate-100 shadow-sm min-h-[80px]">
                           {candidate.stance[topic]}
                         </p>
                      </div>
                   ))}
                </div>
             </div>
          ))}
        </div>
      ) : (
        <div className="text-center p-12 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
           <Users className="w-12 h-12 text-slate-300 mx-auto mb-4" />
           <p className="font-bold text-slate-600">Please select exactly two candidates to compare.</p>
        </div>
      )}
    </div>
  );
};
