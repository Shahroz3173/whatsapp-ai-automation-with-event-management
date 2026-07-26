import React from 'react';
import { motion } from 'framer-motion';

export default function CTA() {
  return (
    <section className="py-24 relative overflow-hidden bg-background">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/5"></div>
      
      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass border border-primary/20 rounded-3xl p-12 md:p-20 shadow-[0_0_50px_rgba(245,166,35,0.1)] relative overflow-hidden"
        >
          {/* Shine effect */}
          <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 animate-shine" />
          
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Let AI Handle Your <br/><span className="text-gradient-gold">Event Operations</span>
          </h2>
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            Automate bookings, support, registrations, and customer engagement through WhatsApp today.
          </p>
          <button className="bg-primary hover:bg-primary-light text-black text-xl font-bold py-4 px-10 rounded-full transition-all transform hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(245,166,35,0.5)]">
            Start Free Demo
          </button>
        </motion.div>
      </div>
    </section>
  );
}
