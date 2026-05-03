import React from 'react';
import { motion } from 'motion/react';
import { ELECTION_STEPS } from '../constants';
import { UserPlus, Users, Mail, CheckCircle, FileText } from 'lucide-react';
import { cn } from '../lib/utils';

const iconMap = {
  UserPlus: UserPlus,
  Users: Users,
  Mail: Mail,
  CheckCircle: CheckCircle,
  FileText: FileText,
};

export const Timeline: React.FC = () => {
  return (
    <div id="process" className="py-8">
      <div className="flex flex-col md:flex-row justify-between items-center px-4 relative max-w-7xl mx-auto min-h-[120px]">
        {/* Horizontal Line for Desktop */}
        <div className="hidden md:block absolute h-1 bg-slate-200 left-12 right-12 top-[24px] z-0"></div>
        
        {ELECTION_STEPS.map((step, index) => {
          const isCompleted = step.status === 'completed';
          const isActive = step.status === 'active';

          return (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative z-10 flex flex-col items-center gap-4 mb-8 md:mb-0"
            >
              <div className={cn(
                "w-12 h-12 rounded-full flex items-center justify-center text-white ring-8 ring-[#F0F4FF] transition-all",
                isCompleted ? "bg-green-500" : isActive ? "bg-blue-600 border-4 border-white shadow-lg" : "bg-slate-300"
              )}>
                {isCompleted ? (
                   <CheckCircle className="w-6 h-6 stroke-[3]" />
                ) : (
                  React.createElement(iconMap[step.icon as keyof typeof iconMap] || CheckCircle, { className: "w-5 h-5 stroke-[2.5]" })
                )}
              </div>
              <div className="flex flex-col items-center">
                <span className={cn(
                  "text-xs font-black px-3 py-1 rounded-full shadow-sm whitespace-nowrap",
                  isActive ? "bg-white text-slate-900 border border-slate-100" : "text-slate-400 font-bold"
                )}>
                  {step.title}
                </span>
                {isActive && (
                   <span className="text-[10px] text-blue-600 font-black uppercase tracking-tighter mt-1 animate-pulse">Now Active</span>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
      
      {/* Detailed Description of Active Step (Optional Context) */}
      <div className="mt-8 bg-white rounded-[24px] p-6 border-l-8 border-blue-600 shadow-sm mx-4">
        <h3 className="font-black text-slate-800 text-lg mb-1">Focusing on: Voter Registration</h3>
        <p className="text-slate-600 text-sm">Ensure your details are up to date. Many online registration portals close several weeks before election day.</p>
      </div>
    </div>
  );
};
