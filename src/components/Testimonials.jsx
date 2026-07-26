import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    { role: 'Event Organizer', quote: "The AI agent handled 400+ inquiries during our latest tech summit without breaking a sweat. It's like having a 10-person support team." },
    { role: 'Wedding Planner', quote: "Our clients love the instant responses. Booking venue tours via WhatsApp has increased our conversion rate by 300%." },
    { role: 'Corporate Event Company', quote: "Seamless lead generation and automated follow-ups. We finally have all our event operations unified in one slick dashboard." }
  ];

  return (
    <section className="py-24 relative bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <h2 className="text-3xl md:text-5xl font-bold text-center mb-16">Trusted by the <span className="text-gradient-gold">Best</span></h2>
         
         <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((r, i) => (
               <motion.div 
                 key={i}
                 initial={{ opacity: 0, scale: 0.95 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 viewport={{ once: true }}
                 transition={{ delay: i * 0.1 }}
                 className="glass-card p-8 rounded-3xl"
               >
                 <div className="flex text-primary mb-4">
                    {[1,2,3,4,5].map(s => <Star key={s} size={16} fill="currentColor" />)}
                 </div>
                 <p className="text-gray-300 text-lg mb-6 leading-relaxed">"{r.quote}"</p>
                 <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-primary-light"></div>
                    <div>
                       <p className="font-semibold">{r.role}</p>
                    </div>
                 </div>
               </motion.div>
            ))}
         </div>
      </div>
    </section>
  );
}
