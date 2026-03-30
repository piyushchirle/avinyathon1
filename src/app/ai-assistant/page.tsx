'use client';

import { useState, useRef, useEffect } from 'react';
import { Bot, Send, Mic, MicOff, Shield, Sparkles, AlertCircle } from 'lucide-react';
import { getGeminiResponse } from '@/lib/gemini';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const quickQueries = [
  "Aaj kitna maal aaya?",
  "Kaunsa site loss me hai?",
  "Show pending payments",
  "Steel ki shortage kab hogi?",
  "Budget overrun prediction",
  "Any suspicious invoices?",
];

const WELCOME_MSG = '🛡️ Main Agentic Armor AI hoon — aapka construction intelligence assistant. Main inventory, payments, invoices, aur fraud detection me madad kar sakta hoon. Kya jaanna chahte ho?';

export default function AIAssistantPage() {
  const hasApiKey = !!process.env.NEXT_PUBLIC_GEMINI_API_KEY;
  const [messages, setMessages] = useState<Message[]>([
    { id: '0', role: 'assistant', content: WELCOME_MSG, timestamp: new Date() }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: text.trim(), timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const response = await getGeminiResponse(text.trim());
      const aiMsg: Message = { id: (Date.now() + 1).toString(), role: 'assistant', content: response, timestamp: new Date() };
      setMessages(prev => [...prev, aiMsg]);
    } catch {
      const errMsg: Message = { id: (Date.now() + 1).toString(), role: 'assistant', content: '⚠️ Something went wrong. Please try again.', timestamp: new Date() };
      setMessages(prev => [...prev, errMsg]);
    }
    setIsTyping(false);
  };

  const toggleVoice = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      alert('Voice input not supported in this browser');
      return;
    }
    setIsListening(!isListening);
    if (!isListening) {
      const SpeechRecognition = (window as unknown as { SpeechRecognition?: new () => SpeechRecognition; webkitSpeechRecognition?: new () => SpeechRecognition }).SpeechRecognition || (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognition }).webkitSpeechRecognition;
      if (!SpeechRecognition) return;
      const recognition = new SpeechRecognition();
      recognition.lang = 'hi-IN';
      recognition.interimResults = false;
      recognition.onresult = (event: { results: { transcript: string }[][] }) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        setIsListening(false);
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);
      recognition.start();
    }
  };

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center shadow-lg shadow-purple-500/20">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-100 flex items-center gap-2">
              AI Assistant
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-green-500/10 text-green-400 font-medium">Online</span>
            </h1>
            <p className="text-xs text-gray-500">Hinglish enabled • Gemini powered • Context-aware</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {hasApiKey ? (
            <div className="px-3 py-1.5 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-green-400" />
              <span className="text-[11px] text-green-300 font-medium">Gemini Connected</span>
            </div>
          ) : (
            <div className="px-3 py-1.5 rounded-lg bg-yellow-500/10 border border-yellow-500/20 flex items-center gap-1.5" title="Add NEXT_PUBLIC_GEMINI_API_KEY in .env.local">
              <AlertCircle className="w-3.5 h-3.5 text-yellow-400" />
              <span className="text-[11px] text-yellow-300 font-medium">Demo Mode</span>
            </div>
          )}
        </div>
      </div>

      {/* Quick Queries */}
      <div className="flex gap-2 mb-4 overflow-x-auto pb-2 flex-shrink-0">
        {quickQueries.map((q, i) => (
          <button
            key={i}
            onClick={() => sendMessage(q)}
            className="flex-shrink-0 px-3 py-1.5 rounded-full text-xs bg-white/[0.04] border border-white/[0.08] text-gray-400 hover:text-cyan-400 hover:border-cyan-500/30 hover:bg-cyan-500/5 transition-all"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto glass rounded-xl p-4 space-y-4 mb-4">
        {messages.map(msg => (
          <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.role === 'assistant' && (
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center flex-shrink-0 mt-1">
                <Shield className="w-4 h-4 text-white" />
              </div>
            )}
            <div className={`max-w-[70%] rounded-2xl px-4 py-3 ${
              msg.role === 'user'
                ? 'bg-gradient-to-r from-cyan-500/20 to-blue-600/20 border border-cyan-500/20 text-gray-100'
                : 'bg-white/[0.04] border border-white/[0.06] text-gray-200'
            }`}>
              <div className="text-sm whitespace-pre-line leading-relaxed">{msg.content}</div>
              <p className="text-[10px] text-gray-600 mt-2">{msg.timestamp.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</p>
            </div>
            {msg.role === 'user' && (
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center flex-shrink-0 mt-1 text-xs font-bold text-white">
                SD
              </div>
            )}
          </div>
        ))}
        {isTyping && (
          <div className="flex gap-3 items-start">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center flex-shrink-0">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <div className="bg-white/[0.04] border border-white/[0.06] rounded-2xl px-4 py-3">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input Area */}
      <div className="glass rounded-xl p-3 flex items-center gap-3 flex-shrink-0">
        <button
          onClick={toggleVoice}
          className={`p-2.5 rounded-lg transition-all ${isListening ? 'bg-red-500/20 text-red-400 animate-pulse' : 'bg-white/[0.04] text-gray-400 hover:text-gray-200 hover:bg-white/[0.06]'}`}
        >
          {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
        </button>
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && sendMessage(input)}
          placeholder="Ask anything in Hindi or English... (e.g., 'Aaj kitna maal aaya?')"
          className="flex-1 bg-transparent text-sm text-gray-200 placeholder-gray-500 focus:outline-none"
        />
        <button
          onClick={() => sendMessage(input)}
          disabled={!input.trim()}
          className="p-2.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:shadow-[0_0_15px_rgba(0,212,255,0.3)] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
