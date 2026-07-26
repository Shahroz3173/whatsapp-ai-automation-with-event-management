import React from 'react';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Pricing() {
  const plans = [
    { name: 'Starter', price: '49', features: ['500 AI Conversations/mo', '1 WhatsApp Number', 'Basic Templates', 'Email Support'], popular: false },
    { name: 'Professional', price: '149', features: ['Unlimited Conversations', '3 WhatsApp Numbers', 'Custom AI Prompting', 'CRM Integrations', 'Priority Support'], popular: true },
    { name: 'Enterprise', price: 'Custom', features: ['Unlimited Everything', 'Dedicated Account Manager', 'Custom Integrations', 'SLA Guarantee'], popular: false }
  ];

  return (
    <section className="py-24 relative bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Simple, Transparent <span className="text-gradient-gold">Pricing</span>
          </h2>
          <p className="text-gray-400">Scale your events without breaking the bank.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`rounded-3xl p-8 relative ${plan.popular ? 'bg-gradient-to-b from-primary/20 to-surface border border-primary/50 shadow-2xl scale-105 z-10' : 'glass-card border-white/10'}`}
            >
              {plan.popular && <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-primary text-black font-bold text-xs uppercase px-3 py-1 rounded-full">Most Popular</div>}
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold">{plan.price !== 'Custom' ? `$${plan.price}` : plan.price}</span>
                {plan.price !== 'Custom' && <span className="text-gray-400">/mo</span>}
              </div>
              <ul className="space-y-4 mb-8">
                {plan.features.map(f => (
                  <li key={f} className="flex items-center gap-3 text-gray-300">
                    <Check size={18} className="text-primary flex-shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <button className={`w-full py-3 rounded-xl font-bold transition-all ${plan.popular ? 'bg-primary text-black hover:bg-primary-light shadow-[0_0_20px_rgba(245,166,35,0.3)]' : 'glass hover:bg-white/10 text-white'}`}>
                {plan.price !== 'Custom' ? 'Get Started' : 'Contact Sales'}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
