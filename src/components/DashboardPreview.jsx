import React from 'react';
import { motion } from 'framer-motion';

export default function DashboardPreview() {
  const modules = [
    'Leads', 'Conversations', 'Events', 'Registrations', 
    'Analytics', 'Users', 'AI Logs', 'Notifications'
  ];

  return (
    <section className="py-24 relative bg-surface border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Powerful <span className="text-gradient-gold">Admin Dashboard</span>
          </h2>
          <p className="text-gray-400">Control everything from one intuitive interface.</p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative max-w-5xl mx-auto rounded-3xl border border-white/10 glass shadow-2xl p-2 bg-[#171717]"
        >
          {/* Dashboard Header Mock */}
          <div className="flex border-b border-white/10 p-4 gap-4 items-center">
            <div className="flex gap-2">
               <div className="w-3 h-3 rounded-full bg-red-500"></div>
               <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
               <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <div className="flex-1 bg-white/5 rounded-md h-8 max-w-md mx-auto"></div>
          </div>
          {/* Dashboard Content Mock */}
          <div className="flex">
            <div className="w-48 p-4 border-r border-white/10 space-y-2 hidden md:block">
              {modules.map(mod => (
                <div key={mod} className="h-8 rounded-md bg-white/5 hover:bg-white/10 flex items-center px-3 text-sm text-gray-400">{mod}</div>
              ))}
            </div>
            <div className="flex-1 p-6">
               <div className="grid grid-cols-3 gap-4 mb-6">
                 {[1,2,3].map(i => <div key={i} className="h-24 rounded-xl bg-white/5 border border-white/5"></div>)}
               </div>
               <div className="h-64 rounded-xl bg-gradient-to-tr from-primary/10 to-transparent border border-white/5 mb-6"></div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
