import React, { useState } from 'react';
import { ShieldAlert, CheckCircle2, XCircle, AlertTriangle, Forward } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLanguage } from '../context/LanguageContext';
import { useUser } from '../context/UserContext';
import { motion, AnimatePresence } from 'motion/react';

const SCENARIOS = [
  {
    id: 1,
    type: 'audio',
    content: "A viral audio clip claims a candidate admitted to taking bribes during a private meeting.",
    indicators: ["The voice sounds slightly robotic and lacks breathing pauses.", "No reputable news outlet has reported on this audio.", "The audio was released anonymously on WhatsApp 2 days before the election."],
    isFake: true,
    explanation: "Deepfake audio is increasingly used to spread misinformation right before polling when there isn't enough time to fact-check. Always look for reporting from trusted journalist sources."
  },
  {
    id: 2,
    type: 'image',
    content: "A photo shows a popular candidate shaking hands with a known criminal, prompting outrage.",
    indicators: ["The candidate's fingers look blurred and unnatural.", "Lighting on the two figures doesn't match the background.", "Reverse image search shows the original photo was a handshake with a local mayor."],
    isFake: true,
    explanation: "AI Image generators often struggle with hands and consistent lighting. Reverse image searching is the quickest way to debunk photoshopped or AI images."
  },
  {
    id: 3,
    type: 'text',
    content: "A well-known news portal publishes an article quoting the Election Commission extending voting hours.",
    indicators: ["The URL is 'election-commission-india.co' instead of the official '.gov.in'.", "The article has several spelling mistakes.", "The official EC Twitter handle hasn't posted any updates."],
    isFake: true,
    explanation: "Typosquatting (using URLs that look similar to official ones) combined with UI cloning is a common way to spread fake news. Always verify the domain name."
  }
];

