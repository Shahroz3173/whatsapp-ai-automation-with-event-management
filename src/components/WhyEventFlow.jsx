import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Users, CalendarCheck, ClipboardList, Clock, BellRing } from 'lucide-react';

export default function WhyEventFlow() {
  const cards = [
    { icon: MessageSquare, title: 'AI Customer Support', desc: 'Instant responses to customer inquiries.' },
    { icon: Users, title: 'Lead Generation', desc: 'Automatically capture leads from WhatsApp.' },
    { icon: CalendarCheck, title: 'Smart Booking System', desc: 'Convert conversations into event registrations.' },
    { icon: ClipboardList, title: 'Guest Management', desc: 'Manage attendees effortlessly.' },
    { icon: Clock, title: 'Automated Follow-ups', desc: 'Never miss a potential client.' },
    { icon: BellRing, title: 'Event Reminders', desc: 'Send reminders automatically.' },
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
            Your AI Event Manager <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-light">Never Sleeps</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Empower your event business with a completely autonomous assistant that handles everything from initial contact to final booking.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass p-8 rounded-3xl hover:bg-white/[0.03] transition-all group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-10 transition-opacity">
                <card.icon size={120} />
              </div>
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <card.icon className="text-primary" size={28} />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">{card.title}</h3>
              <p className="text-gray-400 leading-relaxed">
                {card.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
