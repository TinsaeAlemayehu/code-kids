import React from 'react';
import { motion } from 'motion/react';
import { useLang } from '../context/LanguageContext';
import { Check, Zap, Star, ShieldCheck } from 'lucide-react';

export default function Pricing() {
  const { t } = useLang();

  const icons = [<Zap size={32} />, <Star size={32} />, <ShieldCheck size={32} />];

  return (
    <section className="py-24 bg-dark relative" id="pricing">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary-light font-black uppercase tracking-[0.2em] text-sm"
          >
            {t.pricing.label}
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-black text-text mt-4 mb-6"
          >
            {t.pricing.title}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-text-muted text-lg"
          >
            {t.pricing.sub}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {t.pricing.plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className={`relative p-10 rounded-[2.5rem] flex flex-col h-full transition-all duration-300 ${
                i === 1 
                  ? 'bg-primary/10 border-2 border-primary-light shadow-[0_0_40px_rgba(108,63,197,0.2)]' 
                  : 'glass'
              }`}
            >
              {i === 1 && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary-light text-white px-6 py-1 rounded-full text-xs font-black uppercase tracking-widest">
                  Most Popular
                </div>
              )}
              
              <div className="text-primary-light mb-6">{icons[i]}</div>
              <h3 className="text-2xl font-black text-text mb-2">{plan.name}</h3>
              <div className="text-3xl font-black text-gradient mb-8">{plan.price}</div>
              
              <div className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start">
                    <Check className="text-accent-green mr-3 rtl:ml-3 rtl:mr-0 mt-1 shrink-0" size={18} />
                    <span className="text-text-muted font-semibold">{feat}</span>
                  </div>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' })}
                className={`w-full py-4 rounded-2xl font-black transition-all ${
                  i === 1 
                    ? 'bg-gradient-purple text-white shadow-xl shadow-primary/30' 
                    : 'bg-white/5 hover:bg-white/10 text-text border border-white/10'
                }`}
              >
                Get Started
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
