import React, { createContext, useContext, useState, useEffect } from 'react';

export type UserPersona = 'General' | 'First-Time Voter' | 'Senior Citizen' | 'NRI';

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
}

export type FontSize = 'normal' | 'large' | 'xlarge';

interface UserContextType {
  persona: UserPersona;
  setPersona: (persona: UserPersona) => void;
  hasSeenOnboarding: boolean;
  completeOnboarding: () => void;
  resetOnboarding: () => void;
  civicScore: number;
  addCivicScore: (points: number, reason: string) => void;
  badges: Badge[];
  highContrast: boolean;
  setHighContrast: (val: boolean) => void;
  fontSize: FontSize;
  setFontSize: (val: FontSize) => void;
}

const INITIAL_BADGES: Badge[] = [
  { id: 'first_login', name: 'Civic Explorer', description: 'Joined CivicGuide', icon: '🌟', unlocked: true },
  { id: 'quiz_master', name: 'Quiz Master', description: 'Passed a Civic Quiz', icon: '🧠', unlocked: false },
  { id: 'fact_checker', name: 'Truth Seeker', description: 'Verified a claim', icon: '🔍', unlocked: false },
  { id: 'manifesto_reader', name: 'Policy Wonk', description: 'Analyzed a manifesto', icon: '📜', unlocked: false },
  { id: 'compare_candidates', name: 'Critical Analyst', description: 'Compared candidates', icon: '⚖️', unlocked: false },
  { id: 'found_booth', name: 'Navigator', description: 'Located polling booth', icon: '🗺️', unlocked: false },
  { id: 'blind_match', name: 'Blind Match', description: 'Found true match via policies', icon: '💘', unlocked: false },
  { id: 'deepfake_master', name: 'Digital Detective', description: 'Spotted all deepfakes', icon: '🛡️', unlocked: false }
];

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [persona, setPersona] = useState<UserPersona>(() => {
    const saved = localStorage.getItem('civic_persona');
    return (saved as UserPersona) || 'General';
  });
  const [hasSeenOnboarding, setHasSeenOnboarding] = useState(false);
  const [civicScore, setCivicScore] = useState(() => {
    const saved = localStorage.getItem('civic_score');
    return saved ? parseInt(saved) : 10;
  }); // Start with 10 points
  const [badges, setBadges] = useState<Badge[]>(() => {
    const saved = localStorage.getItem('civic_badges');
    return saved ? JSON.parse(saved) : INITIAL_BADGES;
  });
  const [highContrast, setHighContrast] = useState(() => {
    return localStorage.getItem('civic_high_contrast') === 'true';
  });
  const [fontSize, setFontSize] = useState<FontSize>(() => {
    const saved = localStorage.getItem('civic_font_size');
    return (saved as FontSize) || 'normal';
  });

  useEffect(() => {
    localStorage.setItem('civic_persona', persona);
    localStorage.setItem('civic_score', String(civicScore));
    localStorage.setItem('civic_badges', JSON.stringify(badges));
    localStorage.setItem('civic_high_contrast', String(highContrast));
    localStorage.setItem('civic_font_size', fontSize);
  }, [persona, civicScore, badges, highContrast, fontSize]);

  // Apply classes to body
  useEffect(() => {
    if (highContrast) {
      document.documentElement.classList.add('high-contrast');
    } else {
      document.documentElement.classList.remove('high-contrast');
    }
    
    document.documentElement.classList.remove('text-size-normal', 'text-size-large', 'text-size-xlarge');
    document.documentElement.classList.add(`text-size-${fontSize}`);
  }, [highContrast, fontSize]);

  const completeOnboarding = () => {
    setHasSeenOnboarding(true);
  };
  const resetOnboarding = () => {
    setHasSeenOnboarding(false);
  };

  const addCivicScore = (points: number, reason: string) => {
    setCivicScore(prev => prev + points);
    
    // Auto-unlock badges based on actions
    if (reason === 'quiz') {
      setBadges(prev => prev.map(b => b.id === 'quiz_master' ? { ...b, unlocked: true } : b));
    }
    if (reason === 'fact_check') {
      setBadges(prev => prev.map(b => b.id === 'fact_checker' ? { ...b, unlocked: true } : b));
    }
    if (reason === 'manifesto') {
      setBadges(prev => prev.map(b => b.id === 'manifesto_reader' ? { ...b, unlocked: true } : b));
    }
    if (reason === 'compared_candidates') {
      setBadges(prev => prev.map(b => b.id === 'compare_candidates' ? { ...b, unlocked: true } : b));
    }
    if (reason === 'locator') {
      setBadges(prev => prev.map(b => b.id === 'found_booth' ? { ...b, unlocked: true } : b));
    }
    if (reason === 'matchmaker') {
      setBadges(prev => prev.map(b => b.id === 'blind_match' ? { ...b, unlocked: true } : b));
    }
    if (reason === 'deepfake_master') {
      setBadges(prev => prev.map(b => b.id === 'deepfake_master' ? { ...b, unlocked: true } : b));
    }
  };

  return (
    <UserContext.Provider value={{ 
        persona, setPersona, hasSeenOnboarding, completeOnboarding, resetOnboarding,
        civicScore, addCivicScore, badges,
        highContrast, setHighContrast, fontSize, setFontSize
    }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

