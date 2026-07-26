import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Brain, Database, CheckCircle, Smartphone } from 'lucide-react';

export default function WhatsAppWorkflow() {
  const steps = [
    { title: 'Customer sends message', icon: Smartphone },
    { title: 'AI understands intent', icon: Brain },
    { title: 'AI checks event data', icon: Database },
    { title: 'AI generates response', icon: MessageCircle },
    { title: 'Lead saved automatically', icon: CheckCircle },
    { title: 'Booking created automatically', icon: CheckCircle },
    { title: 'Admin notified', icon: CheckCircle },
  ];

  return (
    <section className="py-24 relative bg-surface border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              WhatsApp AI <span className="text-gradient-gold">Automation Workflow</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Watch how our intelligent agent transforms a simple WhatsApp message into a completed booking and verified lead, all in seconds.
            </p>

            <div className="space-y-6">
              {steps.map((step, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                    {i + 1}
                  </div>
                  <div className="flex-1 bg-white/5 border border-white/10 rounded-xl p-4 flex items-center gap-3">
                    <step.icon size={20} className="text-gray-400" />
                    <span className="font-medium text-gray-200">{step.title}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="relative">
             <div className="glass-card p-2 rounded-3xl relative overflow-hidden shadow-2xl bg-[#0b141a] border-[#202c33]">
                {/* Visual workflow mockup abstraction */}
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-transparent pointer-events-none"></div>
                <div className="p-8 pb-12 flex flex-col items-center justify-center min-h-[500px]">
                   <div className="w-full max-w-sm flex flex-col gap-6 relative">
                      {/* Diagram connection line */}
                      <div className="absolute left-[39px] top-10 bottom-10 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-transparent"></div>
                      
                      <div className="flex items-center gap-6 relative z-10">
                        <div className="w-20 h-20 rounded-2xl bg-green-500/20 text-green-500 flex flex-col items-center justify-center shadow-[0_0_20px_rgba(34,197,94,0.2)]">
                          <MessageCircle size={28} />
                          <span className="text-[10px] font-bold mt-1 uppercase">WhatsApp</span>
                        </div>
                        <div className="text-left flex-1 p-3 bg-white/5 rounded-xl border border-white/10 text-sm">Hi, I want to book a ticket for Tech Fest.</div>
                      </div>

                      <div className="flex items-center gap-6 relative z-10 ml-8">
                        <div className="w-12 h-12 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center border border-purple-500/30">
                          <Brain size={20} />
                        </div>
                        <div className="text-left flex-1 text-xs text-purple-300 font-mono">Parsing Intent... [EVENT_BOOKING]</div>
                      </div>

                      <div className="flex items-center gap-6 relative z-10 ml-8">
                        <div className="w-12 h-12 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center border border-blue-500/30">
                          <Database size={20} />
                        </div>
                        <div className="text-left flex-1 text-xs text-blue-300 font-mono">Checking slots via Supabase... [OK]</div>
                      </div>

                      <div className="flex flex-row-reverse items-center gap-6 relative z-10">
                        <div className="w-20 h-20 rounded-2xl bg-primary/20 text-primary flex flex-col items-center justify-center border border-primary/30 shadow-[0_0_20px_rgba(245,166,35,0.2)] bg-[#111B21]">
                          <MessageCircle size={28} />
                          <span className="text-[10px] font-bold mt-1 uppercase text-primary">Agent</span>
                        </div>
                        <div className="text-right flex-1 p-3 bg-[#005c4b] text-white rounded-xl text-sm rounded-tr-none">Great! Tickets are available. Share your name to confirm booking.</div>
                      </div>

                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
