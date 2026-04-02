'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, X, SendHorizontal, BotMessageSquare } from 'lucide-react';

interface QuickSuggestion {
  id: number;
  text: string;
}

export const HealthAssistantModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<{ sender: 'ai' | 'user'; text: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<QuickSuggestion[]>([]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const getGreeting = async () => {
        setLoading(true);
        try {
          // Send patient context to your backend API
          const contextData = {
            age: 25, 
            analyzedReportText: sessionStorage.getItem('reportText'), 
            currentStatus: 'Hydration: 2800ml/3500ml', 
          };

          const res = await fetch('/api/assistant', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(contextData),
          });
          const result = await res.json();
          setMessages([{ sender: 'ai', text: result.response }]);
          setSuggestions(result.quickSuggestions || []);
        } catch (e) {
          setError('Could not connect to assistant.');
        } finally {
          setLoading(false);
        }
      };
      getGreeting();
    }
  }, [isOpen, messages.length]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-6 backdrop-blur-sm transition-opacity">
      <div className="bg-[#f2f4f6] rounded-3xl w-full max-w-lg shadow-2xl p-7 relative border border-gray-100/50">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#7c3AED] flex items-center justify-center shadow-lg shadow-purple-900/20">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">Health Assistant</h3>
              <p className="text-[10px] font-bold text-teal-700 uppercase tracking-widest mt-0.5">ONLINE NOW</p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-red-500 transition active:scale-95">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Chat Window */}
        <div className="min-h-[16rem] space-y-6 mb-8 pr-2 max-h-[20rem] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-200">
          {messages.map((msg, i) => (
            <div key={i} className={\`flex items-start gap-3 \${msg.sender === 'ai' ? '' : 'justify-end'}\`}>
              {msg.sender === 'ai' && (
                <div className="w-8 h-8 rounded-full bg-gray-100 border flex items-center justify-center shrink-0">
                  <BotMessageSquare className="w-4 h-4 text-gray-400" />
                </div>
              )}
              <div className={\`p-5 rounded-3xl max-w-[85%] font-medium leading-relaxed \${
                msg.sender === 'ai' 
                  ? 'bg-[#7C3AED] text-white text-[13px] rounded-tl-lg' 
                  : 'bg-white text-gray-800 text-sm rounded-tr-lg border'
              }\`}>
                {msg.text}
              </div>
            </div>
          ))}
          {loading && <div className="text-xs text-gray-400">AI is thinking...</div>}
          {error && <div className="text-xs text-red-500">{error}</div>}
        </div>

        {/* Quick Suggestions */}
        {suggestions.length > 0 && (
          <div className="mb-6 space-y-3">
            <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-3">Quick Suggestions</p>
            <div className="flex flex-wrap gap-2.5">
              {suggestions.map((suggestion) => (
                <button 
                  key={suggestion.id}
                  className="bg-white hover:bg-teal-50 text-teal-800 border border-teal-100 text-[13px] font-bold px-5 py-2.5 rounded-full transition active:scale-95 shadow-sm"
                >
                  {suggestion.text}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Chat Input */}
        <div className="bg-white rounded-xl p-2.5 flex items-center border shadow-inner">
          <input 
            type="text" 
            placeholder="Ask me anything..." 
            className="flex-1 px-3 py-1 text-sm text-gray-700 placeholder-gray-400 outline-none"
          />
          <button className="text-[#7c3AED] hover:text-[#0b7a62] p-1.5 active:scale-95 transition">
            <SendHorizontal className="w-5 h-5 fill-current" />
          </button>
        </div>

      </div>
    </div>
  );
};
