import React, { useState } from 'react';
import { Vote, Globe, Settings, Eye, Type, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useUser, FontSize } from '../context/UserContext';
import { cn } from '../lib/utils';

export const Header: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const { highContrast, setHighContrast, fontSize, setFontSize } = useUser();
  const [showSettings, setShowSettings] = useState(false);

  const languages = [
    'English', 'Hindi', 'Tamil', 'Telugu', 
    'Bengali', 'Marathi', 'Gujarati', 'Kannada', 'Malayalam'
  ] as const;

  return (
    <header role="banner" className="h-20 bg-white border-b-4 border-blue-600 sticky top-0 z-50 px-4 sm:px-8 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black text-2xl shadow-sm" aria-hidden="true">
          C
        </div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
          Civic<span className="text-blue-600">Guide</span>
        </h1>
      </div>
      <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-6">
        <a href="#process" className="text-slate-500 font-bold uppercase text-xs tracking-widest hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 rounded px-1 transition-colors">{t('timeline')}</a>
        <a href="#assistant" className="text-slate-500 font-bold uppercase text-xs tracking-widest hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 rounded px-1 transition-colors">{t('assistant')}</a>
        <a href="#analyzer" className="text-slate-500 font-bold uppercase text-xs tracking-widest hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 rounded px-1 transition-colors">{t('analyzer')}</a>
        <a href="#fact-checker" className="text-slate-500 font-bold uppercase text-xs tracking-widest hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 rounded px-1 transition-colors">{t('fact_check')}</a>
        
        <div className="flex items-center bg-slate-50 rounded-full border border-slate-200 px-3 py-1.5 focus-within:ring-2 focus-within:ring-blue-600 focus-within:border-blue-600 transition-all">
          <Globe className="w-4 h-4 text-slate-400 mr-2" aria-hidden="true" />
          <select 
            aria-label="Select Language"
            value={language}
            onChange={(e) => setLanguage(e.target.value as any)}
            className="bg-transparent text-slate-600 font-bold text-xs uppercase tracking-widest focus:outline-none cursor-pointer appearance-none pr-4"
          >
            {languages.map(lang => (
              <option key={lang} value={lang}>{lang}</option>
            ))}
          </select>
        </div>

        <div className="relative">
          <button 
            onClick={() => setShowSettings(!showSettings)}
            className={cn(
              "p-2 rounded-full border border-slate-200 transition-all",
              showSettings ? "bg-blue-50 text-blue-600 border-blue-200" : "bg-slate-50 text-slate-500 hover:bg-slate-100"
            )}
            aria-label={t('accessibility')}
            aria-expanded={showSettings}
            aria-haspopup="dialog"
          >
            <Settings className="w-4 h-4" />
          </button>
          
          {showSettings && (
            <div 
              role="dialog" 
              aria-label={t('accessibility')} 
              className="absolute right-0 top-full mt-2 w-64 bg-white border-2 border-slate-200 rounded-2xl shadow-xl p-4 z-50 flex flex-col gap-4"
            >
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <h3 className="font-bold text-slate-800 text-sm">{t('accessibility')}</h3>
                <button onClick={() => setShowSettings(false)} className="text-slate-400 hover:text-slate-600" aria-label="Close Settings">
                  <X className="w-4 h-4" />
                </button>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
                  <Eye className="w-3 h-3" /> {t('visual')}
                </div>
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="text-sm font-bold text-slate-700">{t('high_contrast')}</span>
                  <input 
                    type="checkbox" 
                    checked={highContrast} 
                    onChange={(e) => setHighContrast(e.target.checked)}
                    className="sr-only peer"
                    aria-label={t('high_contrast')}
                  />
                  <div className="w-10 h-6 bg-slate-200 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600 relative"></div>
                </label>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-100">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
                  <Type className="w-3 h-3" /> {t('text_size')}
                </div>
                <div className="flex gap-2">
                  {(['normal', 'large', 'xlarge'] as FontSize[]).map(size => (
                    <button
                      key={size}
                      onClick={() => setFontSize(size)}
                      className={cn(
                        "flex-1 py-1 rounded-lg text-sm font-bold border transition-colors",
                        fontSize === size ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-600 border-slate-200 hover:border-slate-400"
                      )}
                    >
                      {size === 'normal' ? 'A' : size === 'large' ? 'A+' : 'A++'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>
      
      {/* Mobile Right Controls */}
      <div className="lg:hidden flex items-center gap-2">
        <div className="flex items-center bg-slate-50 rounded-full border border-slate-200 px-3 py-1.5">
          <Globe className="w-4 h-4 text-slate-400 mr-2" aria-hidden="true" />
          <select 
            aria-label="Select Language"
            value={language}
            onChange={(e) => setLanguage(e.target.value as any)}
            className="bg-transparent text-slate-600 font-bold text-xs uppercase tracking-widest focus:outline-none cursor-pointer appearance-none min-w-[3rem]"
          >
            {languages.map(lang => (
              <option key={lang} value={lang}>{lang.substring(0, 3)}</option>
            ))}
          </select>
        </div>
        
        <button 
          onClick={() => setShowSettings(!showSettings)}
          className={cn(
            "p-2 rounded-full border border-slate-200 transition-all",
            showSettings ? "bg-blue-50 text-blue-600 border-blue-200" : "bg-slate-50 text-slate-500 hover:bg-slate-100"
          )}
          aria-label="Accessibility Settings"
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>

      {/* Mobile Settings Modal */}
       {showSettings && (
         <div className="lg:hidden fixed inset-x-4 top-24 bg-white border-2 border-slate-200 rounded-2xl shadow-2xl p-6 z-[60] flex flex-col gap-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 className="font-bold text-slate-800 text-lg">Accessibility</h3>
              <button onClick={() => setShowSettings(false)} className="text-slate-400 hover:text-slate-600 bg-slate-100 p-2 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
                <Eye className="w-4 h-4" /> Visual
              </div>
              <label className="flex items-center justify-between cursor-pointer p-4 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-base font-bold text-slate-700">High Contrast</span>
                <input 
                  type="checkbox" 
                  checked={highContrast} 
                  onChange={(e) => setHighContrast(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-12 h-7 bg-slate-200 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-blue-600 relative"></div>
              </label>
            </div>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
                <Type className="w-4 h-4" /> Text Size
              </div>
              <div className="flex gap-3">
                {(['normal', 'large', 'xlarge'] as FontSize[]).map(size => (
                  <button
                    key={size}
                    onClick={() => setFontSize(size)}
                    className={cn(
                      "flex-1 py-3 rounded-xl text-base font-bold border-2 transition-colors",
                      fontSize === size ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-600 border-slate-200 hover:border-slate-400"
                    )}
                  >
                    {size === 'normal' ? 'A' : size === 'large' ? 'A+' : 'A++'}
                  </button>
                ))}
              </div>
            </div>
         </div>
       )}
    </header>
  );
};
