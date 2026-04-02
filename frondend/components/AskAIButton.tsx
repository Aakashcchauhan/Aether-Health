import React from 'react';
import { Sparkles } from 'lucide-react';

interface AskAIButtonProps {
  onClick: () => void;
}

export const AskAIButton: React.FC<AskAIButtonProps> = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-10 right-10 z-50 flex items-center gap-2.5 px-6 py-3 bg-[#0d9488] text-white rounded-full shadow-2xl shadow-teal-900/40 hover:bg-[#0b7a62] active:scale-95 transition-all group"
    >
      <div className="w-5 h-5 flex items-center justify-center bg-white/20 rounded-full group-hover:rotate-12 transition-transform">
        <Sparkles className="w-3.5 h-3.5 text-white" />
      </div>
      <span className="font-bold text-sm tracking-tight">Ask AI</span>
    </button>
  );
};
