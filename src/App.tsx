/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense, lazy, useState } from 'react';
import { Header } from './components/Header';
import { Timeline } from './components/Timeline';
import { ErrorBoundary } from './components/ErrorBoundary';
import { CheckSquare, Target, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from './lib/utils';

// Lazy load components
const ChatAssistant = lazy(() => import('./components/ChatAssistant').then(m => ({ default: m.ChatAssistant })));
const Resources = lazy(() => import('./components/Resources').then(m => ({ default: m.Resources })));
const CivicQuiz = lazy(() => import('./components/CivicQuiz').then(m => ({ default: m.CivicQuiz })));
const ReminderSetup = lazy(() => import('./components/ReminderSetup').then(m => ({ default: m.ReminderSetup })));
const UserProfile = lazy(() => import('./components/UserProfile').then(m => ({ default: m.UserProfile })));
const FactChecker = lazy(() => import('./components/FactChecker').then(m => ({ default: m.FactChecker })));
const ManifestoAnalyzer = lazy(() => import('./components/ManifestoAnalyzer').then(m => ({ default: m.ManifestoAnalyzer })));
const EVMSimulator = lazy(() => import('./components/EVMSimulator').then(m => ({ default: m.EVMSimulator })));
const ElectionTrends = lazy(() => import('./components/ElectionTrends').then(m => ({ default: m.ElectionTrends })));
const CandidateCompare = lazy(() => import('./components/CandidateCompare').then(m => ({ default: m.CandidateCompare })));
const PollingBoothLocator = lazy(() => import('./components/PollingBoothLocator').then(m => ({ default: m.PollingBoothLocator })));
const VoterRights = lazy(() => import('./components/VoterRights').then(m => ({ default: m.VoterRights })));
const ElectionChecklist = lazy(() => import('./components/ElectionChecklist').then(m => ({ default: m.ElectionChecklist })));
const PolicyMatchmaker = lazy(() => import('./components/PolicyMatchmaker').then(m => ({ default: m.PolicyMatchmaker })));
const DeepfakeDefense = lazy(() => import('./components/DeepfakeDefense').then(m => ({ default: m.DeepfakeDefense })));
const VoterTutorials = lazy(() => import('./components/VoterTutorials').then(m => ({ default: m.VoterTutorials })));
const VoteImpactVisualizer = lazy(() => import('./components/VoteImpactVisualizer').then(m => ({ default: m.VoteImpactVisualizer })));
const ElectionReadinessScore = lazy(() => import('./components/ElectionReadinessScore').then(m => ({ default: m.ElectionReadinessScore })));

const LoadingSection = () => (

  <div className="flex justify-center p-12 bg-white rounded-3xl animate-pulse">
    <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
  </div>
);

import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { UserProvider } from './context/UserContext';
import { Onboarding } from './components/Onboarding';

export default function App() {
  const [checkedItems, setCheckedItems] = useState<string[]>([]);
  
  return (
    <LanguageProvider>
      <AppContent checkedItems={checkedItems} setCheckedItems={setCheckedItems} />
    </LanguageProvider>
  );
}

function AppContent({ checkedItems, setCheckedItems }: { checkedItems: string[], setCheckedItems: React.Dispatch<React.SetStateAction<string[]>> }) {
  const { t } = useLanguage();

  const checklistItems = [
    { id: 'c1', label: t('c_status') || 'Check Registration Status' },
    { id: 'c2', label: t('c_id') || 'Verify Identification Docs' },
    { id: 'c3', label: t('c_locate') || 'Locate Polling Place' },
    { id: 'c4', label: t('c_research') || 'Research Local Candidates' },
  ];

  const toggleItem = (id: string) => {
    setCheckedItems(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  return (
      <UserProvider>
        <div className="min-h-screen bg-[#F0F4FF] font-sans selection:bg-blue-200 selection:text-blue-900">
          <Onboarding />
          <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-blue-600 text-white px-4 py-2 rounded-xl z-50 font-black focus:outline-none focus:ring-4 focus:ring-blue-300">
            {t('skip_content')}
          </a>
      <Header />
      
      <main id="main-content" tabIndex={-1} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 space-y-12 focus:outline-none" aria-label="Main Content">
        {/* Hero Section */}
        <section className="bg-white rounded-[32px] p-8 md:p-12 border-b-8 border-yellow-400 shadow-sm flex flex-col lg:flex-row justify-between items-center gap-8">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-4xl md:text-6xl font-black text-slate-900 leading-tight mb-6"
            >
              The <span className="text-blue-600">Civic Playbook</span> for 2026.
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-slate-600 max-w-xl mb-10 leading-relaxed font-medium"
            >
              Every vote tells a story. We provide the tools to make yours count through education, tracking, and AI-powered assistance.
            </motion.p>
            <div className="flex flex-wrap gap-4">
              <a 
                href="#process"
                className="bg-blue-600 text-white px-10 py-5 rounded-2xl font-black hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 active:scale-95 text-lg"
              >
                {t('start_journey')}
              </a>
              <a 
                href="#assistant"
                className="bg-slate-900 text-white px-10 py-5 rounded-2xl font-black hover:bg-slate-800 transition-all text-lg"
              >
                {t('ai_assistant')}
              </a>
            </div>
          </div>

          <div className="w-full lg:w-80 space-y-8">
             <div className="bg-white border-4 border-slate-900 p-6 rounded-[24px] shadow-[8px_8px_0px_0px_rgba(15,23,42,1)]">
                <div className="flex items-center gap-2 mb-4">
                  <CheckSquare className="w-5 h-5 text-blue-600" />
                  <h4 className="font-black text-slate-900 text-sm uppercase tracking-widest">{t('your_checklist')}</h4>
                </div>
                <div className="space-y-3">
                   {checklistItems.map((item) => (
                      <button 
                        key={item.id}
                        onClick={() => toggleItem(item.id)}
                        className="flex items-center gap-3 w-full text-left group"
                        role="checkbox"
                        aria-checked={checkedItems.includes(item.id)}
                      >
                        <div className={cn(
                          "w-5 h-5 rounded border-2 transition-colors flex items-center justify-center shrink-0",
                          checkedItems.includes(item.id) ? "bg-green-500 border-green-500" : "border-slate-200 group-hover:border-blue-600"
                        )}>
                          {checkedItems.includes(item.id) && <div className="w-2 h-2 bg-white rounded-full" />}
                        </div>
                        <span className={cn(
                          "text-xs font-bold transition-all",
                          checkedItems.includes(item.id) ? "text-slate-400 line-through" : "text-slate-700"
                        )}>{item.label}</span>
                      </button>
                   ))}
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100">
                   <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-slate-400">
                      <span>{t('progress')}</span>
                      <span>{Math.round((checkedItems.length / checklistItems.length) * 100)}%</span>
                   </div>
                   <div className="h-2 bg-slate-100 rounded-full mt-2 overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${(checkedItems.length / checklistItems.length) * 100}%` }}
                        className="h-full bg-green-500"
                      />
                   </div>
                </div>
             </div>

             <ErrorBoundary>
               <Suspense fallback={<LoadingSection />}>
                 <ReminderSetup />
               </Suspense>
             </ErrorBoundary>
          </div>
        </section>

        <ErrorBoundary>
          <Suspense fallback={<LoadingSection />}>
            <VoterTutorials />
          </Suspense>
        </ErrorBoundary>

        <section id="process">
           <div className="text-center md:text-left">
             <h3 className="text-3xl font-black text-slate-900 mb-2">Master the Timeline</h3>
             <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Don't miss a single beat of the election cycle.</p>
           </div>
           <ErrorBoundary>
             <Timeline />
           </ErrorBoundary>
        </section>

        <section id="election-readiness" aria-label="Election Readiness Score">
           <ErrorBoundary>
             <Suspense fallback={<LoadingSection />}>
               <ElectionReadinessScore />
             </Suspense>
           </ErrorBoundary>
        </section>

        <section id="evm-simulator" aria-label="EVM Simulator">
           <ErrorBoundary>
             <Suspense fallback={<LoadingSection />}>
               <EVMSimulator />
             </Suspense>
           </ErrorBoundary>
        </section>

        <section id="voter-rights" aria-label="Voter Rights">
           <ErrorBoundary>
             <Suspense fallback={<LoadingSection />}>
               <VoterRights />
             </Suspense>
           </ErrorBoundary>
        </section>

        <section id="election-trends" aria-label="Historical Trends">
           <ErrorBoundary>
             <Suspense fallback={<LoadingSection />}>
               <ElectionTrends />
             </Suspense>
           </ErrorBoundary>
        </section>

        <section id="vote-impact-visualizer" aria-label="Vote Impact Visualizer">
           <ErrorBoundary>
             <Suspense fallback={<LoadingSection />}>
               <VoteImpactVisualizer />
             </Suspense>
           </ErrorBoundary>
        </section>

        <section id="candidate-compare" aria-label="Candidate Compare">
           <ErrorBoundary>
             <Suspense fallback={<LoadingSection />}>
               <CandidateCompare />
             </Suspense>
           </ErrorBoundary>
        </section>

        <section id="policy-matchmaker" aria-label="Policy Matchmaker">
           <ErrorBoundary>
             <Suspense fallback={<LoadingSection />}>
               <PolicyMatchmaker />
             </Suspense>
           </ErrorBoundary>
        </section>

        <section id="polling-locator" aria-label="Polling Booth Locator">
           <ErrorBoundary>
             <Suspense fallback={<LoadingSection />}>
               <PollingBoothLocator />
             </Suspense>
           </ErrorBoundary>
        </section>

        <section id="deepfake-defense" aria-label="Deepfake Defense">
           <ErrorBoundary>
             <Suspense fallback={<LoadingSection />}>
               <DeepfakeDefense />
             </Suspense>
           </ErrorBoundary>
        </section>

        <section id="election-checklist" aria-label="Election Checklist">
           <ErrorBoundary>
             <Suspense fallback={<LoadingSection />}>
               <ElectionChecklist />
             </Suspense>
           </ErrorBoundary>
        </section>

        <section id="profile" aria-label="User Profile">
           <ErrorBoundary>
             <Suspense fallback={<LoadingSection />}>
               <UserProfile />
             </Suspense>
           </ErrorBoundary>
        </section>

        <section id="analyzer" aria-label="Manifesto Analyzer">
          <ErrorBoundary>
            <Suspense fallback={<LoadingSection />}>
              <ManifestoAnalyzer />
            </Suspense>
          </ErrorBoundary>
        </section>

        <section id="fact-checker" aria-label="Misinformation Scanner">
          <ErrorBoundary>
            <Suspense fallback={<LoadingSection />}>
              <FactChecker />
            </Suspense>
          </ErrorBoundary>
        </section>

        <ErrorBoundary>
          <Suspense fallback={<LoadingSection />}>
            <ChatAssistant />
          </Suspense>
        </ErrorBoundary>

        <section className="bg-white rounded-[32px] p-8 md:p-12 border-b-8 border-purple-600 shadow-sm">
           <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="flex-1">
                 <div className="inline-flex items-center gap-2 bg-purple-50 px-4 py-2 rounded-full text-purple-600 text-xs font-black uppercase tracking-widest mb-6">
                    <Target className="w-4 h-4" /> Recommended Activity
                 </div>
                 <h3 className="text-4xl font-black text-slate-900 mb-6">Test Your <span className="text-purple-600">Civic Intelligence.</span></h3>
                 <p className="text-lg text-slate-600 leading-relaxed font-medium">
                    Think you know how elections work? Take our quick quiz and verify your knowledge before you hit the polls.
                 </p>
              </div>
              <div className="w-full md:w-[500px]">
                 <ErrorBoundary>
                   <Suspense fallback={<LoadingSection />}>
                     <CivicQuiz />
                   </Suspense>
                 </ErrorBoundary>
              </div>
           </div>
        </section>

        <ErrorBoundary>
          <Suspense fallback={<LoadingSection />}>
            <Resources />
          </Suspense>
        </ErrorBoundary>
      </main>

      {/* Footer Bar */}
      <footer className="h-16 bg-slate-900 flex items-center px-4 sm:px-8 justify-between text-white text-[10px] font-bold uppercase tracking-[0.2em]" role="contentinfo">
        <div className="flex gap-6 overflow-hidden">
          <span className="whitespace-nowrap">Official State Data</span>
          <span className="hidden sm:inline whitespace-nowrap">Secure & Encrypted</span>
        </div>
        <div className="text-blue-400 text-right">Non-Partisan Education Portal</div>
      </footer>
      </div>
      </UserProvider>
  );
}
