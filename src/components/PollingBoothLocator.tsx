import React, { useState } from 'react';
import { MapPin, Navigation, Building2, Accessibility, HandHeart } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLanguage } from '../context/LanguageContext';
import { useUser } from '../context/UserContext';
import { motion, AnimatePresence } from 'motion/react';

const BOOTHS = [
  { id: 'b1', name: 'Westside Community Center', distance: '0.8 mi', accessibility: ['Wheelchair Ramp', 'Sign Language Interpreter', 'Braille Ballots'], waitTime: '15 mins', address: '123 Park Ave' },
  { id: 'b2', name: 'Central High School', distance: '1.2 mi', accessibility: ['Wheelchair Ramp', 'Audio Assistance'], waitTime: '45 mins', address: '450 Education Blvd' },
  { id: 'b3', name: 'Downtown Library', distance: '2.5 mi', accessibility: ['Elevator', 'Braille Ballots', 'Quiet Room'], waitTime: '5 mins', address: '88 Knowledge St' },
];

export const PollingBoothLocator: React.FC = () => {
  const { language } = useLanguage();
  const { addCivicScore } = useUser();
  const [zipcode, setZipcode] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (zipcode.trim() === '') return;
    setIsSearching(true);

    setTimeout(() => {
      setIsSearching(false);
      setHasSearched(true);
      addCivicScore(10, 'locator');
    }, 1200);
  };

  return (
    <div className="bg-slate-900 rounded-3xl p-8 shadow-2xl border border-slate-700 font-sans text-white overflow-hidden relative" id="locator">
      <div className="absolute top-0 right-0 p-8 opacity-5">
        <MapPin className="w-48 h-48" />
      </div>

      <div className="relative z-10">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black flex items-center justify-center gap-3">
            Polling Station Locator
            <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full uppercase tracking-wider border border-blue-500/30">Accessible</span>
          </h2>
          <p className="text-slate-400 mt-2 font-medium">
            {language === 'English' ? "Find the nearest polling stations and check their accessibility features." : "निकटतम मतदान केंद्र और सुविधाएँ खोजें"}
          </p>
        </div>

        <form onSubmit={handleSearch} className="max-w-md mx-auto mb-10 flex gap-2">
          <input
            type="text"
            value={zipcode}
            onChange={(e) => setZipcode(e.target.value)}
            placeholder="Enter ZIP Code"
            className="flex-1 bg-slate-800 border-2 border-slate-700 focus:border-blue-500 focus:ring-0 rounded-xl px-6 py-4 text-white font-bold placeholder:text-slate-500 transition-all outline-none"
            maxLength={6}
          />
          <button
            type="submit"
            disabled={isSearching || !zipcode}
            className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white px-8 py-4 rounded-xl font-black transition-all flex items-center gap-2 shadow-lg shadow-blue-900/50"
          >
            {isSearching ? <span className="animate-pulse">Locating...</span> : 'Find'}
          </button>
        </form>

        <AnimatePresence>
          {hasSearched && !isSearching && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid gap-4 mt-8"
            >
              {BOOTHS.map((booth, i) => (
                 <div key={booth.id} className="bg-slate-800/50 border border-slate-700 p-6 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6 hover:bg-slate-800 transition-colors">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <Building2 className="w-5 h-5 text-blue-400" />
                        <h3 className="font-black text-xl">{booth.name}</h3>
                        {i === 0 && <span className="bg-emerald-500/20 text-emerald-400 text-[10px] uppercase font-black px-2 py-1 rounded">Nearest</span>}
                      </div>
                      <p className="text-slate-400 text-sm font-medium ml-8">{booth.address}</p>
                      
                      <div className="flex flex-wrap items-center gap-2 mt-4 ml-8">
                         <div className="flex items-center gap-1 text-xs font-bold text-slate-300 bg-slate-700/50 px-2 py-1 rounded">
                            <Navigation className="w-3 h-3 text-blue-400" /> {booth.distance}
                         </div>
                         <div className={cn(
                            "flex items-center gap-1 text-xs font-bold px-2 py-1 rounded",
                            parseInt(booth.waitTime) < 20 ? "bg-emerald-500/20 text-emerald-400" : "bg-amber-500/20 text-amber-400"
                         )}>
                            🕒 {booth.waitTime} wait
                         </div>
                         <a 
                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(booth.name + ' ' + booth.address + ' ' + zipcode)}`}
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="bg-blue-600/20 hover:bg-blue-600/40 text-blue-400 text-xs font-bold px-3 py-1 rounded-full transition-colors flex items-center gap-1"
                         >
                            Open in Google Maps
                         </a>
                      </div>
                    </div>

                    <div className="bg-slate-900 p-4 rounded-xl border border-slate-700 w-full md:w-auto">
                      <div className="flex items-center gap-2 mb-2 text-xs font-black uppercase tracking-widest text-slate-400">
                        <Accessibility className="w-4 h-4 text-purple-400" /> Accessibility
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {booth.accessibility.map(acc => (
                           <span key={acc} className="text-xs font-bold text-purple-300 bg-purple-500/10 border border-purple-500/20 px-2 py-1 rounded flex items-center gap-1">
                              <HandHeart className="w-3 h-3" /> {acc}
                           </span>
                        ))}
                      </div>
                    </div>
                 </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
