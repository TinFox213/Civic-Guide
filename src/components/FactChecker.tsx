import React, { useState, useRef } from 'react';
import { ShieldAlert, Search, ShieldCheck, ShieldX, Bot, Loader2, Upload, ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { verifyFactCheck, verifyImageFactCheck } from '../services/geminiService';
import { useLanguage } from '../context/LanguageContext';
import { useUser } from '../context/UserContext';

export const FactChecker: React.FC = () => {
  const [claim, setClaim] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{ status: 'true' | 'false' | 'misleading' | 'unverifiable', analysis: string } | null>(null);
  const { language } = useLanguage();
  const { addCivicScore } = useUser();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 4 * 1024 * 1024) {
        alert("Image must be smaller than 4MB");
        return;
      }
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearImage = () => {
    setImage(null);
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    if ((!claim.trim() && !image) || isLoading) return;

    setIsLoading(true);
    setResult(null);

    try {
      let response;
      if (image) {
         response = await verifyImageFactCheck(image, claim, language);
      } else {
         response = await verifyFactCheck(claim, language);
      }
      
      setResult(response as { status: 'true' | 'false' | 'misleading' | 'unverifiable', analysis: string });
      addCivicScore(10, 'fact_check');
    } catch (error) {
      setResult({
        status: 'unverifiable',
        analysis: "An error occurred while analyzing the content. Please try again."
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-slate-900 rounded-[32px] p-8 md:p-12 shadow-2xl relative overflow-hidden text-white">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[300px] h-[300px] bg-red-500/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col lg:flex-row gap-12 items-center">
        <div className="lg:w-1/2">
          <div className="inline-flex items-center gap-2 bg-slate-800/50 backdrop-blur-sm border border-slate-700 px-4 py-2 rounded-full text-slate-300 text-xs font-black uppercase tracking-widest mb-6">
             <ShieldAlert className="w-4 h-4 text-blue-400" /> AI Misinformation Scanner
          </div>
          <h2 className="text-4xl font-black mb-4 leading-tight">Verify the facts before you vote.</h2>
          <p className="text-slate-400 font-medium mb-8 leading-relaxed">
            In an era of rapid information sharing, it's crucial to verify election claims. 
            Paste a headline, rumor, or statement below, and our AI will help contextualize its accuracy.
          </p>

          <form onSubmit={handleCheck} className="space-y-4">
            <div className="relative">
              <label htmlFor="claimInput" className="sr-only">Claim to verify</label>
              <textarea
                id="claimInput"
                value={claim}
                onChange={(e) => setClaim(e.target.value)}
                placeholder="e.g., 'You can vote via text message in the upcoming election.'"
                className="w-full bg-slate-800/80 border-2 border-slate-700 text-white placeholder:text-slate-500 rounded-2xl p-4 min-h-[120px] focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all font-medium resize-none"
                disabled={isLoading}
                aria-required="true"
              />
              
              {/* Image Upload UI */}
              <div className="mt-3 flex items-center gap-3">
                 <input 
                   type="file" 
                   accept="image/*" 
                   onChange={handleImageUpload} 
                   className="hidden" 
                   ref={fileInputRef}
                   id="imageUpload"
                 />
                 <label 
                   htmlFor="imageUpload"
                   className={cn(
                     "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold cursor-pointer transition-colors border",
                     imagePreview ? "bg-indigo-900/40 text-indigo-300 border-indigo-500/30 hover:bg-indigo-900/60" : "bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700"
                   )}
                 >
                   <ImageIcon className="w-4 h-4" />
                   {imagePreview ? 'Change Image' : 'Attach Flyer/Screenshot'}
                 </label>
                 {imagePreview && (
                    <div className="flex items-center gap-2">
                       <img src={imagePreview} alt="Preview" className="h-10 w-10 object-cover rounded shadow border border-slate-600" />
                       <button 
                         type="button" 
                         onClick={clearImage}
                         className="text-slate-400 hover:text-red-400 text-xs font-bold uppercase tracking-widest transition-colors"
                       >
                         Remove
                       </button>
                    </div>
                 )}
              </div>
            </div>
            <button
              type="submit"
              disabled={isLoading || (!claim.trim() && !image)}
              className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-black py-4 rounded-xl transition-all disabled:opacity-50 disabled:hover:bg-blue-600 shadow-lg"
              aria-live="polite"
            >
              {isLoading ? (
                <><Loader2 className="w-5 h-5 animate-spin" /> Analyzing Source...</>
              ) : (
                <><Search className="w-5 h-5" /> Analyze Claim</>
              )}
            </button>
          </form>
        </div>

        <div className="lg:w-1/2 w-full" aria-live="polite" aria-atomic="true">
          <AnimatePresence mode="wait">
            {!result && !isLoading && (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="h-full min-h-[300px] border-2 border-dashed border-slate-700 rounded-3xl flex flex-col items-center justify-center text-slate-500 p-8 text-center"
              >
                <Bot className="w-12 h-12 mb-4 opacity-50" aria-hidden="true" />
                <p className="font-bold">Awaiting Input</p>
                <p className="text-sm mt-2">Enter a claim to see the analysis.</p>
              </motion.div>
            )}

            {isLoading && (
               <motion.div 
                 initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                 className="h-full min-h-[300px] bg-slate-800/50 rounded-3xl flex flex-col items-center justify-center text-blue-400 p-8"
               >
                 <div className="w-16 h-16 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mb-4" aria-hidden="true" />
                 <p className="font-black tracking-widest uppercase text-sm animate-pulse">Cross-referencing facts...</p>
               </motion.div>
            )}

            {result && !isLoading && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
                className={cn(
                  "h-full min-h-[300px] rounded-3xl p-8 flex flex-col border-2 relative overflow-hidden",
                  result.status === 'true' ? "bg-green-900/20 border-green-500/30" :
                  result.status === 'false' ? "bg-red-900/20 border-red-500/30" :
                  result.status === 'misleading' ? "bg-yellow-900/20 border-yellow-500/30" :
                  "bg-slate-800/50 border-slate-700"
                )}
              >
                <div className="flex items-center gap-3 mb-6">
                  {result.status === 'true' && <ShieldCheck className="w-8 h-8 text-green-500" />}
                  {result.status === 'false' && <ShieldX className="w-8 h-8 text-red-500" />}
                  {result.status === 'misleading' && <ShieldAlert className="w-8 h-8 text-yellow-500" />}
                  {result.status === 'unverifiable' && <Bot className="w-8 h-8 text-slate-400" />}
                  
                  <div>
                    <h3 className="font-black uppercase tracking-widest text-sm text-slate-300">Analysis Result</h3>
                    <p className={cn(
                      "text-2xl font-black",
                      result.status === 'true' ? "text-green-400" :
                      result.status === 'false' ? "text-red-400" :
                      result.status === 'misleading' ? "text-yellow-400" : "text-slate-200"
                    )}>
                      {result.status.charAt(0).toUpperCase() + result.status.slice(1)}
                    </p>
                  </div>
                </div>

                <div className="bg-slate-900/50 rounded-xl p-6 flex-1 border border-slate-700/50">
                  <h4 className="text-xs font-black uppercase text-slate-500 mb-2 tracking-wide">AI Context (Powered by Google Search Grounding):</h4>
                  <p className="text-slate-300 leading-relaxed font-medium">
                    {result.analysis}
                  </p>
                </div>
                
                <p className="text-[10px] text-slate-500 text-center mt-4 uppercase tracking-widest font-bold">
                  Always verify with official local election boards.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
