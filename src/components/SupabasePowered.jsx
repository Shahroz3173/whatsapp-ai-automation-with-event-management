import React from 'react';
import { motion } from 'framer-motion';

export default function SupabasePowered() {
  const benefits = ['Fast', 'Secure', 'Scalable', 'Developer Friendly'];

  return (
    <section className="py-24 relative bg-background text-center">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold mb-12">
          Built on <span className="text-[#3ECF8E]">Supabase</span>
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-16 text-gray-300">
           <div className="glass p-4 rounded-xl">Authentication</div>
           <div className="glass p-4 rounded-xl">Database</div>
           <div className="glass p-4 rounded-xl">Realtime Updates</div>
           <div className="glass p-4 rounded-xl">Storage</div>
           <div className="glass p-4 rounded-xl">Edge Functions</div>
        </div>

        <div className="flex flex-wrap justify-center gap-8">
          {benefits.map(b => (
             <div key={b} className="flex items-center gap-2">
               <div className="w-2 h-2 rounded-full bg-[#3ECF8E]"></div>
               <span className="text-lg font-medium">{b}</span>
             </div>
          ))}
        </div>
      </div>
    </section>
  );
}
