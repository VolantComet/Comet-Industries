import React from 'react';

interface CodeEditorProps {
    code: string;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({ code }) => {
  return (
    <div className="h-full w-full bg-[#1e1e1e] text-gray-300 font-mono text-sm overflow-auto">
        <div className="flex items-center px-4 py-2 bg-[#252525] border-b border-black sticky top-0 z-10 text-xs text-gray-500 select-none">
            <span className="mr-4 text-gray-300 font-medium">index.html</span>
            <span className="flex-1"></span>
            <span className="text-gray-600">Read-only</span>
        </div>
        <pre className="p-4">
            <code>{code}</code>
        </pre>
    </div>
  );
};