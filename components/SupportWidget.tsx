
import React, { useState, useEffect, useRef } from 'react';
import { Message, QuickReply } from '../types';
import { COLORS } from '../constants';

export const SupportWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'active' | 'escalated' | 'closed'>('active');
  
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const startChat = () => {
    const id = `ui_${Math.random().toString(36).substring(2, 11)}`;
    setSessionId(id);
    
    setMessages([{
      id: '1',
      sender: 'bot',
      content: "Hi! I'm the MANAS360 AI-powered instant support assistant. How can I help you explore our interface today?",
      timestamp: Date.now(),
      quickReplies: [
        { label: "Frontend Stack", value: "product" },
        { label: "Pricing View", value: "pricing" },
        { label: "Demo Escalation", value: "escalate" }
      ]
    }]);
  };

  const handleBotReply = (userText: string) => {
    const msg = userText.toLowerCase();
    setLoading(true);

    setTimeout(() => {
      let reply: Partial<Message> = {
        id: Date.now().toString(),
        sender: 'bot',
        timestamp: Date.now(),
      };

      if (msg.includes("escalate") || msg.includes("human")) {
        reply.content = "I understand you'd like to speak with a specialist. I'm starting the escalation transition now.";
        reply.quickReplies = [{ label: "Yes, Connect Me", value: "escalate_confirm" }];
      } else if (msg.includes("price") || msg.includes("pricing")) {
        reply.content = "Our pricing is structured across three tiers: Starter, Pro, and Enterprise. You can view the full comparison on the Pricing page.";
        reply.quickReplies = [{ label: "Go to Pricing", value: "nav_pricing" }];
      } else {
        reply.content = "That sounds interesting! As a frontend prototype, I'm here to show you how a real support conversation would look and feel.";
        reply.quickReplies = [{ label: "Show Tech Stack", value: "nav_product" }];
      }

      setMessages(prev => [...prev, reply as Message]);
      setLoading(false);
    }, 800);
  };

  const sendMessage = async (text: string) => {
    if (!text.trim() || !sessionId || status === 'closed') return;

    setMessages(prev => [...prev, {
      id: Date.now().toString(),
      sender: 'user',
      content: text,
      timestamp: Date.now()
    }]);
    setInput('');
    handleBotReply(text);
  };

  const simulateAgentJoin = () => {
    setLoading(true);
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        sender: 'agent',
        content: "Hello! I'm Sarah from the specialist team. I've joined the session to assist you with your complex inquiry.",
        timestamp: Date.now()
      }]);
      setLoading(false);
    }, 2000);
  };

  const handleQuickReply = (qr: QuickReply) => {
    if (qr.value === 'escalate_confirm' || qr.value === 'escalate') {
      setStatus('escalated');
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        sender: 'system',
        content: `TRANSITIONING TO HUMAN SUPPORT...`,
        timestamp: Date.now()
      }]);
      simulateAgentJoin();
    } else if (qr.value.startsWith('nav_')) {
      const target = qr.value.replace('nav_', '');
      // In a real app we'd trigger navigation here
      sendMessage(qr.label);
    } else {
      sendMessage(qr.label);
    }
  };

  const toggleChat = () => {
    if (!isOpen && !sessionId) startChat();
    setIsOpen(!isOpen);
  };

  if (!isOpen) {
    return (
      <button
        onClick={toggleChat}
        className="fixed bottom-6 right-6 w-16 h-16 rounded-full flex items-center justify-center text-white shadow-2xl transition-all hover:scale-110 active:scale-95 animate-pulse-custom z-50 border-4 border-white"
        style={{ backgroundColor: COLORS.primary }}
      >
        <i className="fas fa-comment-dots text-2xl"></i>
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-[380px] h-[580px] bg-white rounded-[2.5rem] shadow-3xl flex flex-col overflow-hidden z-50 border border-blue-100 animate-in slide-in-from-bottom-5 duration-300">
      <div className="p-6 flex items-center justify-between text-white" style={{ backgroundColor: COLORS.primary }}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center text-white border border-white/10">
            <i className={`fas ${status === 'escalated' ? 'fa-user-tie' : 'fa-brain'}`}></i>
          </div>
          <div>
            <div className="font-bold text-sm">MANAS360 {status === 'escalated' ? 'Agent' : 'Support'}</div>
            <div className="text-[10px] text-white/70 font-bold uppercase tracking-widest flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
              UI PROTOTYPE
            </div>
          </div>
        </div>
        <button onClick={() => setIsOpen(false)} className="w-8 h-8 rounded-full hover:bg-white/10 transition-colors flex items-center justify-center">
          <i className="fas fa-times"></i>
        </button>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-4 bg-blue-50/30">
        {messages.map(msg => (
          <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-4 rounded-3xl text-sm shadow-sm ${
              msg.sender === 'user' 
                ? 'text-white rounded-tr-none' 
                : msg.sender === 'system'
                  ? 'bg-slate-200 text-slate-600 text-[10px] uppercase font-black text-center w-full rounded-xl border border-slate-300'
                  : 'bg-white text-slate-800 rounded-tl-none border border-blue-50'
            }`} style={{ backgroundColor: msg.sender === 'user' ? COLORS.primary : undefined }}>
              <div className="whitespace-pre-wrap">{msg.content}</div>
              {msg.quickReplies && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {msg.quickReplies.map((qr, i) => (
                    <button 
                      key={i} 
                      onClick={() => handleQuickReply(qr)}
                      className="px-4 py-2 rounded-full border border-blue-100 bg-white text-[11px] font-bold text-slate-600 hover:text-white transition-all shadow-sm"
                      style={{ '--hover-bg': COLORS.primary } as any}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = COLORS.primary)}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'white')}
                    >
                      {qr.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-1.5 p-3 bg-white w-fit rounded-2xl rounded-tl-none border border-blue-50 shadow-sm">
            <span className="dot-bounce w-1.5 h-1.5 rounded-full" style={{ backgroundColor: COLORS.primary }}></span>
            <span className="dot-bounce dot-delay-1 w-1.5 h-1.5 rounded-full" style={{ backgroundColor: COLORS.primary }}></span>
            <span className="dot-bounce dot-delay-2 w-1.5 h-1.5 rounded-full" style={{ backgroundColor: COLORS.primary }}></span>
          </div>
        )}
      </div>

      <div className="p-4 bg-white border-t border-blue-50 flex gap-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && sendMessage(input)}
          placeholder="Type your message..."
          className="flex-1 px-5 py-3 bg-blue-50/50 border border-blue-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        />
        <button 
          onClick={() => sendMessage(input)}
          disabled={!input.trim() || loading}
          className="w-12 h-12 text-white rounded-full flex items-center justify-center hover:opacity-90 disabled:opacity-20 transition-all shadow-xl"
          style={{ backgroundColor: COLORS.primary }}
        >
          <i className="fas fa-paper-plane"></i>
        </button>
      </div>
    </div>
  );
};
