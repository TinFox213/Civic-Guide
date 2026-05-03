import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, ChevronRight, Info } from 'lucide-react';

export const EVMSimulator: React.FC = () => {
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [selectedCandidate, setSelectedCandidate] = useState<number | null>(null);
  
  const mockCandidates = [
    { id: 1, name: 'Candidate A', symbol: '🌞', party: 'Party Alpha' },
    { id: 2, name: 'Candidate B', symbol: '🌲', party: 'Party Beta' },
    { id: 3, name: 'Candidate C', symbol: '🚲', party: 'Party Gamma' },
    { id: 4, name: 'NOTA', symbol: '❌', party: 'None of the Above' },
  ];

  const handlePress = (id: number) => {
    setSelectedCandidate(id);
    setStep(1); // Button pressed, light turns on
    
    // Simulate VVPAT
    setTimeout(() => {
      setStep(2); // VVPAT slip drops
    }, 1500);

    // Reset after full sequence
    setTimeout(() => {
      setStep(0);
      setSelectedCandidate(null);
    }, 8500); // 7s for VVPAT + 1.5s delay
  };

  return (
    <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 font-sans" id="interactive-evm">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-black text-slate-800 flex items-center justify-center gap-3">
          Interactive EVM Simulator
          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full uppercase tracking-wider">Practice</span>
        </h2>
        <p className="text-slate-500 mt-2 font-medium">Experience what it's like inside the polling booth.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8 items-start justify-center">
        {/* BU (Ballot Unit) */}
        <div className="bg-slate-200 p-4 rounded-xl shadow-inner w-full md:w-80 border-4 border-slate-300">
          <div className="bg-white rounded-lg p-2 flex flex-col gap-2">
            <div className="bg-slate-800 text-white text-center py-1 text-xs font-bold uppercase tracking-widest rounded mb-2">
              Ballot Unit (Mock)
            </div>
            {mockCandidates.map((c) => (
              <div key={c.id} className="flex flex-row items-center justify-between border-b-2 border-slate-200 pb-2">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 flex items-center justify-center bg-slate-100 rounded font-black text-lg">{c.symbol}</span>
                  <div>
                    <div className="font-bold text-slate-800">{c.name}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className={`w-3 h-3 rounded-full ${selectedCandidate === c.id ? 'bg-red-500 shadow-[0_0_10px_red]' : 'bg-slate-300'} transition-all duration-300`} />
                  <button 
                    onClick={() => handlePress(c.id)}
                    disabled={step !== 0}
                    className={`w-10 h-10 rounded-full bg-blue-600 border-b-4 border-blue-800 active:border-b-0 active:translate-y-1 transition-all ${step !== 0 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-500'} flex items-center justify-center`}
                    aria-label={`Vote for ${c.name}`}
                  >
                    <div className="w-6 h-6 rounded-full bg-blue-500" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* VVPAT Unit */}
        <div className="bg-slate-800 p-4 rounded-xl shadow-xl w-full md:w-64 border-4 border-slate-700 relative overflow-hidden h-80">
          <div className="text-center text-slate-400 text-xs font-bold uppercase tracking-widest mb-4">
            VVPAT Simulator
          </div>
          
          <div className="bg-black border-4 border-slate-600 rounded-lg h-48 relative overflow-hidden flex items-center justify-center">
            {/* The transparent glass window */}
            <div className="absolute inset-0 bg-white/5 z-20 backdrop-blur-[1px]" />
            
            <AnimatePresence>
              {step === 2 && selectedCandidate && (
                <motion.div
                  initial={{ y: -200, opacity: 1 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 200, opacity: 0 }}
                  transition={{ duration: 1 }}
                  className="bg-white text-black p-4 w-32 shadow-lg flex flex-col items-center justify-center z-10 border-t border-b border-gray-300 border-dashed relative"
                >
                  <p className="text-xs font-black mb-2">{mockCandidates.find(c => c.id === selectedCandidate)?.name}</p>
                  <p className="text-4xl">{mockCandidates.find(c => c.id === selectedCandidate)?.symbol}</p>
                  <p className="text-[10px] mt-2 font-mono text-gray-500 border-t border-gray-300 pt-1 w-full text-center">SLIP #8942</p>
                </motion.div>
              )}
            </AnimatePresence>
            {step === 0 && (
              <span className="text-slate-600 text-xs font-medium z-0">Awaiting Vote...</span>
            )}
            {step === 1 && (
              <span className="text-green-500 text-xs font-bold z-0 animate-pulse">Printing Slip...</span>
            )}
          </div>

          {/* VVPAT Info */}
          <div className="mt-4 flex items-start gap-2 bg-slate-700 p-3 rounded-lg">
            <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
            <p className="text-xs text-slate-300 leading-tight">
              The printed slip will be visible through the glass for <strong>7 seconds</strong> before cutting and dropping into the sealed drop box.
            </p>
          </div>
        </div>
      </div>
      
      {/* Educational Banner */}
      <div className="mt-8 bg-blue-50 rounded-xl p-4 flex items-center gap-4 text-blue-900 text-sm font-medium border border-blue-100">
        <CheckCircle2 className="w-6 h-6 text-green-600 shrink-0" />
        <p>This interactive mock helps demystify the booth experience. In a real polling booth, you will be in total privacy. No one will know who you voted for.</p>
      </div>
    </div>
  );
};
