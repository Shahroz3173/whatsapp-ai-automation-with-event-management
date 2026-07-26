import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FAQ() {
  const faqs = [
    { q: 'How does WhatsApp AI work?', a: 'We connect your WhatsApp business number to our platform. Once connected, our AI uses the knowledge base you provide (like event details, schedules, pricing) to autonomously answer customer inquiries and book tickets.' },
    { q: 'Can it handle voice messages?', a: 'Yes! Our advanced AI automatically transcribes incoming voice notes, understands the intent, and can respond appropriately via text or curated voice replies.' },
    { q: 'Can it process images?', a: 'Absolutely. Customers can send screenshots of payments or QR codes, and our image recognition system will verify and process them automatically.' },
    { q: 'Can I connect my existing events?', a: 'Yes, we provide easy integrations or CSV uploads to sync your existing event schedules, seating charts, and ticket tiers.' },
    { q: 'Is Supabase required?', a: 'The backend architecture relies on Supabase for scalable real-time database updates and authentication, fully managed by our platform so you don\'t have to worry about it.' }
  ];

  const [open, setOpen] = useState(0);

  return (
    <section className="py-24 relative bg-surface border-y border-white/5">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-12">Frequently Asked <span className="text-gradient-gold">Questions</span></h2>
        
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="glass-card rounded-2xl border border-white/10 overflow-hidden">
              <button 
                className="w-full px-6 py-5 text-left flex justify-between items-center bg-white/5 hover:bg-white/10 transition-colors"
                onClick={() => setOpen(open === i ? -1 : i)}
              >
                <span className="font-medium text-lg">{faq.q}</span>
                <ChevronDown className={`transition-transform duration-300 ${open === i ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                  >
                    <div className="px-6 py-5 text-gray-400 leading-relaxed border-t border-white/5">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
