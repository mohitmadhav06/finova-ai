import React from 'react';
import { Bot, Sparkles } from 'lucide-react';

interface FloatingCFOButtonProps {
  onOpenCFO: () => void;
}

export const FloatingCFOButton: React.FC<FloatingCFOButtonProps> = ({ onOpenCFO }) => {
  return (
    <button
      onClick={onOpenCFO}
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 px-4 py-3 rounded-full bg-gradient-to-r from-brand-600 via-indigo-600 to-brand-500 text-white font-semibold text-xs shadow-2xl shadow-brand-500/40 hover:shadow-brand-500/60 hover:scale-105 active:scale-95 transition-all duration-200 border border-brand-400/30 group"
    >
      <div className="relative">
        <Bot className="w-4 h-4 text-white group-hover:rotate-12 transition-transform" />
        <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
      </div>
      <span>Ask AI CFO</span>
      <Sparkles className="w-3 h-3 text-brand-200" />
    </button>
  );
};
