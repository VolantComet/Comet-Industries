import React from 'react';
import { Compass, Sparkles, Code2, Briefcase, LayoutTemplate } from 'lucide-react';

interface NewTabPageProps {
    onSuggestionClick: (prompt: string) => void;
}

export const NewTabPage: React.FC<NewTabPageProps> = ({ onSuggestionClick }) => {
  const suggestions = [
    { icon: <LayoutTemplate size={20} />, text: "A minimalist architecture portfolio with grid layout" },
    { icon: <Briefcase size={20} />, text: "A corporate law firm landing page, serif fonts, gold accents" },
    { icon: <Code2 size={20} />, text: "A dark-themed SaaS documentation site" },
    { icon: <Sparkles size={20} />, text: "A luxury watch brand showcase with hero video section" },
  ];

  return (
    <div className="h-full w-full bg-[#1e1e1e] flex flex-col items-center justify-center p-8 overflow-y-auto">
      <div className="max-w-2xl w-full text-center space-y-12">
        <div className="space-y-6">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-[#252525] shadow-2xl mb-4 border border-white/5">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gray-700 to-black flex items-center justify-center text-white ring-1 ring-white/10">
                    <Compass size={32} strokeWidth={1} />
                </div>
            </div>
            <h1 className="text-4xl font-extralight text-white tracking-tight">Comet Industries</h1>
            <p className="text-gray-500 text-lg font-light tracking-wide">Enter a prompt to generate your website.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {suggestions.map((s, i) => (
                <button 
                    key={i}
                    onClick={() => onSuggestionClick(s.text)}
                    className="flex items-center gap-4 p-5 bg-[#252525] rounded-xl shadow-sm hover:shadow-xl hover:bg-[#2a2a2a] border border-transparent hover:border-white/5 transition-all duration-300 text-left group"
                >
                    <div className="p-2.5 bg-[#1e1e1e] text-gray-400 rounded-lg group-hover:bg-white/5 group-hover:text-white transition-colors duration-300">
                        {s.icon}
                    </div>
                    <span className="text-gray-400 text-sm font-medium group-hover:text-gray-200 transition-colors duration-300">{s.text}</span>
                </button>
            ))}
        </div>

        <div className="pt-12 flex justify-center">
            <div className="px-4 py-1 rounded-full bg-white/5 border border-white/5 text-[10px] text-gray-500 font-medium tracking-widest uppercase">
                Powered by Gemini 2.5 Flash
            </div>
        </div>
      </div>
    </div>
  );
};