import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, X, UserSearch, AlertCircle, RefreshCcw } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLanguage } from '../context/LanguageContext';
import { useUser } from '../context/UserContext';
import confetti from 'canvas-confetti';

const STANCES = [
  { id: 's1', policy: 'Universal Basic Income of ₹5000/month for low-income families.', candidate: 'Aisha Rahman', party: 'Progressive Alliance' },
  { id: 's2', policy: 'Strict laws against single-use plastics and high carbon taxes.', candidate: 'Meera Desai', party: 'Independent' },
  { id: 's3', policy: 'Deregulation of local businesses to promote free-market growth.', candidate: 'Rajendra Singh', party: 'Development Front' },
  { id: 's4', policy: 'Mandatory 1-year civic service for all college graduates.', candidate: 'Rajendra Singh', party: 'Development Front' },
  { id: 's5', policy: 'Subsidize higher education fully by increasing corporate tax.', candidate: 'Aisha Rahman', party: 'Progressive Alliance' },
  { id: 's6', policy: '100% renewable energy transition within the next decade.', candidate: 'Meera Desai', party: 'Independent' },
];

export const PolicyMatchmaker: React.FC = () => {
  const { language } = useLanguage();
  const { addCivicScore } = useUser();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState(false);

  // Derive top candidate
  const getTopCandidate = () => {
    let top = { name: '', score: -1 };
    for (const [candidate, score] of Object.entries(scores)) {
      if (score > top.score) {
        top = { name: candidate, score };
      }
    }
    return top.name;
  };

  const handleSwipe = (likes: boolean) => {
    const current = STANCES[currentIndex];
    if (likes) {
      setScores(prev => ({
        ...prev,
        [current.candidate]: (prev[current.candidate] || 0) + 1
      }));
    }

    if (currentIndex + 1 < STANCES.length) {
      setCurrentIndex(curr => curr + 1);
    } else {
      setFinished(true);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
      addCivicScore(20, 'matchmaker');
    }
  };

  const reset = () => {
    setCurrentIndex(0);
    setScores({});
    setFinished(false);
  };

  return (
    <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 overflow-hidden relative font-sans" id="policy-matchmaker">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-black text-slate-800 flex items-center justify-center gap-3">
          Blind Policy Matchmaker
          <span className="text-xs bg-rose-100 text-rose-700 px-2 py-1 rounded-full uppercase tracking-wider">Bias Free</span>
        </h2>
        <p className="text-slate-500 mt-2 font-medium">
          {language === 'English' ? "Vote on policies without knowing the candidate to find your true match." : "उम्मीदवार जाने बिना नीतियों पर वोट करें"}
        </p>
      </div>

      <div className="max-w-md mx-auto h-[400px] relative">
        <AnimatePresence mode="popLayout">
          {!finished ? (
            <motion.div
              key={currentIndex}
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 1.1, opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 flex flex-col"
            >
              <div className="flex-1 bg-slate-900 text-white rounded-3xl p-8 flex flex-col justify-center items-center text-center shadow-2xl relative border border-slate-700">
                <div className="absolute top-4 left-0 right-0 flex justify-center gap-1">
                  {STANCES.map((_, i) => (
                    <div key={i} className={cn("h-1.5 rounded-full transition-all", i < currentIndex ? "bg-emerald-500 w-6" : i === currentIndex ? "bg-white w-6" : "bg-slate-700 w-3")} />
                  ))}
                </div>
                <AlertCircle className="w-12 h-12 text-slate-600 mb-6" />
                <h3 className="text-2xl font-black leading-tight mb-4">{STANCES[currentIndex].policy}</h3>
                <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Do you support this?</p>
              </div>

              <div className="flex justify-center gap-6 mt-6">
                <button
                  onClick={() => handleSwipe(false)}
                  className="w-16 h-16 rounded-full bg-white text-rose-500 shadow-xl border-2 border-slate-100 flex items-center justify-center hover:bg-rose-50 hover:border-rose-200 transition-all active:scale-95"
                >
                  <X className="w-8 h-8" />
                </button>
                <button
                  onClick={() => handleSwipe(true)}
                  className="w-16 h-16 rounded-full bg-white text-emerald-500 shadow-xl border-2 border-slate-100 flex items-center justify-center hover:bg-emerald-50 hover:border-emerald-200 transition-all active:scale-95"
                >
                  <Check className="w-8 h-8" />
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="h-full bg-indigo-50 border-2 border-indigo-200 rounded-3xl p-8 flex flex-col items-center justify-center text-center shadow-inner"
            >
              <UserSearch className="w-16 h-16 text-indigo-500 mb-4" />
              <h3 className="text-slate-500 font-bold uppercase tracking-widest text-xs mb-2">Your Top Match</h3>
              <div className="text-4xl font-black text-slate-900 mb-2">{getTopCandidate()}</div>
              
              <div className="w-full mt-6 space-y-3">
                <p className="text-sm font-bold text-slate-600 border-b border-indigo-200 pb-2">Based on your policy preferences, this candidate aligns most closely with your views.</p>
                <div className="flex justify-between items-center bg-white p-3 rounded-xl border border-indigo-100">
                   <span className="font-bold text-slate-700">Alignment Score:</span>
                   <span className="font-black text-indigo-600">{Math.round((scores[getTopCandidate()] || 0) / 3 * 100)}%</span>
                </div>
              </div>

              <button onClick={reset} className="mt-8 flex items-center gap-2 text-indigo-600 font-bold hover:bg-indigo-100 px-6 py-3 rounded-full transition-colors">
                <RefreshCcw className="w-4 h-4" /> Start Over
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
