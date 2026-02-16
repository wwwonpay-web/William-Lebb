
import React, { useState, useRef, useEffect } from 'react';
import { gemini } from '../services/gemini';
import { ChatMessage } from '../types';

const AIChat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Hello. I am Alex\'s professional AI representative. How can I assist you with information about his work or availability?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setLoading(true);

    const history = messages.map(m => ({
      role: m.role,
      parts: [{ text: m.text }]
    }));

    const responseText = await gemini.chat(history, userMessage);
    setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    setLoading(false);
  };

  return (
    <section id="ai-chat" className="py-24 px-6 max-w-6xl mx-auto bg-zinc-950/50">
      <div className="max-w-3xl mx-auto border border-zinc-800 bg-black">
        <div className="p-4 border-b border-zinc-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">AI Assistant Online</span>
          </div>
          <span className="text-[10px] font-mono text-zinc-600">v3.0.FLASH</span>
        </div>
        
        <div 
          ref={scrollRef}
          className="h-96 overflow-y-auto p-6 space-y-6 scroll-smooth"
        >
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] p-4 text-sm leading-relaxed ${
                m.role === 'user' 
                  ? 'bg-zinc-800 text-white border-l-2 border-white' 
                  : 'bg-zinc-950 text-zinc-300 border border-zinc-800'
              }`}>
                {m.text}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-zinc-950 border border-zinc-800 p-4">
                <div className="flex space-x-1">
                  <div className="w-1.5 h-1.5 bg-zinc-600 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-zinc-600 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-1.5 h-1.5 bg-zinc-600 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                </div>
              </div>
            </div>
          )}
        </div>

        <form onSubmit={handleSend} className="p-4 border-t border-zinc-800 flex space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask anything about Alex's professional background..."
            className="flex-1 bg-transparent border-none focus:ring-0 text-sm text-zinc-300 placeholder:text-zinc-700"
          />
          <button 
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-white text-black text-[10px] font-bold uppercase tracking-widest hover:bg-zinc-200 transition-colors disabled:bg-zinc-800"
          >
            {loading ? 'Thinking...' : 'Send'}
          </button>
        </form>
      </div>
    </section>
  );
};

export default AIChat;
