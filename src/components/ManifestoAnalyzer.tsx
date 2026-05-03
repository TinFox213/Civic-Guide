import React, { useState } from 'react';
import { FileText, Loader2, Target, ListChecks, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { analyzeManifesto } from '../services/geminiService';
import { useLanguage } from '../context/LanguageContext';
import { useUser } from '../context/UserContext';
import { cn } from '../lib/utils';

interface AnalysisResult {
  summary: string;
  keyPromises: string[];
  targetDemographic: string;
  sentiment: 'positive' | 'negative' | 'neutral' | 'urgent';
}

export const ManifestoAnalyzer: React.FC = () => {
  const [text, setText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const { language } = useLanguage();
  const { addCivicScore } = useUser();

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    setIsLoading(true);
    setResult(null);

    try {
      const response = await analyzeManifesto(text, language);
      setResult(response as AnalysisResult);
      addCivicScore(15, 'manifesto');
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-[32px] p-8 md:p-12 shadow-sm border-b-8 border-indigo-500 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-bl-full pointer-events-none" />
      
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600">
            <FileText className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-3xl font-black text-slate-900 leading-tight">Manifesto & Speech Analyzer</h2>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-xs mt-1">Extract key promises instantly</p>
          </div>
        </div>

        <p className="text-slate-600 mb-8 font-medium">
          Paste an excerpt from a political speech or party manifesto. Our AI will break down the key policies, target demographic, and overall tone to help you making an informed decision without the fluff.
        </p>

        <form onSubmit={handleAnalyze} className="space-y-4 relative z-10">
          <div>
            <label htmlFor="manifestoText" className="sr-only">Manifesto or Speech Text</label>
            <textarea
              id="manifestoText"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste speech or manifesto text here... (e.g., 'We promise to deliver 100 days of guaranteed employment...')"
              className="w-full bg-slate-50 border-2 border-slate-200 text-slate-900 placeholder:text-slate-400 rounded-2xl p-4 min-h-[160px] focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all font-medium resize-y"
              disabled={isLoading}
              aria-required="true"
            />
          </div>
          
          <button
            type="submit"
            disabled={isLoading || !text.trim()}
            className="w-full sm:w-auto px-8 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-black py-4 rounded-xl transition-all disabled:opacity-50 shadow-md"
            aria-live="polite"
          >
            {isLoading ? (
              <><Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" /> Analyzing Content...</>
            ) : (
              <><FileText className="w-5 h-5" aria-hidden="true" /> Extract Insights</>
            )}
          </button>
        </form>

        <AnimatePresence mode="wait">
          {result && !isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="mt-8 bg-indigo-50 rounded-3xl p-6 md:p-8 border-2 border-indigo-100"
              aria-live="polite"
            >
              <h3 className="text-xl font-black text-indigo-950 mb-6 flex items-center gap-2">
                <Activity className="w-6 h-6 text-indigo-600" aria-hidden="true" />
                Analysis Results
              </h3>
              
              <div className="space-y-6">
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-indigo-100/50">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="text-xs font-black uppercase tracking-widest text-indigo-400">Executive Summary (Powered by Google Search Grounding)</h4>
                    <a 
                      href={`https://mail.google.com/mail/?view=cm&fs=1&su=Political%20Manifesto%20Summary&body=${encodeURIComponent(result.summary)}`}
                      target="_blank" rel="noopener noreferrer"
                      className="text-[10px] bg-red-50 text-red-600 hover:bg-red-100 px-2 py-1 rounded font-bold uppercase tracking-wider flex items-center gap-1 transition-colors"
                    >
                      Share via Gmail
                    </a>
                  </div>
                  <p className="text-slate-700 font-medium">{result.summary}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white p-5 rounded-2xl shadow-sm border border-indigo-100/50">
                    <h4 className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-indigo-400 mb-4">
                      <ListChecks className="w-4 h-4" aria-hidden="true" />
                      Key Promises
                    </h4>
                    <ul className="space-y-3">
                      {result.keyPromises.map((promise, index) => (
                        <li key={index} className="flex gap-3 text-sm text-slate-700 font-medium">
                          <span className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0 font-black text-[10px]">
                            {index + 1}
                          </span>
                          {promise}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-white p-5 rounded-2xl shadow-sm border border-indigo-100/50">
                      <h4 className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-indigo-400 mb-2">
                        <Target className="w-4 h-4" aria-hidden="true" />
                        Target Demographic
                      </h4>
                      <p className="text-slate-700 font-medium">{result.targetDemographic}</p>
                    </div>

                    <div className="bg-white p-5 rounded-2xl shadow-sm border border-indigo-100/50">
                      <h4 className="text-xs font-black uppercase tracking-widest text-indigo-400 mb-2">Detected Tone</h4>
                      <div className="flex items-center gap-2">
                        <span className={cn(
                          "px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest",
                          result.sentiment === 'positive' && "bg-green-100 text-green-700",
                          result.sentiment === 'negative' && "bg-red-100 text-red-700",
                          result.sentiment === 'neutral' && "bg-slate-100 text-slate-700",
                          result.sentiment === 'urgent' && "bg-orange-100 text-orange-700"
                        )}>
                          {result.sentiment}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
