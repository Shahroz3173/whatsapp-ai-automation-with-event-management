import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ChatDemo() {
  const [messages, setMessages] = useState([]);
  
  const conversation = [
    { type: 'user', text: 'What events are available this month?' },
    { type: 'ai', text: 'We currently have:\n• Startup Summit\n• Tech Fest\n• Wedding Expo\n\nWould you like to register?' },
    { type: 'user', text: 'Yes' },
    { type: 'ai', text: 'Great. Please share your name and email to secure your spot.' }
  ];

  useEffect(() => {
    // Reset messages when component mounts, and simulate them over time
    setMessages([]);
    let currentIdx = 0;
    
    const interval = setInterval(() => {
      if (currentIdx < conversation.length) {
        setMessages(prev => [...prev, conversation[currentIdx]]);
        currentIdx++;
      } else {
        clearInterval(interval);
      }
    }, 2000); // 2s delay between messages

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 relative bg-background overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-6">
          Live <span className="text-gradient-gold">AI Chat Demo</span>
        </h2>
        <p className="text-gray-400 mb-16 text-lg">Experience the seamless, human-like interaction your customers will love.</p>
        
        <div className="max-w-md mx-auto">
          <div className="bg-[#0b141a] rounded-3xl border border-[#202c33] overflow-hidden shadow-2xl aspect-[9/16] max-h-[600px] flex flex-col relative text-left">
            {/* WhatsApp Header Mock */}
            <div className="bg-[#202c33] p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-black font-bold text-lg">
                E
              </div>
              <div>
                <h4 className="font-semibold text-[#e9edef] leading-tight">EventFlow Assistant</h4>
                <p className="text-xs text-[#8696a0]">online</p>
              </div>
            </div>
            
            {/* Chat Body */}
            <div className="flex-1 p-4 bg-[#0b141a] bg-opacity-95 overflow-y-auto flex flex-col gap-4 bg-[url('https://i.ibb.co/6ndVz04/wa-bg.png')] bg-cover relative">
              <div className="absolute inset-0 bg-[#0b141a]/80"></div>
              <AnimatePresence>
                {messages.map((msg, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className={`relative z-10 max-w-[85%] rounded-xl p-3 text-[15px] leading-relaxed shadow-sm block ${
                      msg.type === 'user' 
                        ? 'bg-[#005c4b] text-[#e9edef] self-end rounded-tr-sm' 
                        : 'bg-[#202c33] text-[#e9edef] self-start rounded-tl-sm'
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{msg.text}</p>
                    <div className="flex justify-end gap-1 mt-1 items-end opacity-60">
                      <span className="text-[11px]">10:4{idx} AM</span>
                      {msg.type === 'user' && (
                         <svg viewBox="0 0 16 15" width="16" height="15" className="text-[#53bdeb]"><path fill="currentColor" d="M15.01 3.316l-.478-.372a.365.365 0 0 0-.51.063L8.666 9.879a.32.32 0 0 1-.484.033l-.358-.325a.319.319 0 0 0-.484.032l-.378.483a.418.418 0 0 0 .036.541l1.32 1.266c.143.14.361.125.484-.033l6.272-8.048a.366.366 0 0 0-.064-.51z"></path><path fill="currentColor" d="M11.811 3.316l-.478-.372a.365.365 0 0 0-.51.063L5.466 9.879a.32.32 0 0 1-.484.033L2.22 7.375a.319.319 0 0 0-.484.032l-.378.483a.418.418 0 0 0 .036.541l3.08 2.953c.143.14.361.125.484-.033l6.917-8.878a.366.366 0 0 0-.064-.51z"></path></svg>
                      )}
                    </div>
                  </motion.div>
                ))}
                
                {/* Typing indicator */}
                {messages.length > 0 && messages.length < conversation.length && messages[messages.length-1].type === 'user' && (
                  <motion.div
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="relative z-10 max-w-[85%] rounded-xl p-3 bg-[#202c33] text-[#8696a0] self-start rounded-tl-sm mt-2 text-sm italic"
                  >
                    Typing...
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            {/* Input Mock */}
            <div className="bg-[#202c33] p-3 flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#2a3942] flex items-center justify-center">
                 <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" className="text-[#8696a0]"><path d="M12 7a2 2 0 1 0-.001-4.001A2 2 0 0 0 12 7zm0 2a2 2 0 1 0-.001 3.999A2 2 0 0 0 12 9zm0 6a2 2 0 1 0-.001 3.999A2 2 0 0 0 12 15z"></path></svg>
              </div>
              <div className="flex-1 bg-[#2a3942] rounded-lg p-2 px-4 flex items-center">
                <span className="text-[#8696a0] text-sm">Type a message</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-black">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 19.3c-4.025 0-7.3-3.275-7.3-7.3S7.975 4.7 12 4.7s7.3 3.275 7.3 7.3-3.275 7.3-7.3 7.3zM12 3.3c-4.8 0-8.7 3.9-8.7 8.7s3.9 8.7 8.7 8.7 8.7-3.9 8.7-8.7-3.9-8.7-8.7-8.7z"></path><path d="M11 11h2v5h-2zM11 7h2v2h-2z"></path></svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
