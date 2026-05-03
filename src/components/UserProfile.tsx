import React, { useState, useEffect } from 'react';
import { User, MapPin, Bell, Save, CheckCircle, Award, Target } from 'lucide-react';
import { UserPreferences } from '../types';
import { motion } from 'motion/react';
import { useUser } from '../context/UserContext';
import { cn } from '../lib/utils';

export const UserProfile: React.FC = () => {
  const { civicScore, badges, persona, resetOnboarding } = useUser();
  const [preferences, setPreferences] = useState<UserPreferences>({
    zipCode: '',
    state: '',
    emailNotifications: true,
    smsNotifications: false,
  });
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    const savedPrefs = localStorage.getItem('civic_user_prefs');
    if (savedPrefs) {
      setPreferences(JSON.parse(savedPrefs));
    }
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('civic_user_prefs', JSON.stringify(preferences));
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="bg-white rounded-[32px] overflow-hidden shadow-xl border border-slate-100 font-sans">
      {/* Gamification Header */}
      <div className="bg-slate-900 px-8 py-10 text-white relative">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Award className="w-32 h-32" />
        </div>
        <div className="relative z-10">
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <span className="bg-blue-600 px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest">{persona}</span>
            <span className="bg-amber-500 px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest text-slate-900">Level {Math.floor(civicScore / 50) + 1}</span>
            <button 
               onClick={() => {
                 resetOnboarding();
                 window.location.hash = '';
                 window.scrollTo(0, 0);
               }}
               className="text-xs bg-white/10 hover:bg-white/20 px-3 py-1 rounded-full font-bold uppercase tracking-widest transition-colors backdrop-blur-sm"
               aria-label="Change Voter Persona"
            >
              Change Persona
            </button>
          </div>
          <h2 className="text-4xl font-black mb-2">Civic Reputation</h2>
          <div className="flex items-center gap-4 mt-6">
            <div className="bg-slate-800 rounded-2xl p-4 flex items-center gap-4 border border-slate-700 w-full max-w-sm">
               <Target className="w-10 h-10 text-amber-400" />
               <div>
                 <div className="text-slate-400 text-sm font-bold uppercase tracking-widest">Total Points</div>
                 <div className="text-3xl font-black text-white">{civicScore}</div>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Badges Section */}
      <div className="p-8 border-b-2 border-slate-100 bg-slate-50">
        <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-6">Your Badges</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {badges.map(badge => (
            <div key={badge.id} className={cn(
              "flex flex-col items-center justify-center p-4 rounded-2xl border-2 text-center transition-all",
              badge.unlocked ? "bg-white border-blue-200 shadow-sm" : "bg-slate-100 border-slate-200 opacity-60 grayscale"
            )}>
               <div className="text-4xl mb-3">{badge.icon}</div>
               <div className="font-bold text-slate-800 text-sm leading-tight">{badge.name}</div>
               <div className="text-xs text-slate-500 mt-1">{badge.description}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-blue-600" aria-hidden="true" />
          </div>
          <h2 className="text-2xl font-black text-slate-900 leading-tight">Voter Preferences</h2>
        </div>
        
        <p className="text-slate-600 font-medium mb-6">
          Save your location to get personalized election info, polling place details, and local candidate guides.
        </p>

        <form onSubmit={handleSave} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="zipCode" className="block text-sm font-bold text-slate-700 uppercase tracking-wide">
                PIN Code
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" aria-hidden="true" />
                <input
                  id="zipCode"
                  type="text"
                  placeholder="e.g. 500001"
                  value={preferences.zipCode}
                  onChange={(e) => setPreferences({ ...preferences, zipCode: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 bg-white border-2 border-slate-200 rounded-xl focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 font-bold transition-all"
                  aria-label="Enter your PIN Code"
                  maxLength={6}
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label htmlFor="state" className="block text-sm font-bold text-slate-700 uppercase tracking-wide">
                State / Union Territory
              </label>
              <input
                id="state"
                type="text"
                placeholder="e.g. Maharashtra"
                value={preferences.state}
                onChange={(e) => setPreferences({ ...preferences, state: e.target.value })}
                className="w-full px-4 py-3 bg-white border-2 border-slate-200 rounded-xl focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 font-bold transition-all"
                aria-label="Enter your State"
              />
            </div>
          </div>

          <fieldset className="p-4 border-2 border-slate-100 rounded-2xl bg-slate-50 space-y-4">
            <legend className="text-sm font-bold text-slate-700 uppercase tracking-wide px-2 flex items-center gap-2">
              <Bell className="w-4 h-4" aria-hidden="true" /> Notification Preferences
            </legend>
            
            <label className="flex items-center gap-3 cursor-pointer group">
              <div className="relative flex items-center justify-center">
                <input
                  type="checkbox"
                  checked={preferences.emailNotifications}
                  onChange={(e) => setPreferences({ ...preferences, emailNotifications: e.target.checked })}
                  className="peer sr-only"
                  aria-label="Enable email notifications"
                />
                <div className="w-6 h-6 border-2 border-slate-300 rounded peer-focus:ring-2 peer-focus:ring-offset-2 peer-focus:ring-blue-600 peer-checked:bg-blue-600 peer-checked:border-blue-600 transition-all flex items-center justify-center bg-white">
                  <CheckCircle className="w-4 h-4 text-white opacity-0 peer-checked:opacity-100 transition-opacity" />
                </div>
              </div>
              <span className="font-bold text-slate-700 group-hover:text-blue-600 transition-colors">Email Updates (Deadlines & Issues)</span>
            </label>
            
            <label className="flex items-center gap-3 cursor-pointer group">
              <div className="relative flex items-center justify-center">
                <input
                  type="checkbox"
                  checked={preferences.smsNotifications}
                  onChange={(e) => setPreferences({ ...preferences, smsNotifications: e.target.checked })}
                  className="peer sr-only"
                  aria-label="Enable SMS notifications"
                />
                <div className="w-6 h-6 border-2 border-slate-300 rounded peer-focus:ring-2 peer-focus:ring-offset-2 peer-focus:ring-blue-600 peer-checked:bg-blue-600 peer-checked:border-blue-600 transition-all flex items-center justify-center bg-white">
                  <CheckCircle className="w-4 h-4 text-white opacity-0 peer-checked:opacity-100 transition-opacity" />
                </div>
              </div>
              <span className="font-bold text-slate-700 group-hover:text-blue-600 transition-colors">SMS Alerts (Critical Deadlines only)</span>
            </label>
          </fieldset>

          <div className="flex items-center justify-between pt-8 mt-8 border-t border-slate-100">
            <div className="flex items-center gap-4">
              <button
                type="submit"
                className="flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-xl font-black hover:bg-blue-700 transition-all shadow-md active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600"
              >
                <Save className="w-5 h-5" aria-hidden="true" />
                Save Profile
              </button>
              
              {isSaved && (
                <motion.span 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-green-600 font-bold flex items-center gap-1 bg-green-50 px-4 py-2 rounded-lg"
                  role="status"
                >
                  <CheckCircle className="w-5 h-5" /> Saved!
                </motion.span>
              )}
            </div>
            
            <button
               type="button"
               onClick={() => {
                 if (window.confirm("Are you sure you want to reset all data? This will clear all progress and badges.")) {
                   localStorage.clear();
                   window.location.reload();
                 }
               }}
               className="text-sm text-red-600 font-bold hover:bg-red-50 px-4 py-2 rounded-lg transition-colors"
            >
              Reset All Data
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
