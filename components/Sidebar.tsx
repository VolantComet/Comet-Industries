import React, { useRef } from 'react';
import { Layout, FileImage, Plus, FolderOpen, Image as ImageIcon, FileText, Film, Trash2 } from 'lucide-react';
import { Asset, Project } from '../types';

interface SidebarProps {
  isOpen: boolean;
  projects: Project[];
  assets: Asset[];
  onLoadProject: (project: Project) => void;
  onUploadAsset: (asset: Asset) => void;
  onDeleteAsset: (id: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  isOpen, 
  projects, 
  assets, 
  onLoadProject, 
  onUploadAsset,
  onDeleteAsset
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      const type = file.type.startsWith('image/') ? 'image' : file.type.startsWith('video/') ? 'video' : 'text';
      
      const newAsset: Asset = {
        id: Date.now().toString(),
        type: type as any,
        name: file.name,
        data: base64,
        mimeType: file.type
      };
      
      onUploadAsset(newAsset);
    };
    reader.readAsDataURL(file);
    
    // Reset input
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div 
      className={`
        h-full bg-[#1e1e1e]/95 backdrop-blur-xl border-r border-[#3E3E3E] transition-all duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)] flex flex-col
        ${isOpen ? 'w-[260px] opacity-100 translate-x-0' : 'w-0 opacity-0 -translate-x-10 overflow-hidden'}
      `}
    >
      <div className="p-4 pt-5 pb-2">
        <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4 px-2">Projects</h2>
        <div className="space-y-1">
          {projects.length === 0 ? (
            <div className="text-sm text-gray-600 px-2 italic font-light">No saved projects</div>
          ) : (
            projects.map(project => (
              <button
                key={project.id}
                onClick={() => onLoadProject(project)}
                className="w-full flex items-center gap-3 px-2 py-2 rounded-lg text-gray-300 hover:bg-white/10 hover:text-white transition-colors group text-left"
              >
                <Layout size={14} className="opacity-60 group-hover:opacity-100" />
                <span className="text-sm font-medium truncate">{project.name}</span>
              </button>
            ))
          )}
        </div>
      </div>

      <div className="h-px bg-[#3E3E3E] mx-4 my-2"></div>

      <div className="flex-1 p-4 overflow-y-auto">
        <div className="flex items-center justify-between mb-4 px-2">
            <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Assets</h2>
            <button 
                onClick={() => fileInputRef.current?.click()}
                className="p-1 hover:bg-white/10 rounded text-gray-400 hover:text-white transition-colors"
                title="Upload Asset"
            >
                <Plus size={14} />
            </button>
            <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                className="hidden" 
                accept="image/*,video/*"
            />
        </div>

        <div className="space-y-2">
            {assets.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-8 border-2 border-dashed border-[#3E3E3E] rounded-xl">
                    <FolderOpen size={24} className="text-gray-600 mb-2" />
                    <span className="text-xs text-gray-500">No assets</span>
                </div>
            ) : (
                assets.map(asset => (
                    <div key={asset.id} className="relative group bg-[#2A2A2A] rounded-lg p-2 border border-[#3E3E3E] hover:border-gray-500 transition-colors">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded bg-[#1A1A1A] flex items-center justify-center flex-shrink-0 text-gray-500 overflow-hidden">
                                {asset.type === 'image' ? (
                                    <img src={asset.data} alt={asset.name} className="w-full h-full object-cover" />
                                ) : asset.type === 'video' ? (
                                    <Film size={14} />
                                ) : (
                                    <FileText size={14} />
                                )}
                            </div>
                            <div className="min-w-0 flex-1">
                                <div className="text-xs text-gray-300 truncate font-medium">{asset.name}</div>
                                <div className="text-[10px] text-gray-600 uppercase">{asset.type}</div>
                            </div>
                            <button 
                                onClick={() => onDeleteAsset(asset.id)}
                                className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-red-500/20 text-gray-500 hover:text-red-400 rounded transition-all"
                            >
                                <Trash2 size={12} />
                            </button>
                        </div>
                    </div>
                ))
            )}
        </div>
      </div>
      
      <div className="p-4 border-t border-[#3E3E3E]">
        <div className="text-[10px] text-gray-600 font-mono text-center">
             Project Assets will be<br/>used in next generation
        </div>
      </div>
    </div>
  );
};