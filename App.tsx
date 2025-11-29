import React, { useState } from 'react';
import { SafariToolbar } from './components/SafariToolbar';
import { NewTabPage } from './components/NewTabPage';
import { CodeEditor } from './components/CodeEditor';
import { Sidebar } from './components/Sidebar';
import { generateWebsiteContent } from './services/geminiService';
import { ViewMode, Asset, Project } from './types';

function App() {
  const [url, setUrl] = useState<string>('');
  const [content, setContent] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.PREVIEW);
  
  // Sidebar & Assets State
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true);
  const [assets, setAssets] = useState<Asset[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);

  const handleNavigate = async (prompt: string) => {
    setUrl(prompt);
    setIsLoading(true);
    setViewMode(ViewMode.PREVIEW); 
    
    // Call Gemini with prompt AND active assets
    const generatedHtml = await generateWebsiteContent(prompt, assets);
    
    setContent(generatedHtml);
    setIsLoading(false);

    // Save as a simple "recent project"
    const newProject: Project = {
        id: Date.now().toString(),
        name: prompt.length > 30 ? prompt.substring(0, 30) + '...' : prompt,
        content: generatedHtml,
        assets: [...assets] 
    };
    setProjects(prev => [newProject, ...prev]);
  };

  const handleRefresh = () => {
    if (url) {
        handleNavigate(url);
    }
  };

  const toggleViewMode = () => {
    setViewMode(prev => prev === ViewMode.PREVIEW ? ViewMode.CODE : ViewMode.PREVIEW);
  };

  // Asset Management
  const handleUploadAsset = (asset: Asset) => {
    setAssets(prev => [...prev, asset]);
  };

  const handleDeleteAsset = (id: string) => {
    setAssets(prev => prev.filter(a => a.id !== id));
  };

  const handleLoadProject = (project: Project) => {
    if (project.content) {
        setContent(project.content);
        setUrl(project.name);
        setAssets(project.assets || []);
    }
  };

  return (
    <div className="h-full w-full flex flex-col items-center justify-center p-4 md:p-6 lg:p-10 transition-all bg-[#0f0f0f]">
      {/* Mac Window Container - Dark Mode */}
      <div className="w-full h-full max-w-[1600px] flex flex-col bg-[#1E1E1E] rounded-xl shadow-2xl overflow-hidden ring-1 ring-white/10 relative transition-all duration-500 ease-out transform">
        
        {/* Safari Toolbar */}
        <SafariToolbar 
            url={url} 
            isLoading={isLoading} 
            onNavigate={handleNavigate}
            onRefresh={handleRefresh}
            viewMode={viewMode}
            onToggleView={toggleViewMode}
            currentContent={content}
            isSidebarOpen={isSidebarOpen}
            onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        />

        {/* Main Layout Area: Sidebar + Browser Viewport */}
        <div className="flex-1 flex overflow-hidden relative">
            
            {/* Sidebar Component */}
            <Sidebar 
                isOpen={isSidebarOpen}
                projects={projects}
                assets={assets}
                onLoadProject={handleLoadProject}
                onUploadAsset={handleUploadAsset}
                onDeleteAsset={handleDeleteAsset}
            />

            {/* Browser Content Area */}
            <div className="flex-1 relative bg-[#1E1E1E] flex flex-col min-w-0">
                {!content && !isLoading && (
                    <NewTabPage onSuggestionClick={handleNavigate} />
                )}

                {(content || isLoading) && (
                    <div className="flex-1 relative w-full h-full">
                        {viewMode === ViewMode.PREVIEW ? (
                            <iframe 
                                title="Preview"
                                srcDoc={content || ''}
                                className={`w-full h-full border-none transition-opacity duration-500 ${isLoading && !content ? 'opacity-0' : 'opacity-100'} bg-white`}
                                sandbox="allow-scripts allow-same-origin" 
                            />
                        ) : (
                            <CodeEditor code={content || ''} />
                        )}

                        {/* Loading Overlay */}
                        {isLoading && content && viewMode === ViewMode.PREVIEW && (
                            <div className="absolute inset-0 bg-[#1E1E1E]/20 backdrop-blur-[2px] z-10 pointer-events-none transition-all duration-500" />
                        )}
                    </div>
                )}
            </div>
        </div>
        
        {/* Bottom Status Bar */}
        {viewMode === ViewMode.CODE && (
            <div className="h-6 bg-[#252525] text-gray-400 text-[10px] flex items-center px-3 font-mono border-t border-black z-20">
                Generated by Gemini • {content?.length || 0} chars
            </div>
        )}
      </div>

      {/* Simple Dock Hint */}
      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 h-16 px-4 bg-white/5 backdrop-blur-xl border border-white/5 rounded-2xl flex items-end justify-center gap-4 pb-2 shadow-2xl z-[-1] hover:z-50 hover:scale-105 transition-all duration-300">
         <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-200 to-gray-400 shadow-lg mb-1 opacity-90"></div>
         <div className="w-12 h-12 rounded-xl bg-gray-600 shadow-lg mb-1 opacity-80"></div>
         <div className="w-12 h-12 rounded-xl bg-gray-800 shadow-lg mb-1 opacity-80 ring-1 ring-white/10"></div>
      </div>
    </div>
  );
}

export default App;