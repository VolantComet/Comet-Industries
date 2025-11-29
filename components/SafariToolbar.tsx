import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  ArrowRight, 
  RotateCw, 
  ShieldCheck, 
  Search, 
  Share, 
  Plus, 
  Layout, 
  Code,
  Eye,
  Download
} from 'lucide-react';
import { MacButtons } from './MacButtons';
import { ViewMode } from '../types';

interface SafariToolbarProps {
  url: string;
  isLoading: boolean;
  onNavigate: (url: string) => void;
  onRefresh: () => void;
  viewMode: ViewMode;
  onToggleView: () => void;
  currentContent: string | null;
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
}

export const SafariToolbar: React.FC<SafariToolbarProps> = ({ 
  url, 
  isLoading, 
  onNavigate, 
  onRefresh,
  viewMode,
  onToggleView,
  currentContent,
  isSidebarOpen,
  onToggleSidebar
}) => {
  const [inputValue, setInputValue] = useState(url);

  useEffect(() => {
    setInputValue(url);
  }, [url]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onNavigate(inputValue);
    }
  };

  const handleDownload = () => {
    if (!currentContent) return;
    const blob = new Blob([currentContent], { type: 'text/html' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'website.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-[#1e1e1e] border-b border-[#000000] pt-3 pb-3 px-4 flex flex-col gap-3 transition-all duration-300 z-20">
      
      {/* Top Row: Window Controls and Tab/Nav simulation */}
      <div className="flex items-center justify-between w-full h-7">
        <div className="flex-1 flex items-center gap-4">
           <MacButtons />
           <button 
                onClick={onToggleSidebar}
                className={`p-1.5 rounded-md transition-colors ${isSidebarOpen ? 'bg-white/10 text-white' : 'hover:bg-white/5 text-gray-500 hover:text-gray-300'}`}
                title="Toggle Sidebar"
            >
                <Layout size={14} />
           </button>
        </div>
        
        {/* Fake Title / Tab Info */}
        <div className="flex-1 text-center text-xs font-medium text-gray-400 truncate opacity-90 select-none tracking-wide">
          {inputValue ? (inputValue.length > 40 ? inputValue.substring(0, 40) + '...' : inputValue) : 'Comet Industries'}
        </div>

        <div className="flex-1 flex justify-end gap-2">
            {currentContent && (
                 <button 
                    onClick={handleDownload}
                    className="p-1.5 hover:bg-white/5 rounded-md text-gray-500 hover:text-white transition-colors"
                    title="Export to HTML"
                >
                    <Download size={14} />
                </button>
            )}
            <button 
                onClick={onToggleView}
                className={`p-1.5 rounded-md transition-colors ${viewMode === ViewMode.CODE ? 'bg-white/10 text-white shadow-sm' : 'hover:bg-white/5 text-gray-500'}`}
                title="Toggle Code View"
            >
                {viewMode === ViewMode.CODE ? <Eye size={14} /> : <Code size={14} />}
            </button>
            <button className="p-1.5 hover:bg-white/5 rounded-md text-gray-500 transition-colors">
                <Share size={14} />
            </button>
            <button className="p-1.5 hover:bg-white/5 rounded-md text-gray-500 transition-colors">
                <Plus size={14} />
            </button>
        </div>
      </div>

      {/* Bottom Row: Navigation & Address Bar */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3 text-gray-500">
          <button className="hover:text-gray-300 transition-colors disabled:opacity-30" disabled>
            <ArrowLeft size={18} strokeWidth={1.5} />
          </button>
          <button className="hover:text-gray-300 transition-colors disabled:opacity-30" disabled>
            <ArrowRight size={18} strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex-1 relative group">
          <form onSubmit={handleSubmit} className="relative z-10">
            <div className={`absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none transition-opacity duration-300 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
               <Search size={14} className="text-gray-600" />
            </div>
             <div className={`absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none transition-opacity duration-300 ${isLoading ? 'opacity-100' : 'opacity-0'}`}>
               <div className="animate-spin h-3.5 w-3.5 border-2 border-gray-500 border-t-transparent rounded-full"></div>
            </div>

            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="w-full bg-[#121212] group-hover:bg-[#1a1a1a] focus:bg-[#121212] text-gray-200 text-sm rounded-lg py-2 pl-9 pr-8 outline-none border border-transparent focus:border-white/20 focus:ring-1 focus:ring-white/10 transition-all text-center focus:text-left placeholder-zinc-700 shadow-inner tracking-wide font-light"
              placeholder="Search or enter website address"
            />
            
            <div className="absolute inset-y-0 right-0 pr-2 flex items-center">
               <button 
                type="button" 
                onClick={onRefresh}
                className="p-1 hover:bg-white/10 rounded-full transition-colors text-gray-500 hover:text-gray-300"
               >
                 <RotateCw size={12} className={isLoading ? 'animate-spin' : ''} />
               </button>
            </div>
          </form>
          
          {/* Progress Bar Simulation */}
          {isLoading && (
            <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#121212] rounded-b-lg overflow-hidden">
                <div className="h-full bg-white animate-[loading_2s_ease-in-out_infinite] w-full origin-left opacity-70"></div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3 text-gray-500">
             <ShieldCheck size={16} strokeWidth={1.5} className="hover:text-gray-300 cursor-pointer"/>
        </div>
      </div>
      
      <style>{`
        @keyframes loading {
            0% { transform: scaleX(0); }
            50% { transform: scaleX(0.7); }
            100% { transform: scaleX(1); opacity: 0; }
        }
      `}</style>
    </div>
  );
};