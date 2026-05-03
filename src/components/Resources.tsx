import React from 'react';
import { ExternalLink, Info, CheckCircle2, ShieldCheck, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const resourceCards = [
  {
    title: "Voters' Service Portal",
    description: "Apply for a new Voter ID (Form 6), track application status, and search electoral roll.",
    icon: ShieldCheck,
    link: "https://voters.eci.gov.in/",
  },
  {
    title: "Election Commission",
    description: "The official portal for all election-related announcements, guidelines, and results.",
    icon: ExternalLink,
    link: "https://eci.gov.in/",
  },
  {
    title: "Know Your Candidate",
    description: "Details about criminal antecedents, assets, and liabilities of candidates (KYC app).",
    icon: Info,
    link: "https://play.google.com/store/apps/details?id=com.eci.citizen",
  },
  {
    title: "cVIGIL Portal",
    description: "Report violations of Model Code of Conduct (MCC) immediately to the ECI.",
    icon: HelpCircle,
    link: "https://cvigil.eci.gov.in/",
  },
];

export const Resources: React.FC = () => {
  return (
    <section id="resources" className="py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-0 md:px-0">
        {resourceCards.map((card, index) => {
          const Icon = card.icon;
          const bgColors = [
            'bg-blue-600 border-blue-700',
            'bg-green-500 border-green-600',
            'bg-slate-900 border-slate-950',
            'bg-purple-600 border-purple-700'
          ];
          const colorClass = bgColors[index % bgColors.length];

          return (
            <motion.a
              key={index}
              href={card.link}
              target="_blank"
              rel="noreferrer"
              whileHover={{ y: -8 }}
              className={cn(
                "rounded-[28px] p-8 text-white flex flex-col justify-between min-h-[220px] transition-all border-b-8 shadow-sm group relative overflow-hidden",
                colorClass
              )}
            >
              <div className="absolute -right-2 -top-2 w-20 h-20 bg-white/10 rounded-full group-hover:scale-150 transition-transform blur-xl"></div>
              <div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80 mb-2">Official Tool</h4>
                <h3 className="text-2xl font-black leading-tight mb-2">{card.title}</h3>
                <p className="text-xs font-bold opacity-80 leading-relaxed line-clamp-2">{card.description}</p>
              </div>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-widest">Learn More</span>
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-slate-900 transition-all">
                  <ExternalLink className="w-4 h-4" />
                </div>
              </div>
            </motion.a>
          );
        })}
      </div>

      <div className="mt-12 bg-white rounded-[32px] p-10 md:p-12 border-b-8 border-green-500 shadow-sm flex flex-col md:flex-row items-center gap-8 text-center md:text-left overflow-hidden relative">
        <div className="relative z-10 flex-1">
          <h3 className="text-3xl font-black text-slate-900 mb-4">Make Your Voice Meaningful</h3>
          <p className="text-slate-600 font-medium leading-relaxed mb-8 max-w-xl">
            Democracy depends on participation. Enroll as a voter, track your EPIC, and stay informed about every local and national election in India.
          </p>
          <a 
            href="https://voters.eci.gov.in/" 
            target="_blank" 
            rel="noreferrer"
            className="inline-flex items-center gap-3 bg-green-500 text-white px-10 py-5 rounded-2xl font-black text-lg hover:bg-green-600 transition-all shadow-xl active:scale-95"
          >
            <CheckCircle2 className="w-6 h-6" /> Visit Voter Service Portal
          </a>
        </div>
        <div className="hidden lg:block w-48 h-48 bg-green-50 rounded-full flex-shrink-0 animate-pulse border-8 border-white shadow-inner"></div>
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-slate-50 rounded-full -z-0"></div>
      </div>
    </section>
  );
};
