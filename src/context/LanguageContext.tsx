import React, { createContext, useState, useEffect, ReactNode, useContext } from 'react';

type SupportedLanguage = 
  | 'English' 
  | 'Hindi' 
  | 'Tamil' 
  | 'Telugu' 
  | 'Bengali' 
  | 'Marathi' 
  | 'Gujarati' 
  | 'Kannada' 
  | 'Malayalam';

const translations: Record<string, Record<string, string>> = {
  English: {
    timeline: 'Timeline',
    assistant: 'Assistant',
    analyzer: 'Analyzer',
    fact_check: 'Fact Check',
    accessibility: 'Accessibility',
    visual: 'Visual',
    high_contrast: 'High Contrast',
    text_size: 'Text Size',
    start_journey: 'Start Journey',
    ai_assistant: 'AI Assistant',
    your_checklist: 'Your Checklist',
    progress: 'Progress',
    skip_content: 'Skip to main content',
    c_status: 'Check Registration Status',
    c_id: 'Verify Identification Docs',
    c_locate: 'Locate Polling Place',
    c_research: 'Research Local Candidates',
  },
  Hindi: {
    timeline: 'समयरेखा',
    assistant: 'सहायक',
    analyzer: 'विश्लेषक',
    fact_check: 'तथ्य जांच',
    accessibility: 'पहुंच',
    visual: 'दृश्य',
    high_contrast: 'उच्च कंट्रास्ट',
    text_size: 'पाठ का आकार',
    start_journey: 'यात्रा शुरू करें',
    ai_assistant: 'एआई सहायक',
    your_checklist: 'आपकी चेकलिस्ट',
    progress: 'प्रगति',
    skip_content: 'मुख्य सामग्री पर जाएं',
    c_status: 'पंजीकरण स्थिति की जाँच करें',
    c_id: 'पहचान दस्तावेजों को सत्यापित करें',
    c_locate: 'मतदान केंद्र का पता लगाएं',
    c_research: 'स्थानीय उम्मीदवारों पर शोध करें',
  }
};

interface LanguageContextType {
  language: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<SupportedLanguage>('English');

  useEffect(() => {
    const savedPrefs = localStorage.getItem('civicGuidePrefs');
    if (savedPrefs) {
      try {
        const parsed = JSON.parse(savedPrefs);
        if (parsed.language) {
          setLanguageState(parsed.language);
        }
      } catch (e) {
        console.error('Failed to parse preferences');
      }
    }
  }, []);

  const setLanguage = (lang: SupportedLanguage) => {
    setLanguageState(lang);
    
    // Also save to preferences
    const savedPrefs = localStorage.getItem('civicGuidePrefs');
    let prefs = {};
    if (savedPrefs) {
      try {
        prefs = JSON.parse(savedPrefs);
      } catch (e) {}
    }
    localStorage.setItem('civicGuidePrefs', JSON.stringify({ ...prefs, language: lang }));
  };

  const t = (key: string): string => {
    const langDict = translations[language];
    if (langDict && langDict[key]) {
      return langDict[key];
    }
    // Fallback to English
    return translations['English'][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