export const DeepfakeDefense: React.FC = () => {
  const { language } = useLanguage();
  const { addCivicScore } = useUser();
  const [currentScenario, setCurrentScenario] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<boolean | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameFinished, setGameFinished] = useState(false);

  const scenario = SCENARIOS[currentScenario];

  const handleGuess = (guessIsFake: boolean) => {
    setSelectedAnswer(guessIsFake);
    setShowResult(true);
    if (guessIsFake === scenario.isFake) {
      setScore(s => s + 1);
    }
  };

  const nextScenario = () => {
    if (currentScenario + 1 < SCENARIOS.length) {
      setCurrentScenario(curr => curr + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setGameFinished(true);
      if (score === SCENARIOS.length) {
         addCivicScore(30, 'deepfake_master');
      } else {
         addCivicScore(10, 'deepfake_participant');
      }
    }
  };

  const resetGame = () => {
    setGameStarted(true);
    setCurrentScenario(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setGameFinished(false);
  };

  return (
    <div className="bg-slate-900 rounded-3xl p-8 shadow-2xl border border-slate-700 font-sans text-white overflow-hidden relative" id="deepfake-defense">
      <div className="absolute top-0 left-0 p-8 opacity-5 pointer-events-none">
        <ShieldAlert className="w-64 h-64" />
      </div>

      <div className="relative z-10">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black flex items-center justify-center gap-3">
            Deepfake Defense
            <span className="text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded-full uppercase tracking-wider border border-red-500/30">Mini-Game</span>
          </h2>
          <p className="text-slate-400 mt-2 font-medium">
            {language === 'English' ? "Train yourself to spot AI-generated misinformation before it tricks you." : "फर्जी खबरों और डीपफेक को पहचानना सीखें"}
          </p>
        </div>

        {!gameStarted ? (
          <div className="text-center bg-slate-800/50 p-8 rounded-2xl border border-slate-700 max-w-2xl mx-auto">
             <AlertTriangle className="w-16 h-16 text-amber-500 mx-auto mb-4" />
             <h3 className="text-2xl font-black mb-4">Did you know?</h3>
             <p className="text-slate-300 mb-8 leading-relaxed">
               More than 60% of voters encounter deepfakes or misinformation during election cycles. In a split second, a fake audio clip can ruin a campaign. Can you spot the fakes?
             </p>
             <button onClick={resetGame} className="bg-blue-600 hover:bg-blue-500 text-white font-black px-10 py-4 rounded-xl shadow-lg transition-colors">
               Start Training
             </button>
          </div>
        ) : !gameFinished ? (
          <div className="max-w-3xl mx-auto bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden shadow-xl">
             <div className="bg-slate-900 px-6 py-4 border-b border-slate-700 flex justify-between items-center">
                <span className="font-bold text-slate-400 uppercase tracking-widest text-xs">Scenario {currentScenario + 1} of {SCENARIOS.length}</span>
                <span className="font-bold text-blue-400">Score: {score}</span>
             </div>
             
             <div className="p-8">
                <div className="bg-white/5 border border-white/10 p-6 rounded-xl mb-8">
                   <p className="text-xl font-bold leading-relaxed">{scenario.content}</p>
                </div>
                
                {!showResult ? (
                  <div className="space-y-6">
                     <div>
                        <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">Red Flags Detected:</h4>
                        <ul className="space-y-2">
                           {scenario.indicators.map((ind, i) => (
                             <li key={i} className="flex items-start gap-2 text-slate-300 bg-slate-900/50 p-3 rounded-lg border border-slate-700">
                               <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                               <span className="text-sm font-medium">{ind}</span>
                             </li>
                           ))}
                        </ul>
                     </div>
                     
                     <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-slate-700">
                       <button onClick={() => handleGuess(false)} className="bg-slate-700 hover:bg-slate-600 text-white font-black py-4 rounded-xl transition-all border border-slate-600">
                         Real News
                       </button>
                       <button onClick={() => handleGuess(true)} className="bg-rose-600 hover:bg-rose-500 text-white font-black py-4 rounded-xl transition-all border border-rose-500 shadow-lg shadow-rose-900/20">
                         Deepfake / Fake
                       </button>
                     </div>
                  </div>
                ) : (
                  <AnimatePresence>
                     <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                        <div className={cn("p-6 rounded-xl border flex items-start gap-4", selectedAnswer === scenario.isFake ? "bg-emerald-500/10 border-emerald-500/30" : "bg-rose-500/10 border-rose-500/30")}>
                           {selectedAnswer === scenario.isFake ? (
                              <CheckCircle2 className="w-8 h-8 text-emerald-400 flex-shrink-0" />
                           ) : (
                              <XCircle className="w-8 h-8 text-rose-400 flex-shrink-0" />
                           )}
                           <div>
                              <h4 className={cn("font-black text-xl mb-2", selectedAnswer === scenario.isFake ? "text-emerald-400" : "text-rose-400")}>
                                {selectedAnswer === scenario.isFake ? "Correct Analysis!" : "You got tricked!"}
                              </h4>
                              <p className="text-slate-300 font-medium leading-relaxed">{scenario.explanation}</p>
                           </div>
                        </div>
                        <button onClick={nextScenario} className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black py-4 rounded-xl flex justify-center items-center gap-2 transition-colors">
                          Continue <Forward className="w-5 h-5" />
                        </button>
                     </motion.div>
                  </AnimatePresence>
                )}
             </div>
          </div>
        ) : (
          <div className="text-center bg-slate-800/50 p-8 rounded-2xl border border-slate-700 max-w-2xl mx-auto">
             <ShieldAlert className={cn("w-20 h-20 mx-auto mb-6", score === SCENARIOS.length ? "text-emerald-400" : "text-blue-400")} />
             <h3 className="text-3xl font-black mb-4">Training Complete</h3>
             <p className="text-xl text-slate-300 mb-8">
               You scored <strong className="text-white text-2xl">{score}</strong> out of {SCENARIOS.length}.
               <br/>
               <span className="text-base mt-4 block text-slate-400">
                 {score === SCENARIOS.length ? "Incredible! You are highly resistant to election misinformation." : "Good effort. Always remain skeptical of sensational content."}
               </span>
             </p>
             <button onClick={resetGame} className="bg-slate-700 hover:bg-slate-600 text-white font-black px-8 py-3 rounded-xl transition-colors border border-slate-600">
               Play Again
             </button>
          </div>
        )}
      </div>
    </div>
  );
};
