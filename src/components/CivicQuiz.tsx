import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CIVIC_QUIZ } from '../constants';
import { CheckCircle2, XCircle, ArrowRight, Trophy, RefreshCw } from 'lucide-react';
import { cn } from '../lib/utils';
import { useUser } from '../context/UserContext';

export const CivicQuiz: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);
  const { addCivicScore } = useUser();

  const handleOptionClick = (index: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(index);
    setShowExplanation(true);
    if (index === CIVIC_QUIZ[currentQuestion].correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion + 1 < CIVIC_QUIZ.length) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedOption(null);
      setShowExplanation(false);
    } else {
      setQuizComplete(true);
      // Give points based on score (e.g., 20 points per correct answer)
      addCivicScore(score * 20, 'quiz');
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setShowExplanation(false);
    setScore(0);
    setQuizComplete(false);
  };

  if (quizComplete) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-[32px] p-10 border-b-8 border-blue-600 shadow-xl text-center max-w-2xl mx-auto my-12"
      >
        <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Trophy className="w-10 h-10 text-blue-600" />
        </div>
        <h3 className="text-3xl font-black text-slate-900 mb-2">Quiz Complete!</h3>
        <p className="text-slate-600 mb-8 font-medium">You scored {score} out of {CIVIC_QUIZ.length}</p>
        <div className="flex justify-center gap-4">
          <button 
            onClick={resetQuiz}
            className="flex items-center gap-2 bg-blue-600 text-white px-8 py-3 rounded-2xl font-black hover:bg-blue-700 transition-all"
          >
            <RefreshCw className="w-4 h-4" /> Try Again
          </button>
        </div>
      </motion.div>
    );
  }

  const question = CIVIC_QUIZ[currentQuestion];

  return (
    <div className="py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <span className="text-xs font-black uppercase tracking-widest text-slate-400">Civic IQ Challenge</span>
          <span className="text-xs font-black text-blue-600">Question {currentQuestion + 1} / {CIVIC_QUIZ.length}</span>
        </div>
        
        <div className="bg-white rounded-[32px] p-8 border-b-8 border-yellow-400 shadow-sm relative overflow-hidden">
          <h3 id={`question-${currentQuestion}`} className="text-xl font-black text-slate-900 mb-8 leading-tight" aria-live="polite">
            {question.question}
          </h3>

          <div className="space-y-3" role="radiogroup" aria-labelledby={`question-${currentQuestion}`}>
            {question.options.map((option, index) => {
              const isCorrect = index === question.correctAnswer;
              const isSelected = index === selectedOption;
              const showCorrect = showExplanation && isCorrect;
              const showWrong = showExplanation && isSelected && !isCorrect;

              return (
                <button
                  key={index}
                  role="radio"
                  aria-checked={isSelected}
                  disabled={selectedOption !== null}
                  onClick={() => handleOptionClick(index)}
                  className={cn(
                    "w-full text-left p-4 rounded-2xl font-bold transition-all border-2 flex items-center justify-between group",
                    selectedOption === null 
                      ? "bg-slate-50 border-slate-100 hover:border-blue-600 hover:bg-white" 
                      : showCorrect 
                        ? "bg-green-50 border-green-500 text-green-700" 
                        : showWrong 
                          ? "bg-red-50 border-red-500 text-red-700"
                          : "bg-slate-50 border-slate-100 opacity-50"
                  )}
                >
                  <span>{option}</span>
                  {showCorrect && <CheckCircle2 className="w-5 h-5 text-green-500" />}
                  {showWrong && <XCircle className="w-5 h-5 text-red-500" />}
                </button>
              );
            })}
          </div>

          <AnimatePresence>
            {showExplanation && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-8 pt-8 border-t border-slate-100"
                aria-live="assertive"
              >
                <p className="text-sm font-bold text-slate-600 mb-6 italic">
                  "{question.explanation}"
                </p>
                <button 
                  onClick={nextQuestion}
                  className="w-full bg-slate-900 text-white p-4 rounded-xl font-black flex items-center justify-center gap-2 hover:bg-slate-800 transition-all"
                >
                  {currentQuestion + 1 < CIVIC_QUIZ.length ? "Next Question" : "Finish Quiz"} <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
