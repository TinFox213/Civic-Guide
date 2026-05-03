import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Bot, User, Loader2, RefreshCcw, Sparkles, Mic, Volume2 } from 'lucide-react';
import { Message } from '../types';
import { askCivicAssistant } from '../services/geminiService';
import ReactMarkdown from 'react-markdown';
import { cn } from '../lib/utils';
import { SUGGESTED_QUERIES } from '../constants';
import { useLanguage } from '../context/LanguageContext';
import { useUser } from '../context/UserContext';

export const ChatAssistant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'model', 
      content: "Hi there! 👋 I'm your Civic Assistant, and I am absolutely thrilled you're here. Taking the time to learn about the election process is a huge step in making a real difference in your community! How can I support your civic journey today?" 
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { language } = useLanguage();
  const { persona } = useUser();
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    // Initialize Web Speech API for recording
    if ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        setIsListening(false);
      };

      recognitionRef.current.onerror = () => {
        setIsListening(false);
      };
      
      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, []);

  const toggleListen = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      setInput('');
      recognitionRef.current?.start();
      setIsListening(true);
    }
  };

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      // Basic markdown removal for speech
      const cleanText = text.replace(/[*_#]/g, '').replace(/\[(.*?)\]\(.*?\)/g, '$1');
      const utterance = new SpeechSynthesisUtterance(cleanText);
      // Rough language mapping for TTS voice if needed
      if (language === 'Hindi') utterance.lang = 'hi-IN';
      else if (language === 'Tamil') utterance.lang = 'ta-IN';
      else utterance.lang = 'en-IN';
      window.speechSynthesis.speak(utterance);
    }
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSubmit = async (e?: React.FormEvent, overrideText?: string) => {
    if (e) e.preventDefault();
    const textToSubmit = overrideText || input.trim();
    if (!textToSubmit || isLoading) return;

    setInput('');
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    }

    setMessages(prev => [...prev, { role: 'user', content: textToSubmit }]);
    setIsLoading(true);

    try {
      const response = await askCivicAssistant(textToSubmit, messages, language, persona);
      setMessages(prev => [...prev, { role: 'model', content: response }]);
      speakText(response); // Auto-read aloud
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', content: "Sorry, I encountered an error. Please try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([{ 
      role: 'model', 
      content: "Hi there! 👋 I'm your Civic Assistant, and I am absolutely thrilled you're here. Taking the time to learn about the election process is a huge step in making a real difference in your community! How can I support your civic journey today?" 
    }]);
  };

  return (
    <section id="assistant" className="grid grid-cols-1 md:grid-cols-12 gap-8">
      <div className="md:col-span-7 bg-white rounded-[32px] border-b-8 border-blue-600 shadow-sm h-[600px] flex flex-col overflow-hidden">
        {/* Chat Header */}
        <div className="p-6 bg-white border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-black text-sm">
              ?
            </div>
            <div>
              <h3 className="font-black text-slate-800 text-lg leading-none">Quick Assistant</h3>
              <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mt-1">Powered by Google Search</p>
            </div>
          </div>
          <button 
            onClick={clearChat}
            className="p-2 text-slate-400 hover:text-blue-600 transition-all font-bold"
            aria-label="Clear chat"
          >
            <RefreshCcw className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Chat Messages */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-6 space-y-4 scroll-smooth bg-slate-50/50"
          aria-live="polite"
        >
          <AnimatePresence initial={false}>
            {messages.map((message, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className={cn(
                  "flex gap-3 max-w-[90%]",
                  message.role === 'user' ? "ml-auto" : ""
                )}
              >
                <div className={cn(
                  "p-4 rounded-[20px] text-sm leading-relaxed font-medium shadow-sm",
                  message.role === 'user' 
                    ? "bg-blue-600 text-white rounded-tr-none" 
                    : "bg-white border border-slate-100 text-slate-700 rounded-tl-none"
                )}>
                  <div className="markdown-body prose-sm">
                    <ReactMarkdown>{message.content}</ReactMarkdown>
                  </div>
                  {message.role === 'model' && (
                    <div className="flex gap-2 mt-3 pt-3 border-t border-slate-100">
                       <button 
                         onClick={() => speakText(message.content)}
                         className="text-[10px] bg-slate-50 text-slate-500 hover:text-slate-700 hover:bg-slate-100 px-2 py-1 rounded font-bold uppercase tracking-wider flex items-center gap-1 transition-colors"
                         aria-label="Listen to response"
                       >
                         Listen
                       </button>
                       <a 
                         href={`https://mail.google.com/mail/?view=cm&fs=1&su=Civic%20Assistant%20Response&body=${encodeURIComponent(message.content)}`}
                         target="_blank" rel="noopener noreferrer"
                         className="text-[10px] bg-red-50 text-red-600 hover:bg-red-100 px-2 py-1 rounded font-bold uppercase tracking-wider flex items-center gap-1 transition-colors"
                       >
                         Share via Gmail
                       </a>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
            {isLoading && (
              <div className="flex gap-2 items-center text-blue-600 p-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span className="text-xs font-black uppercase tracking-widest">Thinking...</span>
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Input Area */}
        <div className="p-6 bg-white border-t border-slate-50">
          <div className="flex flex-wrap gap-2 mb-4">
             {SUGGESTED_QUERIES.map((q, i) => (
               <button 
                key={i}
                onClick={() => handleSubmit(undefined, q)}
                className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded-full text-[11px] font-black border border-blue-100 hover:bg-blue-100 transition-all cursor-pointer whitespace-nowrap"
               >
                 {q}
               </button>
             ))}
          </div>
          <form onSubmit={handleSubmit} className="flex gap-2 relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a question..."
              className="flex-1 bg-slate-100 rounded-xl pl-4 pr-12 py-4 outline-none border-2 border-transparent focus:border-blue-600 font-bold transition-all"
              disabled={isLoading}
              aria-label="Message input"
            />
            <button
              type="button"
              onClick={toggleListen}
              className={cn(
                "absolute right-[76px] top-1/2 -translate-y-1/2 p-2 rounded-lg transition-colors",
                isListening ? "text-red-500 bg-red-100 animate-pulse" : "text-slate-400 hover:text-blue-600 hover:bg-blue-50"
              )}
              aria-label={isListening ? "Stop listening" : "Start dictation"}
            >
              <Mic className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="bg-blue-600 text-white p-4 rounded-xl shadow-lg hover:bg-blue-700 disabled:opacity-50 transition-all active:scale-95"
              aria-label="Send message"
            >
              <Send className="w-6 h-6 rotate-90" aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>

      {/* Suggested Questions (Sidebar style to match milestone cards) */}
      <div className="md:col-span-5 space-y-4 h-full flex flex-col">
        <div className="bg-red-500 rounded-[28px] p-8 text-white flex flex-col justify-between flex-1 relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 w-32 h-32 bg-red-400 rounded-full opacity-30 group-hover:scale-125 transition-transform"></div>
          <h4 className="text-xs font-black uppercase tracking-[0.2em] opacity-80 mb-4">Critical Deadline</h4>
          <div>
            <p className="text-5xl font-black mb-2">Oct 18</p>
            <p className="font-bold text-xl leading-snug">Registration portal closes for online applicants.</p>
          </div>
        </div>
        
        <div className="bg-yellow-400 rounded-[28px] p-8 text-slate-900 flex flex-col justify-center gap-2 flex-1 border-b-8 border-yellow-500">
          <p className="text-xs font-black uppercase tracking-widest text-yellow-900">Ballot Prep</p>
          <p className="text-2xl font-black leading-tight">Preview Your <br/>Ballot Today</p>
          <button className="mt-4 bg-white/40 hover:bg-white/60 transition-colors w-12 h-12 rounded-full flex items-center justify-center text-slate-900">
            <RefreshCcw className="w-5 h-5 font-black" />
          </button>
        </div>
      </div>
    </section>
  );
};
