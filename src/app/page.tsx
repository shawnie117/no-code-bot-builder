"use client";

import React, { useState } from 'react';
import { Bot, Settings, MessageSquare, Send, Sparkles, User, Shield } from 'lucide-react';

export default function Home() {
  const [botName, setBotName] = useState("My AI Assistant");
  const [personality, setPersonality] = useState("Helpful and Professional");
  const [knowledge, setKnowledge] = useState("");
  const [chatMessage, setChatMessage] = useState("");
  const [chatHistory, setChatHistory] = useState<{ role: string, text: string }[]>([]);
  const [isConfiguring, setIsConfiguring] = useState(true);

  const handleTestChat = () => {
    if (!chatMessage) return;
    const newHistory = [...chatHistory, { role: "user", text: chatMessage }];
    setChatHistory(newHistory);
    setChatMessage("");
    
    // Simulate AI Response (In real app, call Gemini API with context)
    setTimeout(() => {
      setChatHistory([...newHistory, { 
        role: "bot", 
        text: `As ${botName} with a ${personality} personality, I've received your message. (Note: Integration with Gemini API happens in the backend).` 
      }]);
    }, 1000);
  };

  return (
    <main className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Bot className="w-8 h-8 text-indigo-600" />
          <h1 className="text-xl font-bold text-slate-900">No-Code Bot Builder</h1>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => setIsConfiguring(true)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${isConfiguring ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600 hover:bg-slate-100'}`}
          >
            <Settings className="w-4 h-4 inline mr-2" /> Configure
          </button>
          <button 
            onClick={() => setIsConfiguring(false)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${!isConfiguring ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600 hover:bg-slate-100'}`}
          >
            <MessageSquare className="w-4 h-4 inline mr-2" /> Test Bot
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Configuration Panel */}
        {isConfiguring ? (
          <div className="w-full md:w-1/2 p-8 overflow-y-auto border-r border-slate-200 bg-white">
            <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-yellow-500" /> Bot Configuration
            </h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Bot Name</label>
                <input 
                  type="text" 
                  className="w-full p-3 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
                  value={botName}
                  onChange={(e) => setBotName(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Personality / Tone</label>
                <select 
                  className="w-full p-3 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
                  value={personality}
                  onChange={(e) => setPersonality(e.target.value)}
                >
                  <option>Helpful and Professional</option>
                  <option>Witty and Sarcastic</option>
                  <option>Empathetic and Kind</option>
                  <option>Strict and Technical</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Knowledge Base / Instructions</label>
                <textarea 
                  className="w-full p-3 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 h-40"
                  placeholder="Paste documentation or specific instructions for your bot here..."
                  value={knowledge}
                  onChange={(e) => setKnowledge(e.target.value)}
                ></textarea>
              </div>

              <div className="bg-indigo-600 text-white p-6 rounded-2xl">
                <h3 className="font-bold mb-2 flex items-center gap-2"><Shield className="w-5 h-5" /> Security Note</h3>
                <p className="text-indigo-100 text-sm">Your API keys are never stored on our servers. This is a client-side demo.</p>
              </div>
            </div>
          </div>
        ) : (
          /* Chat Interface */
          <div className="flex-1 flex flex-col bg-slate-50 p-8 items-center justify-center">
             <div className="w-full max-w-2xl bg-white border border-slate-200 rounded-3xl shadow-xl flex flex-col h-[600px] overflow-hidden">
                <div className="bg-slate-900 p-4 flex items-center gap-3">
                  <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center">
                    <Bot className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold">{botName}</h3>
                    <p className="text-slate-400 text-xs">Online</p>
                  </div>
                </div>

                <div className="flex-1 p-6 overflow-y-auto space-y-4">
                  {chatHistory.length === 0 && (
                    <div className="text-center py-20">
                      <MessageSquare className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                      <p className="text-slate-400">Start a conversation with {botName}</p>
                    </div>
                  )}
                  {chatHistory.map((msg, i) => (
                    <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[80%] p-4 rounded-2xl ${msg.role === 'user' ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-slate-100 text-slate-800 rounded-tl-none'}`}>
                        {msg.text}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-4 border-t border-slate-100 flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Type a message..."
                    className="flex-1 p-3 bg-slate-50 rounded-xl outline-none"
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleTestChat()}
                  />
                  <button 
                    onClick={handleTestChat}
                    className="bg-indigo-600 p-3 text-white rounded-xl hover:bg-indigo-700 transition-colors"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
             </div>
          </div>
        )}
        
        {/* Preview Panel for Large Screens */}
        {isConfiguring && (
           <div className="hidden lg:flex w-1/2 p-8 bg-slate-50 items-center justify-center">
              <div className="text-center opacity-50 grayscale scale-75">
                <h3 className="text-xl font-bold mb-4">Bot Preview</h3>
                {/* Visual representation of the bot */}
                <div className="w-48 h-48 bg-white rounded-full border-8 border-indigo-100 flex items-center justify-center mx-auto mb-6">
                  <Bot className="w-24 h-24 text-indigo-600" />
                </div>
                <p className="text-slate-500">Switch to 'Test Bot' to see it in action</p>
              </div>
           </div>
        )}
      </div>
    </main>
  );
}
