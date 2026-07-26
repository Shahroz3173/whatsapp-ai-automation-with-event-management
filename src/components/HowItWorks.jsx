import React from 'react';
import { motion } from 'framer-motion';

export default function HowItWorks() {
  const steps = [
    { num: '01', title: 'Connect WhatsApp', desc: 'Link your business number.' },
    { num: '02', title: 'Configure AI Knowledge', desc: 'Train the agent on your details.' },
    { num: '03', title: 'Publish Event Info', desc: 'Add schedules, tickets & venues.' },
    { num: '04', title: 'Start Receiving Leads', desc: 'Traffic flows via QR or link.' },
    { num: '05', title: 'AI Handles Chat', desc: 'Autopilot bookings 24/7.' },
    { num: '06', title: 'Monitor Dashboard', desc: 'Track sales and conversions.' }
  ];

  return (
    <section className="py-24 relative bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            How It <span className="text-gradient-gold">Works</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card p-8 rounded-3xl relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-6 text-7xl font-bold text-white/5 group-hover:text-primary/10 transition-colors">
                {step.num}
              </div>
              <h3 className="text-2xl font-bold mb-3 relative z-10">{step.title}</h3>
              <p className="text-gray-400 relative z-10">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
