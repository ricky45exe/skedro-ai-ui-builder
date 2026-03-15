"use client";

import React, { useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { 
  X, 
  Copy, 
  Check, 
  Download, 
  Code2, 
  Terminal,
  ExternalLink,
  Laptop
} from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  code: string;
}

export const ExportModal = ({ isOpen, onClose, code }: ExportModalProps) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([code], { type: 'text/javascript' });
    element.href = URL.createObjectURL(file);
    element.download = "skedro-website.jsx";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative w-full max-w-4xl h-[85vh] bg-white rounded-[2.5rem] shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-300">
        
        {/* Header */}
        <div className="flex items-center justify-between px-10 py-8 border-b border-black/5 bg-gray-50/50">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-black flex items-center justify-center">
              <Code2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-brand-nearblack">Export Code</h2>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-[2px] mt-0.5">Ready for production</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-3 hover:bg-black/5 rounded-full transition-colors group"
          >
            <X className="w-6 h-6 text-gray-400 group-hover:text-black" />
          </button>
        </div>

        {/* Code Body */}
        <div className="flex-1 overflow-hidden flex flex-col p-8">
          <div className="flex-1 rounded-[2rem] overflow-hidden border border-black/5 shadow-inner bg-[#1e1e1e] relative group">
            {/* Window Controls Decor */}
            <div className="absolute top-4 left-6 flex gap-2 z-10">
              <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
              <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
              <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
            </div>
            
            <div className="h-full overflow-auto custom-scrollbar pt-12 pb-6 px-6">
              <SyntaxHighlighter
                language="jsx"
                style={vscDarkPlus}
                customStyle={{
                  background: 'transparent',
                  padding: 0,
                  margin: 0,
                  fontSize: '14px',
                  lineHeight: '1.6',
                }}
              >
                {code}
              </SyntaxHighlighter>
            </div>

            {/* Floating Quick Actions */}
            <div className="absolute bottom-6 right-6 flex items-center gap-2">
              <Button 
                onClick={handleCopy}
                size="sm"
                variant="secondary"
                className="bg-white/10 hover:bg-white/20 border-white/5 text-white gap-2 backdrop-blur-md"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? "Copied!" : "Copy"}
              </Button>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-10 py-8 bg-black flex items-center justify-between">
           <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-white/40">
                <Terminal className="w-4 h-4" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Next.js + Tailwind</span>
              </div>
              <div className="flex items-center gap-2 text-white/40">
                <Laptop className="w-4 h-4" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Responsive Design</span>
              </div>
           </div>
           
           <div className="flex items-center gap-4">
              <Button 
                onClick={handleDownload}
                className="bg-brand-sand text-brand-nearblack hover:bg-white transition-all font-bold px-8 shadow-xl shadow-white/5 flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download .jsx
              </Button>
              <Button 
                variant="ghost" 
                className="text-white hover:bg-white/10 gap-2"
                onClick={() => window.open('https://tailwindcss.com/docs', '_blank')}
              >
                <ExternalLink className="w-4 h-4" />
                Docs
              </Button>
           </div>
        </div>
      </div>
    </div>
  );
};
