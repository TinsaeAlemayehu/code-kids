import React from 'react';
import { motion } from 'motion/react';
import { useLang } from '../context/LanguageContext';

export default function HowItWorks() {
  const { t } = useLang();

  return (
    <section className="py-24 bg-dark relative" id="how-it-works">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary-light font-black uppercase tracking-[0.2em] text-sm"
          >
            {t.howItWorks.label}
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-black text-text mt-4 mb-6"
          >
            {t.howItWorks.title}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-text-muted text-lg"
          >
            {t.howItWorks.sub}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {t.howItWorks.steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative p-8 rounded-3xl bg-dark-2 border border-white/5 text-center group"
            >
              <div className="w-16 h-16 bg-gradient-purple rounded-full flex items-center justify-center text-2xl font-black text-white mx-auto mb-6 shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform duration-300">
                {step.num}
              </div>
              <h3 className="text-xl font-black text-text mb-4">
                {step.title}
              </h3>
              <p className="text-text-muted leading-relaxed">
                {step.desc}
              </p>
              
              {/* Connector Line (Desktop) */}
              {i < 3 && (
                <div className="hidden lg:block absolute top-16 -right-4 w-8 h-[2px] bg-white/10 z-0" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
