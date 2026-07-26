import React from 'react';
import { Send, Image as ImageIcon } from 'lucide-react';

export default function Conversations() {
  return (
    <div className="flex h-[calc(100vh-10rem)] border border-white/10 rounded-2xl overflow-hidden glass">
      {/* Sidebar - Chat List */}
      <div className="w-80 border-r border-white/10 bg-surface/30 flex flex-col">
        <div className="p-4 border-b border-white/10">
          <h2 className="font-semibold text-lg mb-4">Conversations</h2>
          <input 
            type="text" 
            placeholder="Search chats..." 
            className="w-full bg-surface border border-white/10 rounded-xl py-2 px-3 text-sm focus:outline-none focus:border-primary/50"
          />
        </div>
        <div className="flex-1 overflow-y-auto">
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className={`p-4 border-b border-white/5 cursor-pointer transition-colors ${i === 1 ? 'bg-primary/10 border-l-2 border-l-primary' : 'hover:bg-white/5 border-l-2 border-l-transparent'}`}>
              <div className="flex justify-between items-start mb-1">
                <span className="font-medium text-sm text-gray-200">+1 234 {5678 + i}</span>
                <span className="text-xs text-gray-500">10:4{i} AM</span>
              </div>
              <p className="text-xs text-gray-400 truncate text-emerald-400">🤖 AI: Great! Your ticket is confirmed.</p>
            </div>
          ))}
        </div>
      </div>
      
      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-background/50 relative">
        <div className="p-4 border-b border-white/10 bg-surface/30 flex justify-between items-center z-10">
          <div>
            <h3 className="font-semibold">+1 234 5679</h3>
            <p className="text-xs text-gray-400">Assigned to: WhatsApp AI Agent</p>
          </div>
          <button className="text-xs bg-red-500/10 text-red-400 border border-red-500/20 px-3 py-1.5 rounded-full hover:bg-red-500/20 transition-colors">
            Take Over from AI
          </button>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <div className="text-center text-xs text-gray-500 mb-6">Today</div>
          
          <div className="flex justify-start">
            <div className="bg-surface border border-white/10 rounded-tr-xl rounded-b-xl p-3 max-w-md text-sm text-gray-200">
              Hi, I want to attend the Tech Summit tomorrow. Do you still have tickets?
            </div>
          </div>
          <div className="flex justify-end">
            <div className="bg-primary/20 border border-primary/20 text-white rounded-tl-xl rounded-b-xl p-3 max-w-md text-sm">
              <span className="text-[10px] text-primary uppercase font-bold block mb-1">AI Agent</span>
              Hello! Yes, we have 42 VIP tickets and 120 General Admission tickets left for the Tech Summit. Would you like to book one?
            </div>
          </div>
          <div className="flex justify-start">
            <div className="bg-surface border border-white/10 rounded-tr-xl rounded-b-xl p-3 max-w-md text-sm text-gray-200">
              Yes, 1 VIP please.
            </div>
          </div>
          <div className="flex justify-end">
            <div className="bg-primary/20 border border-primary/20 text-white rounded-tl-xl rounded-b-xl p-3 max-w-md text-sm">
              <span className="text-[10px] text-primary uppercase font-bold block mb-1">AI Agent</span>
              Great! Booking 1 VIP ticket. Please provide your full name and email address to finalize the registration.
            </div>
          </div>
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-white/10 bg-surface/30">
          <div className="flex items-center gap-3">
            <button className="p-2 text-gray-400 hover:text-white transition-colors">
              <ImageIcon size={20} />
            </button>
            <input 
              type="text" 
              placeholder="Send a manual message (disables AI on this chat)..." 
              className="flex-1 bg-background border border-white/10 rounded-xl py-2 px-4 text-sm focus:outline-none focus:border-primary/50"
            />
            <button className="p-2 bg-primary text-black rounded-xl hover:bg-primary-light transition-colors">
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
