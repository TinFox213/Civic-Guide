import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, LineChart, Line, CartesianGrid } from 'recharts';
import { TrendingUp, Users, AlertTriangle } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLanguage } from '../context/LanguageContext';

const turnoutData = [
  { year: '2004', General: 58.07, Youth: 46.10 },
  { year: '2009', General: 58.21, Youth: 48.50 },
  { year: '2014', General: 66.44, Youth: 59.20 },
  { year: '2019', General: 67.40, Youth: 62.30 },
  { year: '2024 (Proj)', General: 68.50, Youth: 65.00 },
];

export const ElectionTrends: React.FC = () => {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState<'turnout' | 'impact'>('turnout');

  return (
    <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 transition-all font-sans" id="election-trends">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-black text-slate-800 flex items-center justify-center gap-3">
          Why Your Vote Matters
          <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full uppercase tracking-wider">Data Insights</span>
        </h2>
        <p className="text-slate-500 mt-2 font-medium">
          {language === 'English' ? "Explore historical turnout and realize the power of the youth vote." : "ऐतिहासिक मतदान और आपकी शक्ति"}
        </p>
      </div>

      <div className="flex justify-center gap-4 mb-8">
        <button
          onClick={() => setActiveTab('turnout')}
          className={cn(
            "px-6 py-2 rounded-full font-bold transition-all border-2",
            activeTab === 'turnout' ? "bg-indigo-600 text-white border-indigo-600" : "bg-white text-indigo-600 border-indigo-200 hover:border-indigo-600"
          )}
        >
          Historical Turnout
        </button>
        <button
          onClick={() => setActiveTab('impact')}
          className={cn(
            "px-6 py-2 rounded-full font-bold transition-all border-2",
            activeTab === 'impact' ? "bg-indigo-600 text-white border-indigo-600" : "bg-white text-indigo-600 border-indigo-200 hover:border-indigo-600"
          )}
        >
          The Youth Impact
        </button>
      </div>

      <div className="h-80 w-full bg-slate-50 rounded-2xl p-4 border border-slate-100 min-h-[320px]">
        <ResponsiveContainer width="100%" height={320} minWidth={1} minHeight={1}>
          {activeTab === 'turnout' ? (
            <LineChart data={turnoutData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontWeight: 600 }} />
              <YAxis domain={['dataMin - 5', 'dataMax + 5']} axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontWeight: 600 }} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)' }}
                labelStyle={{ fontWeight: 800, color: '#1e293b' }}
              />
              <Legend wrapperStyle={{ paddingTop: '20px' }} />
              <Line type="monotone" name="General Turnout (%)" dataKey="General" stroke="#4f46e5" strokeWidth={4} dot={{ r: 6, strokeWidth: 2 }} activeDot={{ r: 8 }} />
            </LineChart>
          ) : (
            <BarChart data={turnoutData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontWeight: 600 }} />
              <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontWeight: 600 }} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)' }}
                cursor={{ fill: '#f8fafc' }}
              />
              <Legend wrapperStyle={{ paddingTop: '20px' }} />
              <Bar name="Youth Voting (%)" dataKey="Youth" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>

      <div className="mt-8 grid md:grid-cols-2 gap-4">
        <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="w-6 h-6 text-indigo-600" />
            <h3 className="font-black text-indigo-900 text-lg">Did you know?</h3>
          </div>
          <p className="text-indigo-800 text-sm font-medium">
            In many constituencies, the winning margin is often less than 2-3%. The youth turnout alone has the mathematical power to swing over 50% of the seats!
          </p>
        </div>
        <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100">
          <div className="flex items-center gap-3 mb-2">
            <Users className="w-6 h-6 text-amber-600" />
            <h3 className="font-black text-amber-900 text-lg">First Time Voters</h3>
          </div>
          <p className="text-amber-800 text-sm font-medium">
            With ~18 million first-time voters turning 18 every election cycle, this demographic serves as the ultimate tie-breaker in tightly contested regions.
          </p>
        </div>
      </div>
    </div>
  );
};
