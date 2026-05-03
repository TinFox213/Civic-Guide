import React, { useState } from 'react';
import { ShieldCheck, UserCheck, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { useUser } from '../context/UserContext';
import { useLanguage } from '../context/LanguageContext';

export const ElectionReadinessScore: React.FC = () => {
  const { addCivicScore } = useUser();
  const { language } = useLanguage();
  
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  
  const questions = [
    { id: 'q1', text: 'I am registered to vote' },
    { id: 'q2', text: 'I have a valid Voter ID (EPIC)' },
    { id: 'q3', text: 'I know my polling booth location' },
    { id: 'q4', text: 'I have researched the candidates' },
    { id: 'q5', text: 'I know the polling date for my phase' },
  ];

  const handleAnswer = (id: string, value: boolean) => {
    setAnswers(prev => ({ ...prev, [id]: value }));
    if (Object.keys(answers).length === questions.length - 1 && value) {
      addCivicScore(20, 'readiness_check');
    }
  };

  const score = Object.values(answers).filter(Boolean).length;
  const isComplete = Object.keys(answers).length === questions.length;
  const percentage = (score / questions.length) * 100;

  return (
    <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 font-sans">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
          <UserCheck className="w-8 h-8" />
        </div>
        <div>
          <h2 className="text-2xl font-black text-slate-800">
            {language === 'English' ? 'Election Readiness Score' : 'चुनाव तैयारी स्कोर'}
          </h2>
          <p className="text-slate-500 font-medium">Find out how prepared you are for Election Day.</p>
        </div>
      </div>

      <div className="space-y-4 mb-8">
        {questions.map((q) => (
          <div key={q.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
            <span className="font-bold text-slate-700 text-sm md:text-base">{q.text}</span>
            <div className="flex gap-2">
              <button
                onClick={() => handleAnswer(q.id, true)}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-bold transition-all border-2",
                  answers[q.id] === true 
                    ? "bg-green-500 border-green-500 text-white" 
                    : "bg-white border-slate-200 text-slate-500 hover:border-green-400"
                )}
              >
                Yes
              </button>
              <button
                onClick={() => handleAnswer(q.id, false)}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-bold transition-all border-2",
                  answers[q.id] === false 
                    ? "bg-red-500 border-red-500 text-white" 
                    : "bg-white border-slate-200 text-slate-500 hover:border-red-400"
                )}
              >
                No
              </button>
            </div>
          </div>
        ))}
      </div>

      {isComplete && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className={cn(
            "p-6 rounded-2xl flex items-center gap-6",
            percentage === 100 ? "bg-green-100 text-green-900 border border-green-200" : "bg-amber-100 text-amber-900 border border-amber-200"
          )}
        >
          <div className="w-20 h-20 rounded-full border-4 border-current flex items-center justify-center shrink-0">
            <span className="text-2xl font-black">{percentage}%</span>
          </div>
          <div>
            <h3 className="text-xl font-black mb-1">
              {percentage === 100 ? "You're 100% Ready!" : "Almost There!"}
            </h3>
            <p className="font-medium text-sm">
              {percentage === 100 
                ? "You have completed all necessary steps. Don't forget to vote!" 
                : "You still have some tasks left. Use the timeline and resources below to complete them."
              }
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
};
