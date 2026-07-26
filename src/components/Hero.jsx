import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full mix-blend-screen filter blur-[128px] opacity-70 animate-blob"></div>
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-primary-light/10 rounded-full mix-blend-screen filter blur-[128px] opacity-70 animate-blob animation-delay-2000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-7xl font-bold tracking-tight mb-8"
          >
            Manage Events Through <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-light">
              WhatsApp AI
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Automate event bookings, customer inquiries, registrations, reminders, and support using a 24/7 AI-powered WhatsApp assistant.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row justify-center gap-4 mb-20"
          >
            <button className="bg-primary hover:bg-primary-light text-black font-semibold py-3.5 px-8 rounded-full transition-all transform hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(245,166,35,0.4)] text-lg">
              Book Free Demo
            </button>
            <button className="flex items-center justify-center gap-2 glass hover:bg-white/10 text-white font-medium py-3.5 px-8 rounded-full transition-all text-lg">
              <Play size={20} className="text-primary" />
              Watch Live Demo
            </button>
          </motion.div>
        </div>

        {/* Mockup area */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative mx-auto w-full max-w-5xl"
        >
          <div className="glass-card p-4 sm:p-6 rounded-3xl relative overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 bottom-0 top-1/2"></div>
            <img 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2000" 
              alt="Dashboard mock" 
              className="rounded-xl w-full object-cover shadow-2xl opacity-80 mix-blend-luminosity brightness-75 border border-white/5"
            />
            {/* Overlay UI elements */}
            <div className="absolute inset-0 z-20 flex pt-10 sm:pt-20 px-8 items-start justify-center gap-6">
              <div className="p-4 glass rounded-2xl hidden md:flex items-center gap-3 backdrop-blur-xl animate-bounce" style={{ animationDuration: '3s' }}>
                <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Booking Confirmed</p>
                  <p className="text-xs text-gray-400">via WhatsApp AI</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-30 mt-[-40px] px-8 max-w-4xl mx-auto">
            {[
              { label: 'Conversations Automated', value: '5000+' },
              { label: 'Response Accuracy', value: '98%' },
              { label: 'Availability', value: '24/7' }
            ].map((metric, i) => (
              <div key={i} className="glass-card p-6 rounded-2xl text-center bg-surface border border-white/10 shadow-xl relative overflow-hidden group hover:border-primary/50 transition-colors">
                <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <h3 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 mb-2">{metric.value}</h3>
                <p className="text-sm text-gray-400 uppercase tracking-wider font-medium">{metric.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
