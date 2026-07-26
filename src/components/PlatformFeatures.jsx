import React from 'react';
import { motion } from 'framer-motion';

export default function PlatformFeatures() {
  const features = [
    'WhatsApp Integration', 'AI Assistant', 'Lead Management', 
    'Event Registration', 'Analytics Dashboard', 'Guest Tracking',
    'Payment Verification', 'Automated Reminders', 'Voice Note Processing',
    'Image Recognition', 'Supabase Backend', 'Role-Based Access'
  ];

  return (
    <section className="py-24 relative bg-surface border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Everything You Need to <span className="text-gradient-gold">Scale</span>
          </h2>
          <p className="text-gray-400">A comprehensive suite of tools built for modern event organizers.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {features.map((feature, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="glass p-4 rounded-xl text-center hover:bg-white/5 transition-colors border border-white/10 group"
            >
              <p className="text-gray-300 font-medium group-hover:text-primary transition-colors">{feature}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
