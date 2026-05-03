import React from 'react';
import { Youtube } from 'lucide-react';
import { useUser } from '../context/UserContext';
import { motion } from 'motion/react';

export const VoterTutorials: React.FC = () => {
  const { persona } = useUser();

  if (persona !== 'First-Time Voter') return null;

  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-[32px] p-8 border-b-8 border-red-500 shadow-sm"
    >
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center">
          <Youtube className="w-6 h-6 text-red-600" />
        </div>
        <div>
          <h3 className="text-2xl font-black text-slate-800">Video Tutorials for First-Time Voters</h3>
          <p className="text-slate-500 font-medium mt-1 text-sm bg-red-50 text-red-700 px-2 py-1 rounded inline-block font-bold">Powered by YouTube</p>
        </div>
      </div>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-100 aspect-video bg-slate-100 relative">
          <iframe 
            width="100%" 
            height="100%" 
            src="https://www.youtube.com/embed/S0a2r7_H4Hw" 
            title="How to use EVM machine" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          ></iframe>
        </div>
        <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-100 aspect-video bg-slate-100 relative">
          <iframe 
            width="100%" 
            height="100%" 
            src="https://www.youtube.com/embed/zPDN5cIf37E" 
            title="Why Voting Matters" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          ></iframe>
        </div>
      </div>
    </motion.section>
  );
};
